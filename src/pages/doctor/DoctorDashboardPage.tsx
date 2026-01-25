import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/common/Skeleton';

export const DoctorDashboardPage = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate loading time
        const timer = setTimeout(() => setIsLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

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
                                <h2 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900">Welcome back, Dr. Okafor</h2>
                                <p className="text-slate-500 text-sm mt-1">Here's an overview of your practice today.</p>
                            </>
                        )}
                    </div>
                    <div>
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
                        <p className="text-3xl font-black text-slate-900 tracking-tight">1,240</p>
                    </div>
                </div>
                {/* Stat Card 2 */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-1 hover:border-primary/50 transition-all hover:shadow-md cursor-pointer group">
                    <div className="flex justify-between items-start">
                        <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined">calendar_today</span>
                        </div>
                        <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-1 rounded-full uppercase tracking-wide">3 Pending</span>
                    </div>
                    <div className="mt-4">
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Today's Visits</p>
                        <p className="text-3xl font-black text-slate-900 tracking-tight">12</p>
                    </div>
                </div>
                {/* Stat Card 3 */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-1 hover:border-red-500/50 transition-all hover:shadow-md cursor-pointer group">
                    <div className="flex justify-between items-start">
                        <div className="p-2.5 bg-red-50 rounded-xl text-red-600 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined">warning</span>
                        </div>
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                        </span>
                    </div>
                    <div className="mt-4">
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Critical Alerts</p>
                        <p className="text-3xl font-black text-slate-900 tracking-tight">3</p>
                    </div>
                </div>
                {/* Stat Card 4 */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-1 hover:border-teal-500/50 transition-all hover:shadow-md cursor-pointer group">
                    <div className="flex justify-between items-start">
                        <div className="p-2.5 bg-teal-50 rounded-xl text-teal-600 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined">lab_profile</span>
                        </div>
                        <span className="text-[10px] font-bold text-slate-500 bg-slate-100 border border-slate-200 px-2 py-1 rounded-full uppercase tracking-wide">8 New</span>
                    </div>
                    <div className="mt-4">
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Lab Results</p>
                        <p className="text-3xl font-black text-slate-900 tracking-tight">24</p>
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
                                {/* Row 1 */}
                                <tr className="hover:bg-slate-50/80 transition-colors group cursor-pointer" onClick={() => navigate('/doctor/patients/1')}>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center font-black text-xs ring-4 ring-white shadow-sm">GO</div>
                                            <div>
                                                <p className="font-bold text-slate-900 text-sm">Grace Okonkwo</p>
                                                <p className="text-xs text-slate-500 font-medium">Female, 34</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-mono text-xs font-medium text-slate-500 hidden sm:table-cell">ID-99283-NG</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide bg-green-50 text-green-700 border border-green-100">
                                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                            Stable
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600 text-xs hidden sm:table-cell">
                                        BP: <span className="font-bold text-slate-900">120/80</span> 
                                        <span className="text-slate-300 mx-1.5">|</span> 
                                        HR: <span className="font-bold text-slate-900">72</span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-500 text-xs hidden lg:table-cell">
                                        Oct 24, 09:30 AM
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-slate-400 hover:text-primary transition-colors bg-white hover:bg-blue-50 p-2 rounded-full border border-transparent hover:border-blue-100">
                                            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                                        </button>
                                    </td>
                                </tr>
                                {/* Row 2 Example */}
                                <tr className="hover:bg-slate-50/80 transition-colors group cursor-pointer" onClick={() => navigate('/doctor/patients/2')}>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-black text-xs ring-4 ring-white shadow-sm">SA</div>
                                            <div>
                                                <p className="font-bold text-slate-900 text-sm">Segun Adebayo</p>
                                                <p className="text-xs text-slate-500 font-medium">Male, 28</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-mono text-xs font-medium text-slate-500 hidden sm:table-cell">ID-10023-NG</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide bg-red-50 text-red-700 border border-red-100">
                                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                                            Critical
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600 text-xs hidden sm:table-cell">
                                        Sugar: <span className="font-bold text-red-600">240 mg/dL</span> 
                                    </td>
                                    <td className="px-6 py-4 text-slate-500 text-xs hidden lg:table-cell">
                                        Oct 23, 02:15 PM
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-slate-400 hover:text-primary transition-colors bg-white hover:bg-blue-50 p-2 rounded-full border border-transparent hover:border-blue-100">
                                            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                                        </button>
                                    </td>
                                </tr>
                                 {/* Row 3 - Added for fullness */}
                                 <tr className="hover:bg-slate-50/80 transition-colors group cursor-pointer" onClick={() => navigate('/doctor/patients/3')}>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-black text-xs ring-4 ring-white shadow-sm">KW</div>
                                            <div>
                                                <p className="font-bold text-slate-900 text-sm">Kemi Williams</p>
                                                <p className="text-xs text-slate-500 font-medium">Female, 41</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-mono text-xs font-medium text-slate-500 hidden sm:table-cell">ID-77281-NG</td>
                                    <td className="px-6 py-4">
                                         <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide bg-amber-50 text-amber-700 border border-amber-100">
                                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                                            Observation
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600 text-xs hidden sm:table-cell">
                                        Temp: <span className="font-bold text-slate-900">38.2°C</span> 
                                    </td>
                                    <td className="px-6 py-4 text-slate-500 text-xs hidden lg:table-cell">
                                        Oct 23, 11:00 AM
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-slate-400 hover:text-primary transition-colors bg-white hover:bg-blue-50 p-2 rounded-full border border-transparent hover:border-blue-100">
                                            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                                        </button>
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
