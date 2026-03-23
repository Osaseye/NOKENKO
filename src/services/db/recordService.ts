import { 
    collection, 
    doc, 
    setDoc, 
    getDocs, 
    query, 
    where, 
    serverTimestamp,
    orderBy,
    limit,
    startAfter,
    DocumentSnapshot
} from 'firebase/firestore';
import { 
    ref, 
    uploadBytes, 
    getDownloadURL 
} from 'firebase/storage';
import { db, storage } from '../firebase';
import type { HealthRecord } from '@/types/schema';

const RECORDS_COLLECTION = 'records';
const DAILY_LOGS_COLLECTION = 'daily_logs';

export const addDailyLog = async (
    userId: string,
    data: {
        date: string;
        mood: 'good' | 'neutral' | 'poor';
        symptoms: string;
        notes: string;
        sleepHours: number;
        waterIntake: number;
    }
) => {
    try {
        const logRef = doc(collection(db, DAILY_LOGS_COLLECTION));
        const logData = {
            id: logRef.id,
            userId,
            ...data,
            createdAt: serverTimestamp()
        };
        await setDoc(logRef, logData);
        return logData;
    } catch (error) {
        console.error("Error adding daily log:", error);
        throw error;
    }
};

export const getDailyLogs = async (
    userId: string,
    pageSize = 20,
    startAfterDoc?: DocumentSnapshot
): Promise<{ logs: any[]; lastDoc: DocumentSnapshot | null }> => {
    try {
        let q = query(
            collection(db, DAILY_LOGS_COLLECTION),
            where('userId', '==', userId),
            orderBy('date', 'desc'),
            limit(pageSize)
        );
        
        if (startAfterDoc) q = query(q, startAfter(startAfterDoc));
        
        const snapshot = await getDocs(q);
        return {
            logs: snapshot.docs.map(doc => doc.data()),
            lastDoc: snapshot.docs.length === pageSize ? snapshot.docs[snapshot.docs.length - 1] : null
        };
    } catch (error) {
        console.error("Error fetching daily logs:", error);
        throw error;
    }
};

// Upload a file and create a record
export const uploadHealthRecord = async (
    userId: string,
    file: File,
    metadata: {
        title: string,
        type: HealthRecord['type'],
        description?: string,
        twinId: string,
        providerId?: string
    }
) => {
    // 1. Upload File to Storage
    const fileRef = ref(storage, `records/${userId}/${Date.now()}_${file.name}`);
    const snapshot = await uploadBytes(fileRef, file);
    const fileUrl = await getDownloadURL(snapshot.ref);

    // 2. Create Firestore Record
    const recordRef = doc(collection(db, RECORDS_COLLECTION));
    
    // Simulate initial AI processing status
    const aiStatus: HealthRecord['aiStatus'] = 'processing';

    const newRecord: HealthRecord = {
        id: recordRef.id,
        userId,
        twinId: metadata.twinId, // Link to Twin
        type: metadata.type,
        date: serverTimestamp() as any, // Document date (e.g. lab date)
        uploadedAt: serverTimestamp() as any,
        title: metadata.title,
        description: metadata.description || '',
        providerId: metadata.providerId || 'self-upload', // Default for user uploads
        
        fileUrl,
        fileType: file.type,
        fileSize: file.size,
        
        aiStatus: aiStatus,
        aiAnalysis: 'Pending AI Analysis...', // Placeholder
    };

    await setDoc(recordRef, newRecord);
    return newRecord;
};

// Create a clinical record (Vitals, Diagnosis, Prescriptions)
export const createClinicalRecord = async (
    userId: string,
    data: {
        recordType: string;
        encounterDate: string;
        vitals?: {
            sysBP?: number;
            diaBP?: number;
            heartRate?: number;
            temp?: number;
        };
        diagnosis?: {
            code: string;
            notes: string;
        };
        medications?: any[];
        doctorAuthId: string; // The authenticated doctor's ID
    }
) => {
    // 1. Resolve Twin ID (Assuming one active twin per user for MVP)
    const twinsQuery = query(collection(db, 'twins'), where("userId", "==", userId));
    const twinSnap = await getDocs(twinsQuery);
    
    let twinId: string | null = null;
    let currentTwinData: any = {};

    if (!twinSnap.empty) {
        const twinDoc = twinSnap.docs[0];
        twinId = twinDoc.id;
        currentTwinData = twinDoc.data();
    } else {
        // Handle edge case: User has no twin yet. Create one? 
        // For now, we proceed creating the record but can't update twin.
        console.warn("No Digital Twin found for user:", userId);
    }

    // 2. Create the Clinical Record
    const recordRef = doc(collection(db, RECORDS_COLLECTION));
    const newRecord = {
        id: recordRef.id,
        userId,
        twinId,
        providerId: data.doctorAuthId,
        type: data.recordType,
        title: data.recordType === 'vitals' ? 'Vitals Check' : 'Clinical Visit',
        description: data.diagnosis?.notes || 'Routine checkup recorded by doctor.',
        date: data.encounterDate, // string ISO
        uploadedAt: serverTimestamp(),
        
        // Store structured data
        details: {
            vitals: data.vitals,
            diagnosis: data.diagnosis,
            medications: data.medications
        },

        aiStatus: 'completed', // Since we are manually inputting trusted data, we consider it "processed"
        aiAnalysis: 'Verified Clinical Entry',
    };

    await setDoc(recordRef, newRecord);

    return newRecord;
};

// Get all records for a user with pagination
export const getUserRecords = async (
    userId: string,
    pageSize = 20,
    startAfterDoc?: DocumentSnapshot
): Promise<{ records: HealthRecord[]; lastDoc: DocumentSnapshot | null }> => {
    let q = query(
        collection(db, RECORDS_COLLECTION),
        where("userId", "==", userId),
        orderBy("uploadedAt", "desc"),
        limit(pageSize)
    );
    
    if (startAfterDoc) q = query(q, startAfter(startAfterDoc));
    
    const querySnapshot = await getDocs(q);
    
    return {
        records: querySnapshot.docs.map(doc => doc.data() as HealthRecord),
        lastDoc: querySnapshot.docs.length === pageSize ? querySnapshot.docs[querySnapshot.docs.length - 1] : null
    };
};
