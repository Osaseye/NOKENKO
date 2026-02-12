import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import QRCode from "react-qr-code";
import { useAuth } from '@/context/AuthContext';
import { doc, onSnapshot, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/services/firebase';
import { getUserProfile } from '@/services/db/userService';
import type { UserProfile } from '@/types/schema';
import toast from 'react-hot-toast';

export const QrScanPage = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [scanState, setScanState] = useState<'scanning' | 'success'>('scanning');
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [allowFullRecords, setAllowFullRecords] = useState(false);
  const [sessionId] = useState(() => `scan_${Math.random().toString(36).substr(2, 9)}`);
  const [manualCode] = useState(() => Math.floor(10000 + Math.random() * 90000).toString());
  
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // Fetch full profile for display code
  useEffect(() => {
      if (currentUser?.uid) {
          getUserProfile(currentUser.uid).then(profile => {
              if (profile) setUserProfile(profile);
          });
      }
  }, [currentUser]);

  // Timer Countdown
  useEffect(() => {
    if (scanState === 'success' || timeLeft <= 0) return;
    const interval = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timeLeft, scanState]);

  // Format time MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Create session and listen for scan
  useEffect(() => {
    if (!currentUser?.uid) return;

    // Create initial session document
    const sessionRef = doc(db, 'qr_sessions', sessionId);
    setDoc(sessionRef, {
        patientId: currentUser.uid,
        manualCode: manualCode, // Save the 5-digit code
        status: 'waiting',
        allowFullRecords: allowFullRecords,
        createdAt: serverTimestamp(),
        expiresAt: new Date(Date.now() + 5 * 60 * 1000) // 5 mins from now
    });

    // Listen for changes
    const unsubscribe = onSnapshot(sessionRef, (snapshot) => {
        const data = snapshot.data();
        if (data && data.status === 'scanned') {
            setScanState('success');
            toast.success("Provider connected successfully!");
            // Optional: navigate away after delay
        }
    });

    return () => unsubscribe();
  }, [currentUser, sessionId, allowFullRecords, manualCode]); // Re-create if permission toggle changes essentially

  // Update permission toggle in realtime if session exists
  const togglePermission = () => {
      const newVal = !allowFullRecords;
      setAllowFullRecords(newVal);
      // Update existing session doc
      setDoc(doc(db, 'qr_sessions', sessionId), { allowFullRecords: newVal }, { merge: true });
  };
  // But we might want to listen for when the connection is established to show success state
  // For now, we just show the code.
  
  return (
    <div className="bg-white font-display text-slate-900 overflow-hidden min-h-screen relative flex flex-col items-center justify-center p-4">
      <style>{`
        /* Scanning line animation */
        @keyframes scan {
            0% { top: 0%; opacity: 0; }
            15% { opacity: 1; }
            85% { opacity: 1; }
            100% { top: 100%; opacity: 0; }
        }
        .scan-line {
            position: absolute;
            left: 0;
            width: 100%;
            height: 3px;
            background: linear-gradient(90deg, transparent, #1142d4, transparent);
            box-shadow: 0 0 10px rgba(17, 66, 212, 0.5);
            animation: scan 2.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
            z-index: 10;
        }
        
        /* Pulse animation for live status */
        @keyframes pulse-ring {
            0% { transform: scale(0.8); opacity: 0.5; }
            100% { transform: scale(2); opacity: 0; }
        }
        .pulse-ring::before {
            content: '';
            position: absolute;
            left: 0; top: 0;
            display: block;
            width: 100%;
            height: 100%;
            background-color: #1142d4;
            border-radius: 50%;
            animation: pulse-ring 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
        }
      `}</style>
      
      {/* Top Navigation / Controls */}
      <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-10">
        <div className="flex items-center gap-3">
          <img src="/icon.png" alt="Nokenko" className="w-8 h-8 object-contain" />
          <span className="font-black text-lg tracking-tighter hidden sm:block">Nokenko</span>
        </div>
        <button 
            onClick={() => navigate(-1)}
            className="group flex size-9 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-slate-900 transition-transform group-hover:rotate-90">close</span>
        </button>
      </nav>
      
      {/* Ambient Background Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[80px] transition-colors duration-1000 ${scanState === 'success' ? 'bg-green-50' : 'bg-blue-50'}`}></div>
      </div>
      
      <div className="z-10 flex w-full max-w-[420px] flex-col gap-6 animate-in slide-in-from-bottom-5 fade-in duration-500">
        {/* Headlines */}
        <div className="text-center space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
             {scanState === 'success' ? 'Connection Established' : 'Share Digital Twin'}
          </h1>
          <p className="text-sm leading-normal text-slate-500 max-w-xs mx-auto">
             {scanState === 'success' ? 'Secure data tunnel active with provider.' : 'Ask the healthcare provider to scan this code to access your full medical history.'}
          </p>
        </div>
        
        {/* QR Card Component */}
        <div 
            className={`relative flex flex-col items-center rounded-2xl bg-white p-5 shadow-xl border transition-all duration-500 ${scanState === 'success' ? 'border-green-200 shadow-green-100 scale-105' : 'border-slate-100'}`}
        >
          {/* Brightness Indicator / Success Badge */}
          <div className={`mb-5 flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-semibold border transition-colors duration-300 ${scanState === 'success' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-yellow-50 text-yellow-700 border-yellow-100'}`}>
            <span className="material-symbols-outlined text-sm">{scanState === 'success' ? 'check_circle' : 'brightness_high'}</span>
            <span>{scanState === 'success' ? 'Scan Verified' : 'Brightness boosted for best results'}</span>
          </div>
          
          {/* QR Code Frame */}
          <div className="relative aspect-square w-full max-w-[220px] p-3 bg-white rounded-xl border border-slate-100 shadow-inner group cursor-pointer">
             {scanState === 'scanning' ? (
                <div className="w-full h-full flex items-center justify-center relative">
                    {/* Scan Line Animation */}
                    <div className="scan-line pointer-events-none"></div>
                    {/* Corner Markers (Decorations) */}
                    <div className="absolute top-0 left-0 w-5 h-5 border-t-4 border-l-4 border-blue-600 rounded-tl-lg -mt-1 -ml-1"></div>
                    <div className="absolute top-0 right-0 w-5 h-5 border-t-4 border-r-4 border-blue-600 rounded-tr-lg -mt-1 -mr-1"></div>
                    <div className="absolute bottom-0 left-0 w-5 h-5 border-b-4 border-l-4 border-blue-600 rounded-bl-lg -mb-1 -ml-1"></div>
                    <div className="absolute bottom-0 right-0 w-5 h-5 border-b-4 border-r-4 border-blue-600 rounded-br-lg -mb-1 -mr-1"></div>
                    {/* The QR Code - Real generated code containing session ID */}
                    <div style={{ height: "100%", margin: "0 auto", maxWidth: 200, width: "100%" }}>
                        <QRCode
                            size={256}
                            style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                            value={JSON.stringify({ sessionId, patientId: currentUser?.uid })}
                            viewBox={`0 0 256 256`}
                        />
                    </div>
                </div>
             ) : (

                 <div className="h-full w-full flex flex-col items-center justify-center animate-in zoom-in fade-in duration-300">
                     <span className="material-symbols-outlined text-green-500 text-8xl mb-2">check_circle</span>
                     <span className="text-sm font-bold text-slate-900">Access Granted</span>
                 </div>
             )}
          </div>
          
          {/* Manual Code Section */}
          <div className="mt-6 flex flex-col items-center gap-2 w-full p-3 bg-slate-50 rounded-xl border border-slate-200">
             <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Manual Entry Code</span>
             <div className="flex items-center gap-3">
                 <span className="font-mono text-xl font-bold text-slate-900 tracking-wider">
                     {manualCode}
                 </span>
                 <button 
                    onClick={() => {
                        const code = manualCode;
                        navigator.clipboard.writeText(code);
                        toast.success("Code copied!");
                    }}
                    className="p-1.5 rounded-md hover:bg-slate-200 text-slate-500 transition-colors"
                    title="Copy Code"
                 >
                     <span className="material-symbols-outlined text-sm">content_copy</span>
                 </button>
             </div>
          </div>
          
          {/* Timer / Security Note */}
          <div className="mt-4 flex items-center justify-between w-full max-w-[220px] px-1">
            <div className={`flex items-center gap-1.5 text-xs font-bold ${scanState === 'success' ? 'text-green-600' : 'text-blue-600'}`}>
              <span className="relative flex h-2 w-2 items-center justify-center mr-1">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${scanState === 'success' ? 'bg-green-600' : 'bg-blue-600'}`}></span>
                <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${scanState === 'success' ? 'bg-green-600' : 'bg-blue-600'}`}></span>
              </span>
              {scanState === 'success' ? 'Session Active' : 'Live Code'}
            </div>
            {scanState === 'scanning' && (
                <div className="text-xs font-medium text-slate-400 tabular-nums">
                Expires in <span className="text-slate-900 font-bold">{formatTime(timeLeft)}</span>
                </div>
            )}
          </div>
        </div>
        
        {/* Permission Toggle */}
        <div className="w-full bg-blue-50/50 rounded-xl p-3 border border-blue-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-600">history</span>
                <div className="text-xs">
                    <p className="font-bold text-slate-900">Share Full History</p>
                    <p className="text-slate-500">Allow access to past records</p>
                </div>
            </div>
            <div className="relative inline-block w-10 h-5 align-middle select-none transition duration-200 ease-in">
                <input 
                    checked={allowFullRecords}
                    onChange={togglePermission}
                    type="checkbox" 
                    name="toggle" 
                    id="toggle" 
                    className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 border-slate-300 appearance-none cursor-pointer transition-all duration-300 left-0"
                />
                <label 
                    htmlFor="toggle" 
                    className={`toggle-label block overflow-hidden h-5 rounded-full cursor-pointer transition-colors duration-300 ${allowFullRecords ? 'bg-primary' : 'bg-slate-300'}`}
                ></label>
            </div>
        </div>
        
        {/* Patient Identity Footer */}
        <div className="group flex w-full items-center justify-between rounded-xl bg-slate-50 p-3 border border-slate-100 transition-all hover:border-blue-200">
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div className="relative">
               {/* Using Patient Avatar */}
               {currentUser?.photoURL ? (
                  <div className="size-10 rounded-full bg-slate-200 bg-center bg-cover border-2 border-white shadow-sm" style={{ backgroundImage: `url("${currentUser.photoURL}")` }}></div>
               ) : (
                  <div className="size-10 rounded-full bg-slate-200 flex items-center justify-center border-2 border-white shadow-sm text-slate-500 font-bold">
                    {currentUser?.displayName ? currentUser.displayName[0] : 'U'}
                  </div>
               )}
              <div className="absolute bottom-0 right-0 size-3 rounded-full bg-green-500 border-2 border-white" title="Online"></div>
            </div>
            {/* Text Info */}
            <div className="flex flex-col">
              <h3 className="text-sm font-bold text-slate-900 leading-tight">
                {currentUser?.displayName || 'Unknown User'} (You)
              </h3>
              <p className="text-[10px] font-mono font-medium text-slate-500 tracking-wide mt-0.5">
                UHR-ID: {currentUser?.uid ? `NK-${currentUser.uid.substring(0, 6).toUpperCase()}` : '...'}
              </p>
            </div>
          </div>
          {/* Verification Badge */}
          <div className="hidden sm:flex items-center gap-1 rounded-lg bg-blue-50 px-2 py-1 text-[10px] font-bold text-blue-600 border border-blue-100">
            <span className="material-symbols-outlined text-sm fill-current">verified_user</span>
            <span>Verified Patient</span>
          </div>
          {/* Mobile only icon for verification */}
          <div className="sm:hidden text-blue-600">
            <span className="material-symbols-outlined text-xl fill-current">verified_user</span>
          </div>
        </div>
        
        {/* Bottom Helper Text */}
        <p className="text-center text-[10px] text-slate-400 mt-1">
            Tap QR code to simulate provider scan
        </p>
      </div>
    </div>
  );
};
