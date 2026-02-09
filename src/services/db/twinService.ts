import { 
    collection, 
    doc, 
    setDoc, 
    getDoc, 
    updateDoc, 
    serverTimestamp,
    query,
    where,
    getDocs
} from 'firebase/firestore';
import { db } from '../firebase';
import type { DigitalTwin, TwinSnapshot } from '@/types/schema';

const TWINS_COLLECTION = 'twins';

// Initialize a new Twin for a user
export const createDigitalTwin = async (userId: string, vitals: any, gender: string) => {
    const twinRef = doc(collection(db, TWINS_COLLECTION));
    
    // Logic to calculate initial score based on vitals (simplified for V1)
    const initialScore = 85; 

    const newTwin: DigitalTwin = {
        id: twinRef.id,
        userId: userId,
        createdAt: serverTimestamp() as any,
        updatedAt: serverTimestamp() as any,
        status: 'healthy', // Default start
        overallScore: initialScore,
        systems: {
            cardiovascular: 90,
            respiratory: 90,
            nervous: 85
        },
        attributes: {
            age: 0, // Should calculate from DOB
            height: vitals?.height || 0,
            weight: vitals?.weight || 0,
            gender: (gender as 'male' | 'female' | 'other') || 'other',
            bloodType: vitals?.bloodType || null
        },
        history: [{
            date: new Date() as any, // serverTimestamp() not allowed in arrays
            score: initialScore,
            changeReason: 'Twin Genesis: Initial creation'
        }]
    };

    await setDoc(twinRef, newTwin);
    return newTwin;
};

// Get Twin by User ID
export const getTwinByUserId = async (userId: string): Promise<DigitalTwin | null> => {
    const q = query(collection(db, TWINS_COLLECTION), where("userId", "==", userId));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) return null;
    
    // Assume one twin per user for now
    return querySnapshot.docs[0].data() as DigitalTwin;
};

// Update Twin stats (e.g., after AI analysis)
export const updateTwinStats = async (twinId: string, updates: Partial<DigitalTwin>) => {
    const twinRef = doc(db, TWINS_COLLECTION, twinId);
    await updateDoc(twinRef, {
        ...updates,
        updatedAt: serverTimestamp()
    });
};
