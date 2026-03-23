import React, { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from './AuthContext';
import type { DigitalTwin } from '../types';

interface TwinContextType {
  twin: DigitalTwin | null;
  loading: boolean;
}

const TwinContext = createContext<TwinContextType>({ twin: null, loading: true });

export const useTwinContext = () => useContext(TwinContext);

export const TwinProvider = ({ children }: { children: ReactNode }) => {
  const { currentUser } = useAuth();
  const [twin, setTwin] = useState<DigitalTwin | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  
  useEffect(() => {
    if (!currentUser?.uid) {
      setTwin(null);
      setLoading(false);
      return;
    }
    
    const q = query(collection(db, 'twins'), where('userId', '==', currentUser.uid));
    const unsubscribe = onSnapshot(q, (snap) => {
      setTwin(snap.empty ? null : (snap.docs[0].data() as DigitalTwin));
      setLoading(false);
    }, (err) => {
      console.error('Error fetching twin snapshot:', err);
      setLoading(false);
    });
    
    return () => unsubscribe();
  }, [currentUser?.uid]);
  
  return (
    <TwinContext.Provider value={{ twin, loading }}>
      {children}
    </TwinContext.Provider>
  );
};
