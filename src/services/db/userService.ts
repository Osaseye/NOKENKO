import { 
    doc, 
    setDoc, 
    getDoc, 
    serverTimestamp 
} from 'firebase/firestore';
import { db } from '../firebase';
import type { UserProfile, UserRole } from '@/types/schema';

const USERS_COLLECTION = 'users';

export const createUserProfile = async (uid: string, data: Partial<UserProfile> & { nokenkoId?: string; bloodType?: string; genotype?: string; dob?: string; nin?: string; nationality?: string; gender?: string; }) => {
    const userRef = doc(db, USERS_COLLECTION, uid);
    
    const newUser: any = { // Use any briefly or update interface, using any for speed to accommodate new fields
        uid,
        email: data.email || '',
        displayName: data.displayName || 'Anonymous',
        role: data.role || 'citizen',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        ...data
    };

    await setDoc(userRef, newUser, { merge: true });
    return newUser;
};

export const updateUserProfile = async (uid: string, data: Partial<UserProfile>) => {
    const userRef = doc(db, USERS_COLLECTION, uid);
    await setDoc(userRef, { ...data, updatedAt: serverTimestamp() }, { merge: true });
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
    const userRef = doc(db, USERS_COLLECTION, uid);
    const docSnap = await getDoc(userRef);

    if (docSnap.exists()) {
        return docSnap.data() as UserProfile;
    } else {
        return null;
    }
};
