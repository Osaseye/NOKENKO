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
    getDoc,
    arrayUnion
} from 'firebase/firestore';
import { db } from '../firebase';
import type { UserProfile } from '@/types/schema';

const USERS_COLLECTION = 'users';
const ACCESS_REQUESTS_COLLECTION = 'access_requests';
const QR_SESSIONS_COLLECTION = 'qr_sessions';

export interface AccessRequest {
    id?: string;
    requesterId: string; // ID of the Admin or Doctor requesting
    requesterName: string;
    requesterRole: 'provider' | 'hospital_admin';
    patientId: string;
    status: 'pending' | 'approved' | 'rejected' | 'expired';
    delegatedDoctorIds?: string[]; // Array of doctors granted access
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

// Get direct requests made by the hospital/admin
export const getHospitalRequests = async (adminId: string): Promise<AccessRequest[]> => {
    try {
        const q = query(
            collection(db, ACCESS_REQUESTS_COLLECTION),
            where('requesterId', '==', adminId)
            // We want all statutes or just approved? Usually approved + pending
        );
        const snap = await getDocs(q);
        return snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as AccessRequest));
    } catch (error) {
        console.error("Error fetching hospital requests:", error);
        return [];
    }
};

// Initiate an access request (Admin or Doctor)
export const requestPatientAccess = async (requesterId: string, requesterName: string, requesterRole: 'provider' | 'hospital_admin', patientId: string) => {
    // Check if there is already a pending request from this requester
    const q = query(
        collection(db, ACCESS_REQUESTS_COLLECTION),
        where('requesterId', '==', requesterId),
        where('patientId', '==', patientId),
        where('status', '==', 'pending')
    );
    
    const existing = await getDocs(q);
    if (!existing.empty) {
        return { success: false, message: 'Request already pending', id: existing.docs[0].id };
    }

    const newRequest: any = {
        requesterId,
        requesterName,
        requesterRole,
        patientId,
        status: 'pending',
        delegatedDoctorIds: [], // Start empty
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
    };

    const docRef = await addDoc(collection(db, ACCESS_REQUESTS_COLLECTION), newRequest);

    // Create a notification for the patient
    try {
        const title = requesterRole === 'hospital_admin' 
            ? `${requesterName} Request` 
            : 'Doctor Access Request';
            
        const msg = requesterRole === 'hospital_admin' 
            ? `${requesterName} has requested access to your health records.` 
            : `Dr. ${requesterName} has requested access to your health records.`;

        await addDoc(collection(db, 'notifications'), {
            userId: patientId,
            type: 'access_request',
            title: title,
            message: msg,
            read: false,
            actionLink: '/settings',
            createdAt: serverTimestamp()
        });
    } catch (e) {
        console.error("Failed to send notification", e);
    }

    return { success: true, message: 'Request sent', id: docRef.id };
};

// Subscribe to request status (for the Doctor/Admin waiting screen)
export const subscribeToRequestStatus = (requestId: string, callback: (status: string) => void) => {
    return onSnapshot(doc(db, ACCESS_REQUESTS_COLLECTION, requestId), (doc) => {
        if (doc.exists()) {
            const data = doc.data() as AccessRequest;
            callback(data.status);
        }
    });
};

// Check if active access exists (Checks delegation or direct approval)
export const checkActiveAccess = async (doctorId: string, patientId: string) => {
    // 1. Check for delegation (The new standard way)
    const qDelegated = query(
        collection(db, ACCESS_REQUESTS_COLLECTION),
        where('patientId', '==', patientId),
        where('delegatedDoctorIds', 'array-contains', doctorId),
        where('status', '==', 'approved')
    );
    const snapDelegated = await getDocs(qDelegated);
    if (!snapDelegated.empty) return true;

    // 2. Check for direct request (Legacy or Direct Doctor access)
    // We check 'requesterId' == doctorId
    const qDirect = query(
        collection(db, ACCESS_REQUESTS_COLLECTION),
        where('patientId', '==', patientId),
        where('requesterId', '==', doctorId),
        where('status', '==', 'approved')
    );
    const snapDirect = await getDocs(qDirect);
    
    return !snapDirect.empty;
};

// NEW: Delegate Access to a Doctor (Admin Function)
export const delegatePatientAccess = async (requestId: string, doctorId: string) => {
    if (!requestId || !doctorId) throw new Error("Invalid request or doctor ID.");

    // Using arrayUnion for safe concurrent updates
    const requestRef = doc(db, ACCESS_REQUESTS_COLLECTION, requestId);
    
    // Optimistic update - Firestore handles existence check or will fail silently/with permission error if doesn't exist/allowed
    // But to be UX friendly, let's just do update.
    try {
        await updateDoc(requestRef, {
            delegatedDoctorIds: arrayUnion(doctorId),
            updatedAt: serverTimestamp()
        });
    } catch (error: any) {
        console.error("Error delegating access:", error);
        throw new Error("Could not update access record: " + error.message);
    }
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


// Get all patients assigned to a specific doctor (Delegated Access)
export const getMyPatients = async (doctorId: string): Promise<UserProfile[]> => {
    try {
        // Find requests where this doctor is in the delegated list
        const q = query(
            collection(db, ACCESS_REQUESTS_COLLECTION),
            where('delegatedDoctorIds', 'array-contains', doctorId),
            where('status', '==', 'approved')
        );
        const snap = await getDocs(q);
        
        if (snap.empty) return [];

        // Extract unique patient IDs
        const patientIds = [...new Set(snap.docs.map(doc => doc.data().patientId))];
        
        if (patientIds.length === 0) return [];

        // Fetch patient profiles in parallel
        // For large datasets, this should use 'in' queries in batches of 10 or pagination
        const userRef = collection(db, USERS_COLLECTION);
        const patientPromises = patientIds.map(pid => getDoc(doc(userRef, pid)));
        
        const patientSnaps = await Promise.all(patientPromises);
        
        return patientSnaps
            .filter(docSnap => docSnap.exists())
            .map(docSnap => ({ id: docSnap.id, ...docSnap.data() } as unknown as UserProfile));
    } catch (error) {
        console.error("Error fetching my patients:", error);
        return [];
    }
};

export const getDoctorStats = async (doctorId: string) => {
    try {
        // 1. Total Patients (Delegated)
        const q = query(
            collection(db, ACCESS_REQUESTS_COLLECTION),
            where('delegatedDoctorIds', 'array-contains', doctorId),
            where('status', '==', 'approved')
        );
        const snap = await getDocs(q);
        const totalPatients = snap.size; // Direct size count is faster than Set if 1 request per patient

        // 2. Today's Appointments (Mock)
        const todayAppointments = 0; 

        return {
            totalPatients,
            todayAppointments,
            criticalAlerts: 0
        };
    } catch (error) {
        console.error("Error fetching doctor stats:", error);
        return { totalPatients: 0, todayAppointments: 0, criticalAlerts: 0 };
    }
};
