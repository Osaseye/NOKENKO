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
    
    // 1. Try Email/ID first (common)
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
