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
import { db, app } from '../firebase';
import { getAI, getGenerativeModel, VertexAIBackend } from "firebase/ai";
import { createNotification } from './notificationService';
import type { DigitalTwin, TwinSnapshot } from '@/types/schema';

const TWINS_COLLECTION = 'twins';

// Helper to get model safely
const getModel = () => {
    try {
        const ai = getAI(app, { backend: new VertexAIBackend() });
        // Using gemini-2.5-flash based on latest docs
        return getGenerativeModel(ai, { model: "gemini-2.5-flash" });
    } catch (e) {
        console.warn("Vertex AI not initialized:", e);
        return null;
    }
}

// Initialize a new Twin for a user
export const createDigitalTwin = async (userId: string, vitals: any, gender: string, age: number = 25) => {
    const twinRef = doc(collection(db, TWINS_COLLECTION));
    
    // Default baseline
    let initialScore = 80;
    let systems = {
        cardiovascular: 85,
        respiratory: 85,
        nervous: 85,
        digestive: 80,
        immune: 80
    };

    // Use Vertex AI to generate a personalized baseline if possible
    try {
        const model = getModel();
        if (model) {
            const prompt = `
                Analyze these patient vitals to generate a baseline digital twin health profile.
                Data:
                - Gender: ${gender}
                - Age: ${age}
                - Height: ${vitals?.height} cm
                - Weight: ${vitals?.weight} kg
                - Genotype: ${vitals?.genotype}
                - Blood Type: ${vitals?.bloodType}

                Task: Return a robust JSON object ONLY. No markdown.
                Format:
                {
                    "overallScore": number (0-100),
                    "systems": {
                        "cardiovascular": number (0-100),
                        "respiratory": number (0-100),
                        "nervous": number (0-100),
                        "digestive": number (0-100),
                        "immune": number (0-100)
                    },
                    "status": "healthy" | "attention_needed" | "critical"
                }
                Base scores around 85 for healthy individuals. Adjust for risks (e.g. Sickle Cell, High BMI).
            `;
            
            const result = await model.generateContent(prompt);
            const text = result.response.text();
            // Simple cleanup to ensure valid JSON (remove backticks if any)
            const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
            const aiData = JSON.parse(jsonStr);

            if (aiData.overallScore) initialScore = aiData.overallScore;
            if (aiData.systems) systems = { ...systems, ...aiData.systems };
        }
    } catch (e) {
        console.warn("AI Twin Generation failed, falling back to heuristics", e);
        // Fallback logic could be added here (e.g. BMI calc)
    }

    const newTwin: DigitalTwin = {
        id: twinRef.id,
        userId: userId,
        createdAt: serverTimestamp() as any,
        updatedAt: serverTimestamp() as any, // Use serverTimestamp for creation too
        status: (initialScore > 75 ? 'healthy' : 'at-risk'), 
        overallScore: initialScore,
        systems: systems,
        attributes: {
            age: age,
            height: Number(vitals?.height) || 0,
            weight: Number(vitals?.weight) || 0,
            gender: (gender as 'male' | 'female' | 'other') || 'other',
            bloodType: vitals?.bloodType || 'Unknown'
        },
        metrics: {
            ...(vitals?.systolic && { systolic: Number(vitals.systolic) }),
            ...(vitals?.diastolic && { diastolic: Number(vitals.diastolic) }),
            ...(vitals?.heartRate && { heartRate: Number(vitals.heartRate) }),
            ...(vitals?.temperature && { temperature: Number(vitals.temperature) }),
        },
        history: [{
            date: new Date() as any, 
            score: initialScore,
            changeReason: 'Twin Genesis: AI Inception'
        }]
    };

    await setDoc(twinRef, newTwin);

    // Notify user of genesis
    await createNotification(
        userId,
        "Digital Twin Activated",
        "Your digital health twin has been successfully initialized based on your profile.",
        "success",
        "/twin"
    );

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

// Regenerate Twin Analysis based on new data
export const regenerateTwinAnalysis = async (userId: string, newData: any, dataType: 'vitals' | 'log' | 'record') => {
    // 1. Get current twin
    let twin = await getTwinByUserId(userId);
    
    // If no twin exists, try to initialize one (Lazy Creation)
    if (!twin) {
        console.warn("No twin found for user. Attempting lazy initialization...");
        try {
            // We use default demographics as we don't have them handy in this flow.
            // In a real app, we would fetch the user profile document here.
             twin = await createDigitalTwin(userId, newData, 'other', 30);
             if (!twin) throw new Error("Automatic twin creation failed");
             
             // If we just created it using newData (vitals), the analysis is essentially done by the creation baseline.
             // We can return early or allow the flow to run again to produce a specific "Update" entry.
             // Let's return early to avoid double notification/history.
             return { 
                 overallScore: twin.overallScore, 
                 systems: twin.systems, 
                 status: twin.status, 
                 changeReason: "Twin Genesis from data upload" 
             };
        } catch (err) {
            console.error("Failed to lazy-create twin:", err);
            return null;
        }
    }

    try {
        const model = getModel();
        if (!model) return null;

        const prompt = `
            Update Digital Twin Status.
            Current Twin State: ${JSON.stringify(twin.systems)} (Overall: ${twin.overallScore})
            New Incoming Data (${dataType}): ${JSON.stringify(newData)}

            Task: strict JSON output only.
            Analyze how this new data affects the twin's health scores.
            Return:
            {
                "overallScore": number (new score),
                "systems": { ...key-value updates for affected systems... },
                "changeReason": "Short summary of why scores changed (e.g. 'Elevated BP detected')",
                "status": "healthy" | "attention_needed" | "critical"
            }
            Keep changes conservative unless data is critical.
        `;

        const result = await model.generateContent(prompt);
        const text = result.response.text();
        
        let analysis: any;
        try {
            const jsonMatch = text.match(/\{[\s\S]*\}/);
            if (!jsonMatch) throw new Error('No JSON object in response');
            analysis = JSON.parse(jsonMatch[0]);
        } catch (err) {
            console.error('Failed to parse AI response:', text, err);
            return null;
        }

        if (typeof analysis.overallScore !== 'number') return null;

        // Merge systems
        const updatedSystems = { ...twin.systems, ...analysis.systems };

        // Helper to normalize metrics for history snapshot (always numbers)
        const normalizeMetrics = (metrics: any) => {
            if (!metrics) return undefined;
            const result: any = {};
            if (metrics.systolic) result.systolic = typeof metrics.systolic === 'object' ? metrics.systolic.value : metrics.systolic;
            if (metrics.diastolic) result.diastolic = typeof metrics.diastolic === 'object' ? metrics.diastolic.value : metrics.diastolic;
            if (metrics.heartRate) result.heartRate = typeof metrics.heartRate === 'object' ? metrics.heartRate.value : metrics.heartRate;
            if (metrics.temperature) result.temperature = typeof metrics.temperature === 'object' ? metrics.temperature.value : metrics.temperature;
            // Add other fields if necessary
            return result;
        };

        const updates: Partial<DigitalTwin> = {
            overallScore: analysis.overallScore,
            systems: updatedSystems,
            status: analysis.status,
            history: [
                ...(twin.history || []), // Ensure history exists
                {
                    date: new Date() as any, // In Firestore this saves as Timestamp
                    score: analysis.overallScore,
                    changeReason: analysis.changeReason || `Update from ${dataType}`,
                    systems: analysis.systems,
                    metrics: normalizeMetrics(twin.metrics)
                }
            ]
        };

        // Sync raw metrics and physical attributes if available
        if (dataType === 'vitals' && newData) {
            updates.attributes = {
                ...twin.attributes,
                weight: Number(newData.weight) || twin.attributes.weight,
            };

            const newMetrics = {
                ...twin.metrics,
                systolic: Number(newData.systolic) || twin.metrics?.systolic,
                diastolic: Number(newData.diastolic) || twin.metrics?.diastolic,
                heartRate: Number(newData.heartRate) || twin.metrics?.heartRate,
                temperature: Number(newData.temperature) || twin.metrics?.temperature,
            };
            
            updates.metrics = newMetrics;
            
            // Update the history entry we just created to include these NEW metrics instead of old ones
            const historyEntry = (updates.history as any[]).pop();
            historyEntry.metrics = normalizeMetrics(newMetrics);
            (updates.history as any[]).push(historyEntry);
        }

        await updateTwinStats(twin.id, updates);

        // Trigger Notification
        const scoreDiff = analysis.overallScore - twin.overallScore;
        const trend = scoreDiff > 0 ? 'improved' : scoreDiff < 0 ? 'declined' : 'remained stable';
        
        await createNotification(
            userId,
            "Digital Twin Updated",
            `Your health analysis has been updated based on recent ${dataType}. Overall score ${trend} (${analysis.overallScore}).`,
            scoreDiff >= 0 ? "success" : "warning",
            "/twin"
        );

        return analysis;

    } catch (error) {
        console.error("Twin Regeneration Failed:", error);
        return null; // Fail gracefully
    }
};
