import { collection, query, where, orderBy, getDocs, limit, startAfter, DocumentSnapshot } from 'firebase/firestore';
import { db } from '@/services/firebase';
import type { AuditLog } from '@/types/schema';

export const getAuditLogs = async (
    userId: string,
    limitCount = 50,
    startAfterDoc?: DocumentSnapshot
): Promise<{ logs: AuditLog[]; lastDoc: DocumentSnapshot | null }> => {
    try {
        const logsRef = collection(db, 'audit_logs');
        let q = query(
            logsRef,
            where('userId', '==', userId),
            orderBy('timestamp', 'desc'),
            limit(limitCount)
        );

        if (startAfterDoc) {
            q = query(q, startAfter(startAfterDoc));
        }

        const querySnapshot = await getDocs(q);
        const logs = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as AuditLog));

        return {
            logs,
            lastDoc: querySnapshot.docs.length === limitCount ? querySnapshot.docs[querySnapshot.docs.length - 1] : null
        };
    } catch (error) {
        console.error("Error fetching audit logs:", error);
        return { logs: [], lastDoc: null };
    }
};
