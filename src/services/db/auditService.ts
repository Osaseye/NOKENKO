import { collection, query, where, orderBy, getDocs, limit } from 'firebase/firestore';
import { db } from '@/services/firebase';

export interface AuditLog {
    id: string;
    userId: string;
    action: string;
    details: string;
    timestamp: any; // Firestore Timestamp
    resourceType: string;
    resourceId?: string;
    ipAddress?: string;
    userAgent?: string;
    status: 'success' | 'failure' | 'warning';
}

export const getAuditLogs = async (userId: string, limitCount = 50): Promise<AuditLog[]> => {
    try {
        const logsRef = collection(db, 'audit_logs');
        const q = query(
            logsRef,
            where('userId', '==', userId),
            orderBy('timestamp', 'desc'),
            limit(limitCount)
        );

        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as AuditLog));
    } catch (error) {
        console.error("Error fetching audit logs:", error);
        return [];
    }
};
