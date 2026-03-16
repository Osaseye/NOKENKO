"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onHealthRecordCreated = exports.resetDoctorPassword = exports.createDoctor = void 0;
const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();
const db = admin.firestore();
// Placeholder for AI Analysis
// In a real deployment, you would use OpenAI API or Gemini API here
const analyzeMedicalDocument = async (text) => {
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
// ----------------------------------------------------------------------
// Doctor Account Management
// ----------------------------------------------------------------------
exports.createDoctor = functions.https.onCall(async (data, context) => {
    // Basic caller validation
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'User must be logged in.');
    }
    // In production, check context.auth.token.role === 'admin' or 'hospital_admin'
    try {
        const { email, password, displayName, customClaims } = data;
        const userRecord = await admin.auth().createUser({
            email,
            password,
            displayName,
        });
        if (customClaims) {
            await admin.auth().setCustomUserClaims(userRecord.uid, customClaims);
        }
        return { uid: userRecord.uid };
    }
    catch (error) {
        throw new functions.https.HttpsError('internal', error.message);
    }
});
exports.resetDoctorPassword = functions.https.onCall(async (data, context) => {
    // Basic caller validation
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'User must be logged in.');
    }
    // Check if caller is admin. For now, assume client-side check is sufficient but ideally verify custom claims.
    const { uid, newPassword } = data;
    if (!uid || !newPassword) {
        throw new functions.https.HttpsError('invalid-argument', 'Missing uid or newPassword.');
    }
    try {
        // 1. Update Auth Password
        await admin.auth().updateUser(uid, {
            password: newPassword
        });
        // 2. Update Firestore tempPassword for visibility
        await db.collection('users').doc(uid).update({
            tempPassword: newPassword,
            updatedAt: admin.firestore.FieldValue.serverTimestamp()
        });
        return { success: true };
    }
    catch (error) {
        console.error("Error resetting password:", error);
        throw new functions.https.HttpsError('internal', error.message);
    }
});
exports.onHealthRecordCreated = functions.firestore
    .document('records/{recordId}')
    .onCreate(async (snap, context) => {
    var _a;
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
                const currentScore = ((_a = twinSnap.data()) === null || _a === void 0 ? void 0 : _a.overallScore) || 85;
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
    }
    catch (error) {
        console.error(`Error processing record ${recordId}:`, error);
        await db.collection('records').doc(recordId).update({
            aiStatus: 'failed'
        });
    }
});
//# sourceMappingURL=index.js.map