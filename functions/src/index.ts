import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

admin.initializeApp();
const db = admin.firestore();

// Placeholder for AI Analysis
// In a real deployment, you would use OpenAI API or Gemini API here
const analyzeMedicalDocument = async (text: string) => {
    // Mock Analysis Logic
    const keywords = ['hypertension', 'diabetes', 'elevated', 'normal'];
    const found = keywords.filter(k => text.toLowerCase().includes(k));
    
    return {
        summary: `Analyzed document. Found potential indicators: ${found.join(', ') || 'None significant'}.`,
        vitals: {
            // Mock extracted data
            systolic: text.includes('120') ? 120 : 130,
            diastolic: 80,
            heartRate: 72
        },
        riskLevel: found.includes('elevated') ? 'moderate' : 'low'
    };
};

export const onHealthRecordCreated = functions.firestore
    .document('records/{recordId}')
    .onCreate(async (snap, context) => {
        const record = snap.data();
        const recordId = context.params.recordId;

        try {
            console.log(`Processing record ${recordId} for user ${record.userId}`);

            // 1. Simulate Text Extraction (OCR/PDF Parsing)
            const mockText = "Patient shows signs of hypertension. BP 130/80. Heart Rate 72 bpm. Advised rest.";
            
            // 2. Perform AI Analysis
            const analysis = await analyzeMedicalDocument(mockText);

            // 3. Update the Record with Analysis
            await db.collection('records').doc(recordId).update({
                aiStatus: 'completed',
                aiAnalysis: analysis.summary,
                metrics: analysis.vitals
            });

            // 4. Update the Digital Twin
            if (record.twinId) {
                const twinRef = db.collection('twins').doc(record.twinId);
                const twinSnap = await twinRef.get();
                
                if (twinSnap.exists) {
                    const currentScore = twinSnap.data()?.overallScore || 85;
                    const newScore = analysis.riskLevel === 'moderate' ? currentScore - 5 : currentScore + 1;

                    await twinRef.update({
                        overallScore: Math.min(100, Math.max(0, newScore)),
                        status: analysis.riskLevel === 'moderate' ? 'at-risk' : 'healthy',
                        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
                        // Append to history (simplified)
                        history: admin.firestore.FieldValue.arrayUnion({
                           date: new Date(),
                           score: newScore,
                           changeReason: `Analysis of record: ${record.title}` 
                        })
                    });
                }
            }

            console.log(`Successfully processed record ${recordId}`);

        } catch (error) {
            console.error(`Error processing record ${recordId}:`, error);
            await db.collection('records').doc(recordId).update({
                aiStatus: 'failed'
            });
        }
    });
