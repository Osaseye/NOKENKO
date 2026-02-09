// Custom hook for managing Digital Twin data

import { useState, useEffect } from 'react';
import type { DigitalTwin } from '@/types/schema';
import { getTwinByUserId } from '@/services/db/twinService';
import { useAuth } from '@/context/AuthContext';

export const useTwin = (targetUserId?: string) => {
  const { currentUser } = useAuth();
  const userIdToFetch = targetUserId || currentUser?.uid;

  const [twin, setTwin] = useState<DigitalTwin | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userIdToFetch) {
      if (!targetUserId && !currentUser?.uid) {
         // Only stop loading if we truly have no ID to look for
         setLoading(false);
      }
      return;
    }

    const fetchTwin = async () => {
      try {
        setLoading(true);
        const data = await getTwinByUserId(userIdToFetch);
        setTwin(data);
        setError(null);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch twin data');
      } finally {
        setLoading(false);
      }
    };

    fetchTwin();
  }, [userIdToFetch]);

  const refreshTwin = async () => {
    if (!userIdToFetch) return;
    setLoading(true);
    try {
        const data = await getTwinByUserId(userIdToFetch);
        setTwin(data);
    } catch (err) {
        console.error(err);
    } finally {
        setLoading(false);
    }
  };

  // expose helper for tests/components
  return { twin, loading, error, refreshTwin, twinData: twin };
};
