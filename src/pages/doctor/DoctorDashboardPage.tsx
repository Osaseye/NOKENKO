import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/common/Skeleton';
import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { db } from '@/services/firebase';
import toast from 'react-hot-toast';

export const DoctorDashboardPage = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate loading time
        const timer = setTimeout(() => setIsLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const handleScanQR = async () => {
        const sessionId = window.prompt("Simulate Camera Scan: Enter the Patient's QR Session ID (e.g., scan_...):");
        if (!sessionId) return;

        const toastId = toast.loading("Verifying code...");
        try {
            const sessionRef = doc(db, 'qr_sessions', sessionId);
            const sessionSnap = await getDoc(sessionRef);

            if (!sessionSnap.exists()) {
                toast.error("Invalid QR Code: Session not found.", { id: toastId });
                return;
            }

            const data = sessionSnap.data();
            if (data.status === 'scanned') {
                toast.error("This QR code has already been scanned.", { id: toastId });
                return;
            }

            // Update to scanned
            await updateDoc(sessionRef, {
                status: 'scanned',
                doctorScannedAt: new Date(), // We could add doctorId here if we had auth context easily accessible, but rules allow any auth user
            });
            
            toast.success(`Successfully connected to patient! Access granted.`, { id: toastId });

            // In a real app, you'd navigate to the patient's record using data.patientId
            // navigate(/doctor/patients/${data.patientId});

        } catch (error) {
            console.error("Scan error:", error);
            toast.error("Failed to process QR code.", { id: toastId });
        }
    };

    return (
        <div className="flex-1 flex flex-col gap-6 relative">
            {/* Header Area */}
            <div className="flex flex-col gap-6 bg-white/50 backdrop-blur-sm p-4 rounded-3xl border border-slate-200/60 transition-all hover:bg-white/80">
                <div className="flex flex-wrap justify-between items-end gap-4">
                    <div>
                        {isLoading ? (
                            <div className="space-y-2">
                                <Skeleton width={250} height={32} />
                                <Skeleton width={200} height={20} />
                            </div>
                        ) : (
                            <>
                                <h2 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900">Welcome back, Doctor</h2>
                                <p className="text-slate-500 text-sm mt-1">Here's an overview of your practice today.</p>
                            </>
                        )}
                    </div>
                    <div className="flex gap-2">
                        <button 
                            className="flex items-center gap-2 cursor-pointer rounded-xl h-12 px-6 bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-700 text-sm font-bold shadow-sm transition-all hover:-translate-y-0.5 active:translate-y-0"
                            onClick={handleScanQR}
                        >
                            <span className="material-symbols-outlined text-[20px]">qr_code_scanner</span>
                            <span>Scan Patient Code</span>
                        </button>
                        <button className="flex items-center gap-2 cursor-pointer rounded-xl h-12 px-6 bg-primary hover:bg-blue-800 text-white text-sm font-bold shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5 active:translate-y-0" onClick={() => navigate('/doctor/patients/1/new-record')}>
                            <span className="material-symbols-outlined text-[20px]">add</span>
                            <span>Quick Add Record</span>
                        </button>
                    </div>
                </div>

                {/* Mobile-First Search */}
                <div className="w-full">
                    <label className="relative block w-full">
                        <span className="sr-only">Search patients</span>
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
                            <span className="material-symbols-outlined">search</span>
                        </div>
                        <input 
                            className="block w-full rounded-2xl border-0 bg-white py-4 pl-12 pr-4 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-primary shadow-sm transition-all text-base" 
                            placeholder="Search by Patient Name, NIN, or Health ID..." 
                            type="text"
                        />
                    </label>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {isLoading ? Array(4).fill(0).map((_, i) => (
                    <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
                        <div className="flex justify-between">
                             <Skeleton variant="rectangular" width={40} height={40} className="rounded-xl" />
                             <Skeleton width={60} height={20} className="rounded-full" />
                        </div>
                        <div>
                             <Skeleton width={100} height={16} className="mb-2" />
                             <Skeleton width={80} height={32} />
                        </div>
                    </div>
                )) : (
                <>
                {/* Stat Card 1 */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-1 hover:border-primary/50 transition-all hover:shadow-md cursor-pointer group">
                    <div className="flex justify-between items-start">
                        <div className="p-2.5 bg-blue-50 rounded-xl text-primary group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined">groups</span>
                        </div>
                        <span className="text-[10px] font-bold text-teal-700 bg-teal-50 border border-teal-100 px-2 py-1 rounded-full uppercase tracking-wide">+5% week</span>
                    </div>
                    <div className="mt-4">
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Patients</p>
                        <p className="text-3xl font-black text-slate-900 tracking-tight">--</p>
                    </div>
                </div>
                {/* Stat Card 2 */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-1 hover:border-primary/50 transition-all hover:shadow-md cursor-pointer group">
                    <div className="flex justify-between items-start">
                        <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined">calendar_today</span>
                        </div>
                        <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-1 rounded-full uppercase tracking-wide">0 Pending</span>
                    </div>
                    <div className="mt-4">
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Today's Visits</p>
                        <p className="text-3xl font-black text-slate-900 tracking-tight">0</p>
                    </div>
                </div>
                {/* Stat Card 3 */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-1 hover:border-red-500/50 transition-all hover:shadow-md cursor-pointer group">
                    <div className="flex justify-between items-start">
                        <div className="p-2.5 bg-red-50 rounded-xl text-red-600 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined">warning</span>
                        </div>
                        <span className="relative flex h-2.5 w-2.5">
                          {/* <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span> */}
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-slate-300"></span>
                        </span>
                    </div>
                    <div className="mt-4">
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Critical Alerts</p>
                        <p className="text-3xl font-black text-slate-900 tracking-tight">0</p>
                    </div>
                </div>
                {/* Stat Card 4 */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-1 hover:border-teal-500/50 transition-all hover:shadow-md cursor-pointer group">
                    <div className="flex justify-between items-start">
                        <div className="p-2.5 bg-teal-50 rounded-xl text-teal-600 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined">lab_profile</span>
                        </div>
                        <span className="text-[10px] font-bold text-slate-500 bg-slate-100 border border-slate-200 px-2 py-1 rounded-full uppercase tracking-wide">0 New</span>
                    </div>
                    <div className="mt-4">
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Lab Results</p>
                        <p className="text-3xl font-black text-slate-900 tracking-tight">0</p>
                    </div>
                </div>
                </>
                )}
            </div>

            {/* Main Grid: Recent Patients & Schedule */}
            <div className="grid grid-cols-1 gap-6">
                {/* Recent Patients Table */}
                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
                    <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                            <span className="material-symbols-outlined text-slate-400">recent_actors</span>
                            Recent Activity
                        </h3>
                        <div className="flex gap-2">
                             <button className="text-xs font-bold text-slate-500 hover:text-primary bg-white border border-slate-200 hover:border-primary px-3 py-1.5 rounded-lg transition-colors">Filter</button>
                             <button className="text-xs font-bold text-primary hover:text-blue-700 bg-primary/5 hover:bg-primary/10 px-3 py-1.5 rounded-lg transition-colors">View All Patients</button>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                                <tr>
                                    <th className="px-6 py-4">Patient</th>
                                    <th className="px-6 py-4 hidden sm:table-cell">Health ID</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 hidden sm:table-cell">Last Measurement</th>
                                    <th className="px-6 py-4 hidden lg:table-cell">Last Visit</th>
                                    <th className="px-6 py-4 text-right"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                <tr className="bg-slate-50/50">
                                    <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                                        <div className="flex flex-col items-center gap-2">
                                            <span className="material-symbols-outlined text-3xl">inbox</span>
                                            <p className="text-sm font-medium">No recent activity</p>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};
