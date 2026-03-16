import React, { useState, useEffect, useRef } from 'react';
import { DigitalTwin } from '@/components/visualizations/DigitalTwin';
import { useAuth } from '@/context/AuthContext';
import { useTwin } from '@/hooks/useTwin';
import { getPendingRequestsForPatient, respondToAccessRequest } from '@/services/db/doctorService';
import { getUserRecords } from '@/services/db/recordService';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/services/firebase';
import { format } from 'date-fns';
import type { AccessRequest } from '@/services/db/doctorService';
import { toast } from 'sonner';
import { ShieldCheck, X, Check } from 'lucide-react';

// Helper to safely extract metric values which might be objects { value, trend }
const getVal = (val: any) => {
    if (val && typeof val === 'object' && 'value' in val) return val.value;
    return val;
}

export const DashboardPage = () => {
  const { currentUser } = useAuth();
  const { twin, loading: twinLoading } = useTwin();
  
  const [lastVisit, setLastVisit] = useState<{record: any, doctor: any} | null>(null);
  const [visitLoading, setVisitLoading] = useState(true);

  // Track previous requests to only toast new ones
  const prevRequestsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
      if (!currentUser?.uid) return;
      
      const fetchLastVisit = async () => {
          try {
              const records = await getUserRecords(currentUser.uid);
              // Filter for records created by a provider (has providerId and not self-upload)
              const visitRecord = records.find(r => r.providerId && r.providerId !== 'self-upload' && r.providerId !== currentUser.uid);
              
              if (visitRecord && visitRecord.providerId) {
                  const docRef = doc(db, 'users', visitRecord.providerId);
                  const docSnap = await getDoc(docRef);
                  if (docSnap.exists()) {
                      setLastVisit({
                          record: visitRecord,
                          doctor: docSnap.data()
                      });
                  }
              }
          } catch (e) {
              console.error("Error fetching last visit", e);
          } finally {
              setVisitLoading(false);
          }
      };

      fetchLastVisit();

      const unsubscribe = getPendingRequestsForPatient(currentUser.uid, (requests) => {
          // Check for new requests
          const currentIds = new Set(requests.map(r => r.id!));
          
          requests.forEach(req => {
              if (req.id && !prevRequestsRef.current.has(req.id)) {
                  // This is a new request - trigger Toast
                  triggerAccessToast(req);
              }
          });
          
          prevRequestsRef.current = currentIds;
      });
      return () => unsubscribe();
  }, [currentUser?.uid]);

  const triggerAccessToast = (req: AccessRequest) => {
      // Determine requester display name safely
      const requesterDisplay = req.requesterName || (req as any).doctorName || (req.requesterRole === 'hospital_admin' ? 'A Hospital' : 'A Doctor');
      
      toast.custom((id) => (
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-4 w-full max-w-sm animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-50 rounded-full text-blue-600 shrink-0 border border-blue-100">
                      <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-slate-900 leading-tight mb-1">Access Request</h4>
                      <p className="text-sm text-slate-500 leading-relaxed">
                          <span className="font-semibold text-slate-800">{requesterDisplay}</span> is requesting permission to view your health records.
                      </p>
                  </div>
              </div>
              
              <div className="flex items-center gap-3 mt-4 pl-[52px]">
                  <button 
                      onClick={() => {
                          respondToAccessRequest(req.id!, false);
                          toast.dismiss(id);
                      }}
                      className="px-4 py-2 rounded-lg text-slate-500 text-xs font-bold hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all flex items-center gap-2"
                  >
                      <X className="w-3.5 h-3.5" />
                      Deny
                  </button>
                  <button 
                      onClick={() => {
                          respondToAccessRequest(req.id!, true);
                          toast.success(`Access granted to ${requesterDisplay}`);
                          toast.dismiss(id);
                      }}
                      className="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 shadow-sm shadow-blue-200 hover:shadow-md transition-all flex items-center gap-2"
                  >
                      <Check className="w-3.5 h-3.5" />
                      Allow Access
                  </button>
              </div>
          </div>
      ), { 
          duration: Infinity, 
          position: 'top-right'
      });
  };

  // Determine display gender (default to male if loading or not set)

  const displayGender = twin?.attributes?.gender === 'female' ? 'female' : 'male';

  return (
    <div className="flex-1 min-h-full">
      {/* Access Requests are now handled via Toasts */}

      {/* Header Section */}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
            Good morning, {currentUser?.displayName?.split(' ')[0] || 'User'}
          </h1>
          <p className="text-slate-500 mt-1">Here is your daily health overview.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="group relative p-3 rounded-2xl bg-white text-slate-400 hover:text-primary hover:bg-blue-50/50 transition-all duration-300 shadow-sm hover:shadow-md border border-slate-100 hover:border-blue-100">
            <span className="material-symbols-outlined text-[24px] group-hover:scale-110 transition-transform duration-300">notifications</span>
            <span className="absolute top-3 right-3.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white animate-pulse"></span>
            
            {/* Tooltip */}
            <span className="absolute -bottom-10 right-0 bg-slate-800 text-white text-[10px] font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              3 new alerts
            </span>
          </button>
        </div>
      </div>

      {/* Alert Banner */}
      {/* 
      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 mb-8 flex items-start space-x-3 shadow-sm">
        <span className="material-symbols-outlined text-blue-600 mt-0.5">info</span>
        <div className="flex-1">
          <h3 className="text-sm font-bold text-blue-900">Harmattan Health Advisory</h3>
          <p className="text-sm text-blue-700 mt-1 leading-relaxed">
            Air quality index is currently moderate. Consider wearing a mask if you have respiratory sensitivities.
          </p>
        </div>
        <button className="text-blue-500 hover:text-blue-700 transition-colors">
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>
      </div> 
      */}

      {/* Main Grid: Twin & Visit */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Digital Twin Card */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 relative overflow-hidden group">
          {/* Decorative Background Blob */}
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-500"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between h-full gap-6">
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <span className="px-2 py-1 rounded-md bg-green-50 border border-green-100 text-green-700 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                     <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                     Active
                  </span>
                  <span className="text-xs text-slate-400 flex items-center">
                    <span className="material-symbols-outlined text-[14px] mr-1">sync</span> 
                    Synced 2 mins ago
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">My Digital Twin</h2>
                <p className="text-slate-500 text-sm max-w-md leading-relaxed">
                   Your predictive health model is running normally. No immediate anomalies detected in your recent vitals.
                </p>
              </div>
              <div className="mt-6">
                <button className="bg-primary hover:bg-blue-900 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-[20px]">science</span>
                  Generate New Twin Analysis
                </button>
              </div>
            </div>

            {/* Twin Animation Visualization */}
            <div className="flex items-center justify-center md:justify-end min-h-[300px] md:w-64">
               {twinLoading ? (
                   <div className="flex flex-col items-center justify-center gap-2 h-full w-full">
                        <span className="w-6 h-6 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></span>
                        <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Loading...</span>
                   </div>
               ) : (
                   <div className="relative w-full h-full flex items-center justify-center scale-90 origin-right transition-all duration-1000">
                      <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 opacity-50"></div>
                      <DigitalTwin 
                          type="anterior" 
                          gender={displayGender} 
                          height={320}
                          highlightedMuscles={[]}
                      />
                      
                      {/* Floating Status Dots Overlay */}
                      <div className="absolute top-10 right-0 bg-white shadow-md p-1.5 rounded-lg border border-slate-100 animate-bounce z-20" style={{ animationDuration: '3s' }}>
                        <span className="block w-2 h-2 bg-green-500 rounded-full"></span>
                      </div>
                   </div>
               )}
            </div>
          </div>
        </div>

        {/* Last Visit Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <h3 className="font-bold text-lg text-slate-900">Last Visit</h3>
            <a href="/records" className="text-xs font-bold text-primary hover:underline uppercase tracking-wide cursor-pointer">View All</a>
          </div>
          
          {visitLoading ? (
               <div className="flex-1 flex items-center justify-center py-8">
                   <span className="w-6 h-6 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></span>
               </div>
          ) : lastVisit ? (
              <div className="flex-1 flex flex-col">
                <div className="flex items-center space-x-3 mb-6 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="h-10 w-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-400 overflow-hidden">
                    {lastVisit.doctor.photoURL ? (
                        <img src={lastVisit.doctor.photoURL} alt="Doctor" className="w-full h-full object-cover" />
                    ) : (
                        <span className="material-symbols-outlined">person</span>
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-slate-900">Dr. {lastVisit.doctor.displayName?.replace('Dr. ', '') || 'Unknown'}</p>
                    <p className="text-xs text-slate-500">{lastVisit.doctor.professionalInfo?.specialty || 'General Practitioner'}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm border-b border-slate-50 pb-2">
                    <span className="text-slate-500">Date</span>
                    <span className="font-medium text-slate-700">
                        {lastVisit.record.date?.toDate ? format(lastVisit.record.date.toDate(), 'MMM d, yyyy') : 'Unknown'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm border-b border-slate-50 pb-2">
                    <span className="text-slate-500">Reason</span>
                    <span className="font-medium text-slate-700 truncate max-w-[150px]">{lastVisit.record.title}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Type</span>
                    <span className="font-bold text-primary bg-blue-50 px-2 py-0.5 rounded text-xs capitalize">{lastVisit.record.type.replace('_', ' ')}</span>
                  </div>
                </div>
                
                {lastVisit.record.fileUrl && (
                    <a href={lastVisit.record.fileUrl} target="_blank" rel="noreferrer" className="w-full py-2.5 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined text-[18px]">download</span>
                        View Document
                    </a>
                )}
              </div>
          ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400 py-8">
                   <span className="material-symbols-outlined text-4xl mb-2">event_busy</span>
                   <p className="text-sm font-medium">No recent visits</p>
              </div>
          )}
        </div>
      </div>

      {/* Vitals Grid */}
      <h3 className="text-lg font-bold text-slate-900 mb-4 px-1">Latest Vitals</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        
        {/* Heart Rate */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 transition-transform hover:-translate-y-1 duration-300">
          <div className="flex items-center space-x-2 mb-3">
            <div className="p-2 bg-red-50 rounded-lg text-red-500">
              <span className="material-symbols-outlined text-[20px]">favorite</span>
            </div>
            <span className="font-bold text-slate-500 text-xs uppercase tracking-wide">Heart Rate</span>
          </div>
          <div className="flex items-end space-x-1 mb-3">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">{getVal(twin?.metrics?.heartRate) || '--'}</span>
            <span className="text-sm text-slate-400 font-medium mb-1">bpm</span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-slate-200 w-full rounded-full"></div>
          </div>
          <p className="text-xs text-slate-400 mt-2 font-medium">
             {getVal(twin?.metrics?.heartRate) ? 'Recorded' : 'No data'}
          </p>
        </div>

        {/* Blood Pressure */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 transition-transform hover:-translate-y-1 duration-300">
          <div className="flex items-center space-x-2 mb-3">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-500">
              <span className="material-symbols-outlined text-[20px]">water_drop</span>
            </div>
             <span className="font-bold text-slate-500 text-xs uppercase tracking-wide">Blood Pressure</span>
          </div>
          <div className="flex items-end space-x-1 mb-3">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">
                {getVal(twin?.metrics?.systolic) && getVal(twin?.metrics?.diastolic) ? `${getVal(twin?.metrics?.systolic)}/${getVal(twin?.metrics?.diastolic)}` : '--/--'}
            </span>
            <span className="text-sm text-slate-400 font-medium mb-1">mmHg</span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-slate-200 w-full rounded-full"></div>
          </div>
           <p className="text-xs text-slate-400 mt-2 font-medium">
             {getVal(twin?.metrics?.systolic) ? 'Recorded' : 'No data'}
           </p>
        </div>

        {/* Temperature (Replaced SpO2) */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 transition-transform hover:-translate-y-1 duration-300">
          <div className="flex items-center space-x-2 mb-3">
            <div className="p-2 bg-orange-50 rounded-lg text-orange-500">
              <span className="material-symbols-outlined text-[20px]">thermometer</span>
            </div>
             <span className="font-bold text-slate-500 text-xs uppercase tracking-wide">Temperature</span>
          </div>
          <div className="flex items-end space-x-1 mb-3">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">{getVal(twin?.metrics?.temperature) || '--'}</span>
            <span className="text-sm text-slate-400 font-medium mb-1">°C</span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-slate-200 w-full rounded-full"></div>
          </div>
           <p className="text-xs text-slate-400 mt-2 font-medium">
             {getVal(twin?.metrics?.temperature) ? 'Recorded' : 'No data'}
           </p>
        </div>

        {/* Weight */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 transition-transform hover:-translate-y-1 duration-300">
          <div className="flex items-center space-x-2 mb-3">
            <div className="p-2 bg-orange-50 rounded-lg text-orange-500">
              <span className="material-symbols-outlined text-[20px]">monitor_weight</span>
            </div>
             <span className="font-bold text-slate-500 text-xs uppercase tracking-wide">Weight</span>
          </div>
          <div className="flex items-end space-x-1 mb-3">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">{getVal(twin?.attributes?.weight) || '--'}</span>
            <span className="text-sm text-slate-400 font-medium mb-1">kg</span>
          </div>
          <div className="mt-3 flex items-center space-x-1 text-xs text-slate-400 bg-slate-50 w-max px-2 py-1 rounded-lg font-bold">
            {getVal(twin?.attributes?.weight) ? (
                 <>
                    <span className="material-symbols-outlined text-[14px] text-green-500">check_circle</span>
                    <span className="text-slate-600">Recorded</span>
                 </>
            ) : (
                <>
                    <span className="material-symbols-outlined text-[14px]">remove</span>
                    <span>No data</span>
                </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
