import { 
    collection, 
    query, 
    where, 
    getDocs, 
    addDoc, 
    serverTimestamp, 
    onSnapshot,
    doc,
    updateDoc,
    getDoc
} from 'firebase/firestore';
import { db } from '../firebase';
import type { UserProfile } from '@/types/schema';

const USERS_COLLECTION = 'users';
const ACCESS_REQUESTS_COLLECTION = 'access_requests';
const QR_SESSIONS_COLLECTION = 'qr_sessions';

export interface AccessRequest {
    id?: string;
    doctorId: string;
    doctorName: string;
    patientId: string;
    status: 'pending' | 'approved' | 'rejected' | 'expired';
    createdAt: any;
    updatedAt: any;
}

// Search for a patient by exact match of NIN, Phone, or Email
export const searchPatient = async (searchTerm: string): Promise<UserProfile | null> => {
    // Try searching by different fields
    // Note: This requires composite indexes if we compound queries, but separate is fine for now
    
    // 1. Try Manual Entry Code (5 digits) - High Priority check
    if (/^\d{5}$/.test(searchTerm)) {
        const qrRef = collection(db, QR_SESSIONS_COLLECTION);
        const qCode = query(qrRef, where('manualCode', '==', searchTerm), where('status', '==', 'waiting'));
        const snapCode = await getDocs(qCode);
        
        if (!snapCode.empty) {
            const sessionData = snapCode.docs[0].data();
            // Check expiry (Client-side check, security rules should ideally enforce this too)
            // Assuming expiresAt is a valid Timestamp
            // If we just want to find the user regardless for now:
            const patientId = sessionData.patientId;
            if (patientId) {
                const userDoc = await getDoc(doc(db, USERS_COLLECTION, patientId));
                if (userDoc.exists()) {
                    return userDoc.data() as UserProfile;
                }
            }
        }
    }

    // 2. Try Email/ID first (common)
    // We can't do OR queries easily in lightweight setup without indexes, so we do parallel
    
    const userRef = collection(db, USERS_COLLECTION);
    
    // Check if it looks like an email
    if (searchTerm.includes('@')) {
        const qEmail = query(userRef, where('email', '==', searchTerm), where('role', '==', 'citizen'));
        const snap = await getDocs(qEmail);
        if (!snap.empty) return snap.docs[0].data() as UserProfile;
    }

    // Try NIN or Custom ID field if it exists (assuming 'nin' field in profile)
    const qNin = query(userRef, where('nin', '==', searchTerm), where('role', '==', 'citizen'));
    const snapNin = await getDocs(qNin);
    if (!snapNin.empty) return snapNin.docs[0].data() as UserProfile;
    
    // Try Phone
    const qPhone = query(userRef, where('phoneNumber', '==', searchTerm), where('role', '==', 'citizen'));
    const snapPhone = await getDocs(qPhone);
    if (!snapPhone.empty) return snapPhone.docs[0].data() as UserProfile;

    // Try NokenkoID (Custom Public ID)
    const qHealthId = query(userRef, where('nokenkoId', '==', searchTerm), where('role', '==', 'citizen'));
    const snapHealthId = await getDocs(qHealthId);
    if (!snapHealthId.empty) return snapHealthId.docs[0].data() as UserProfile;
    
    // Finally, try direct UID match (for QR codes)
    const docRef = doc(db, USERS_COLLECTION, searchTerm);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists() && docSnap.data().role === 'citizen') {
        return docSnap.data() as UserProfile;
    }

    return null;
};

// Initiate an access request
export const requestPatientAccess = async (doctorId: string, doctorName: string, patientId: string) => {
    // Check if there is already a pending request
    const q = query(
        collection(db, ACCESS_REQUESTS_COLLECTION),
        where('doctorId', '==', doctorId),
        where('patientId', '==', patientId),
        where('status', '==', 'pending')
    );
    
    const existing = await getDocs(q);
    if (!existing.empty) {
        return { success: false, message: 'Request already pending', id: existing.docs[0].id };
    }

    const newRequest: Omit<AccessRequest, 'id'> = {
        doctorId,
        doctorName,
        patientId,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
    };

    const docRef = await addDoc(collection(db, ACCESS_REQUESTS_COLLECTION), newRequest);

    // Create a notification for the patient
    try {
        await addDoc(collection(db, 'notifications'), {
            userId: patientId,
            type: 'access_request',
            title: 'New Access Request',
            message: `Dr. ${doctorName} has requested access to your health records.`,
            read: false,
            actionLink: '/settings',
            createdAt: serverTimestamp()
        });
    } catch (e) {
        console.error("Failed to send notification", e);
    }

    return { success: true, message: 'Request sent', id: docRef.id };
};

// Subscribe to request status (for the Doctor waiting screen)
export const subscribeToRequestStatus = (requestId: string, callback: (status: string) => void) => {
    return onSnapshot(doc(db, ACCESS_REQUESTS_COLLECTION, requestId), (doc) => {
        if (doc.exists()) {
            const data = doc.data() as AccessRequest;
            callback(data.status);
        }
    });
};

// Check if active access exists (re-verification) - returns boolean
export const checkActiveAccess = async (doctorId: string, patientId: string) => {
    // In a real app, we'd check for an approved request that hasn't expired
    // For now, look for any 'approved' request
    const q = query(
        collection(db, ACCESS_REQUESTS_COLLECTION),
        where('doctorId', '==', doctorId),
        where('patientId', '==', patientId),
        where('status', '==', 'approved')
    );
    const snap = await getDocs(q);
    return !snap.empty;
};

// For the Patient: Get pending requests
export const getPendingRequestsForPatient = (patientId: string, callback: (requests: AccessRequest[]) => void) => {
    const q = query(
        collection(db, ACCESS_REQUESTS_COLLECTION),
        where('patientId', '==', patientId),
        where('status', '==', 'pending')
    );

    return onSnapshot(q, (snapshot) => {
        const requests = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as AccessRequest));
        callback(requests);
    });
};

// For the Patient: Respond to request
export const respondToAccessRequest = async (requestId: string, approved: boolean) => {
    const docRef = doc(db, ACCESS_REQUESTS_COLLECTION, requestId);
    await updateDoc(docRef, {
        status: approved ? 'approved' : 'rejected',
        updatedAt: serverTimestamp()
    });
};

export const getMyPatients = async (doctorId: string): Promise<UserProfile[]> => {
    try {
        const q = query(
            collection(db, ACCESS_REQUESTS_COLLECTION),
            where('doctorId', '==', doctorId),
            where('status', '==', 'approved')
        );
        const snap = await getDocs(q);
        
        if (snap.empty) return [];

        const patientIds = [...new Set(snap.docs.map(doc => doc.data().patientId))];
        
        // Fetch patient profiles
        // We use Promise.all for parallel fetching. 
        // In production with large lists, this should be paginated or denormalized.
        const userRef = collection(db, USERS_COLLECTION);
        const patientPromises = patientIds.map(pid => getDoc(doc(userRef, pid)));
        
        const patientSnaps = await Promise.all(patientPromises);
        
        return patientSnaps
            .filter(docSnap => docSnap.exists())
            .map(docSnap => docSnap.data() as UserProfile);
    } catch (error) {
        console.error("Error fetching my patients:", error);
        return [];
    }
};

export const getDoctorStats = async (doctorId: string) => {
    // Basic stats implementation
    try {
        // 1. Total Patients
        const q = query(
            collection(db, ACCESS_REQUESTS_COLLECTION),
            where('doctorId', '==', doctorId),
            where('status', '==', 'approved')
        );
        const snap = await getDocs(q);
        const totalPatients = new Set(snap.docs.map(doc => doc.data().patientId)).size;

        // 2. Today's Appointments (Mock for now, as we don't have an appointments collection yet)
        const todayAppointments = 0; 

        return {
            totalPatients,
            todayAppointments,
            criticalAlerts: 0 // Mock
        };
    } catch (error) {
        console.error("Error fetching doctor stats:", error);
        return { totalPatients: 0, todayAppointments: 0, criticalAlerts: 0 };
    }
};
