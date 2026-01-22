// Audit logging service

import { collection, addDoc, query, where, orderBy, getDocs } from 'firebase/firestore';
import { db } from '@/services/firebase';
import type { AuditLog, Role } from '@/types';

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
    const auditLog: Omit<AuditLog, 'id'> = {
      actorId,
      actorRole,
      action,
      resourceType,
      resourceId,
      timestamp: new Date().toISOString(),
      metadata,
    };

    await addDoc(collection(db, AUDIT_COLLECTION), auditLog);
  } catch (error) {
    console.error('Failed to create audit log:', error);
    // Don't throw - audit logging should not break app functionality
  }
};

export const getAuditLogs = async (
  resourceId?: string,
  resourceType?: string
): Promise<AuditLog[]> => {
  try {
    let q = query(collection(db, AUDIT_COLLECTION), orderBy('timestamp', 'desc'));
    
    if (resourceId) {
      q = query(q, where('resourceId', '==', resourceId));
    }
    
    if (resourceType) {
      q = query(q, where('resourceType', '==', resourceType));
    }

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as AuditLog[];
  } catch (error) {
    console.error('Failed to fetch audit logs:', error);
    return [];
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
