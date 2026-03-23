import { initializeApp, getApp, getApps, deleteApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { 
    getFirestore, 
    collection, 
    doc, 
    setDoc, 
    serverTimestamp,
    query,
    where,
    getDocs,
    getDoc,
    updateDoc,
    limit,
    startAfter
} from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { firebaseConfig } from '@/services/firebase/config';
import { db, auth } from '@/services/firebase';
import type { UserProfile } from '@/types/schema';

const USERS_COLLECTION = 'users';

export interface CreateDoctorData {
    email: string;
    firstName: string;
    lastName: string;
    password?: string; // Optional if using invitation flow
    specialty: string;
    medicalLicenseNumber: string;
    bio?: string;
}

/**
 * Creates a new Doctor account linked to the current Hospital Admin without logging out the admin.
 * Uses a secondary Firebase App instance.
 */
export const createDoctorAccount = async (adminId: string, doctorData: CreateDoctorData) => {
    // 1. Validate Admin
    if (!auth.currentUser || auth.currentUser.uid !== adminId) {
        throw new Error("Unauthorized: Determine admin status failed.");
    }

    // 2. Initialize secondary app to avoid session conflict
    const SECONDARY_APP_NAME = 'SecondaryApp';
    let secondaryApp;
    try {
        secondaryApp = getApp(SECONDARY_APP_NAME);
    } catch (e) {
        secondaryApp = initializeApp(firebaseConfig, SECONDARY_APP_NAME);
    }

    const secondaryAuth = getAuth(secondaryApp);

    try {
        // 3. Create Authentication Record
        const password = doctorData.password || generateTemporaryPassword();
        const userCredential = await createUserWithEmailAndPassword(secondaryAuth, doctorData.email, password);
        const newDoctorUid = userCredential.user.uid;

        // 4. Update Auth Profile (Display Name)
        await updateProfile(userCredential.user, {
            displayName: `Dr. ${doctorData.firstName} ${doctorData.lastName}`
        });

        // 5. Create Firestore Profile (Using main admin auth/db instance)
        const doctorProfile: UserProfile = {
            uid: newDoctorUid,
            email: doctorData.email,
            displayName: `Dr. ${doctorData.firstName} ${doctorData.lastName}`,
            role: 'provider',
            hospitalId: adminId, // Link to Hospital Admin
            providerId: `DR-${newDoctorUid.slice(0, 6).toUpperCase()}`,
            medicalLicenseNumber: doctorData.medicalLicenseNumber,
            professionalInfo: {
                specialty: doctorData.specialty,
                bio: doctorData.bio || '',
                medicalLicenseNumber: doctorData.medicalLicenseNumber
            },
            createdAt: serverTimestamp(), // Type assertion might be needed if using client SDK types
            updatedAt: serverTimestamp()
        } as any; // Cast as any because serverTimestamp() returns FieldValue, not Timestamp

        await setDoc(doc(db, USERS_COLLECTION, newDoctorUid), doctorProfile);

        // 6. Cleanup
        await secondaryAuth.signOut();
        // Ideally delete the app instance to free resources, but keeping it is okay for repeated use
        // await deleteApp(secondaryApp); 

        return { success: true, uid: newDoctorUid, email: doctorData.email, password }; // Return password if auto-generated
    } catch (error: any) {
        console.error("Error creating doctor account:", error);
        throw new Error(error.message || "Failed to create doctor account");
    }
};

/**
 * Fetch all doctors (providers) in the system.
 */
export const getHospitalDoctors = async (
    hospitalId: string,
    pageSize = 50,
    startAfterDoc?: any
): Promise<{ doctors: UserProfile[]; lastDoc: any | null }> => {
    try {
        let q = query(
            collection(db, USERS_COLLECTION),
            where('role', '==', 'provider'),
            where('hospitalId', '==', hospitalId),
            limit(pageSize)
        );

        if (startAfterDoc) q = query(q, startAfter(startAfterDoc));

        const snapshot = await getDocs(q);
        return {
            doctors: snapshot.docs.map(doc => doc.data() as UserProfile),
            lastDoc: snapshot.docs.length === pageSize ? snapshot.docs[snapshot.docs.length - 1] : null
        };
    } catch (error) {
        console.error("Error fetching doctors:", error);
        return { doctors: [], lastDoc: null };
    }
};

/**
 * Disable or remove a doctor's access.
 * Note: Only disables Firestore entry. Auth disablement requires Admin SDK (Cloud Function).
 */
export const disableDoctorAccount = async (doctorId: string) => {
    // For now, we just mark status in Firestore. Real auth disable needs backend logic.
    await updateDoc(doc(db, USERS_COLLECTION, doctorId), {
        isActive: false // Assuming we add this field or handle it via logic
    });
};

function generateTemporaryPassword(): string {
    return Math.random().toString(36).slice(-8) + "!Aa1"; // Simple generic password
}

import { functions } from '@/services/firebase';

/**
 * Resets a doctor's password using Cloud Functions.
 * Requires the `resetDoctorPassword` function to be deployed.
 */
export const resetDoctorPassword = async (doctorId: string): Promise<string> => {
    try {
        const resetFunction = httpsCallable(functions, 'resetDoctorPassword');
        
        const newPassword = generateTemporaryPassword();
        
        await resetFunction({
            uid: doctorId,
            newPassword
        });

        return newPassword;
    } catch (error: any) {
        console.error("Error resetting password:", error);
        throw new Error(error.message || "Failed to reset password via Cloud Function");
    }
};
