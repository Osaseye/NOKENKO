// Audit logging service

import { collection, addDoc, query, where, orderBy, getDocs, limit, startAfter, Timestamp } from 'firebase/firestore';
import { db } from '@/services/firebase';
import type { AuditLog, Role } from '@/types';
import type { UserRole } from '@/types/schema';

const AUDIT_COLLECTION = 'audit_logs';

export const createAuditLog = async (
  actorId: string,
  actorRole: Role,
  action: string,
  resourceType: string,
  resourceId: string,
  metadata?: Record<string, any>
): Promise<void> => {
  try {
    const auditLog = {
      actorId,
      userId: actorId, // Fallback since userId is required in schema
      actorRole: actorRole as unknown as UserRole,
      action,
      details: metadata ? JSON.stringify(metadata) : '',
      resourceType,
      resourceId,
      timestamp: Timestamp.now(),
      status: 'success' as const
    } as Omit<AuditLog, 'id'>;

    await addDoc(collection(db, AUDIT_COLLECTION), auditLog);
  } catch (error) {
    console.error('Failed to create audit log:', error);
    // Don't throw - audit logging should not break app functionality
  }
};

export const getAuditLogs = async (
  resourceId?: string,
  resourceType?: string,
  pageSize = 50,
  startAfterDoc?: any
): Promise<{ logs: AuditLog[]; lastDoc: any | null }> => {
  try {
    let q = query(collection(db, AUDIT_COLLECTION), orderBy('timestamp', 'desc'), limit(pageSize));
    
    if (resourceId) {
      q = query(q, where('resourceId', '==', resourceId));
    }
    
    if (resourceType) {
      q = query(q, where('resourceType', '==', resourceType));
    }

    if (startAfterDoc) {
      q = query(q, startAfter(startAfterDoc));
    }

    const snapshot = await getDocs(q);
    return {
      logs: snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as AuditLog[],
      lastDoc: snapshot.docs.length === pageSize ? snapshot.docs[snapshot.docs.length - 1] : null
    };
  } catch (error) {
    console.error('Failed to fetch audit logs:', error);
    return { logs: [], lastDoc: null };
  }
};

export const getUserAuditHistory = async (userId: string): Promise<AuditLog[]> => {
  try {
    const q = query(
      collection(db, AUDIT_COLLECTION),
      where('actorId', '==', userId),
      orderBy('timestamp', 'desc')
    );

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as AuditLog[];
  } catch (error) {
    console.error('Failed to fetch user audit history:', error);
    return [];
  }
};
