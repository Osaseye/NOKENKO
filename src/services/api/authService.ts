import { 
    getAuth,
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signOut as firebaseSignOut, 
    updateProfile,
    deleteUser
} from 'firebase/auth';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { firebaseConfig } from '../firebase/config';
import { 
    ref, 
    uploadBytes, 
    getDownloadURL 
} from 'firebase/storage';
import { storage } from '../firebase';
import type { User } from 'firebase/auth';
import { auth } from '../firebase';
import { createUserProfile, getUserProfile, updateUserProfile } from '../db/userService'; // Added updateUserProfile
import { createDigitalTwin } from '../db/twinService';

// Admin helper: Create Doctor account without logging out the current admin
export const createDoctorAccount = async (adminId: string, doctorData: any) => {
    // 1. Initialize a secondary app instance to avoid kicking the admin out
    const secondaryAppName = 'SecondaryAuth';
    const secondaryApp = !getApps().length || !getApps().find(a => a.name === secondaryAppName) 
        ? initializeApp(firebaseConfig, secondaryAppName) 
        : getApp(secondaryAppName);
        
    const secondaryAuth = getAuth(secondaryApp);

    try {
        // 2. Create the doctor account on the secondary instance
        const userCredential = await createUserWithEmailAndPassword(
            secondaryAuth, 
            doctorData.email, 
            doctorData.password
        );
        const doctorUser = userCredential.user;

        // 3. Create Profile in Firestore (using the PRIMARY admin auth context implicitly via createUserProfile)
        // Note: We use the UID from the secondary creation, but the write happens via the primary authenticated admin
        await createUserProfile(doctorUser.uid, {
            email: doctorData.email,
            displayName: `Dr. ${doctorData.firstName} ${doctorData.lastName}`,
            role: 'provider',
            hospitalId: adminId, // Link to this admin
            nokenkoId: doctorData.nokenkoId,
            medicalLicenseNumber: doctorData.licenseNumber,
            professionalInfo: {
                specialty: doctorData.specialty,
                yearsExperience: doctorData.yearsExperience,
                bio: doctorData.bio,
                medicalLicenseNumber: doctorData.licenseNumber
            },
            onboardingStatus: 'completed'
        });

        // 4. Sign out the secondary auth so it doesn't linger
        await firebaseSignOut(secondaryAuth);
        
        return doctorUser.uid;
    } catch (error) {
        console.error("Error creating doctor account:", error);
        // Ensure we sign out secondary auth even on error
        await firebaseSignOut(secondaryAuth).catch(() => {});
        throw error;
    }
};

// Add the updateProfilePhoto helper
export const updateProfilePhoto = async (userId: string, file: File) => {
    try {
        const fileRef = ref(storage, `users/${userId}/profile.jpg`);
        const snapshot = await uploadBytes(fileRef, file);
        const photoURL = await getDownloadURL(snapshot.ref);
        
        // Update Authentication Profile
        if (auth.currentUser) {
            await updateProfile(auth.currentUser, { photoURL });
        }
        
        // Update Firestore Profile
        await updateUserProfile(userId, { photoURL });
        
        return photoURL;
    } catch (error) {
        console.error("Profile Photo Upload Error:", error);
        throw error;
    }
};

// Sign Up Flow (Registration + Profile + Twin)
export const registerCitizen = async (email: string, password: string, onboardingData: any) => {
    let user: User | null = null;
    try {
        // 1. Create Auth User
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        user = userCredential.user;

        // 2. Update Auth Profile
        await updateProfile(user, {
            displayName: onboardingData.fullName
        });

        // Calculate Age helper
        const getAge = (dobString: string) => {
            if (!dobString) return 30; // Default
            const today = new Date();
            const birthDate = new Date(dobString);
            let age = today.getFullYear() - birthDate.getFullYear();
            const m = today.getMonth() - birthDate.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            return age;
        };
        const age = getAge(onboardingData.dob);

        // 3. Create Digital Twin first (so we can link it in user profile)
        const twin = await createDigitalTwin(user.uid, onboardingData.vitals, onboardingData.gender, age);

        // 4. Create User Profile in Firestore
        await createUserProfile(user.uid, {
            email: user.email!,
            displayName: onboardingData.fullName,
            role: 'citizen',
            onboardingStatus: 'completed',
            twinId: twin.id,
            nokenkoId: onboardingData.nokenkoId, // Add ID
            // Safe to store basic demographics
            gender: onboardingData.gender,
            nationality: onboardingData.nationality || 'Nigeria', // Default
            dob: onboardingData.dob,
            bloodType: onboardingData.vitals?.bloodType,
            genotype: onboardingData.vitals?.genotype,
            nin: onboardingData.nin
        });

        return user;
    } catch (error: any) {
        console.error("Registration Error:", error);
        
        // If we created a user but failed to complete the profile/twin setup, roll back by deleting the user.
        // This allows the user to click "Create Twin" again without "Email already in use" error.
        if (user && error.code !== 'auth/email-already-in-use') {
             try {
                 await deleteUser(user);
                 console.log("Rolled back user creation due to error");
             } catch (cleanupError) {
                 console.error("Failed to cleanup user:", cleanupError);
             }
        }
        throw error;
    }
};

export const loginUser = async (email: string, password: string) => {
    return signInWithEmailAndPassword(auth, email, password);
};

export const logoutUser = async () => {
    return firebaseSignOut(auth);
};
