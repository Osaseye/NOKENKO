import { useNavigate } from 'react-router-dom';

export const DoctorDashboardPage = () => {
    const navigate = useNavigate();

    return (
        <div className="flex-1 flex flex-col gap-6 relative">
            {/* Header Area */}
            <div className="flex flex-col gap-6 bg-white/50 backdrop-blur-sm p-4 rounded-3xl border border-slate-200/60">
                <div className="flex flex-wrap justify-between items-end gap-4">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900">Welcome back, Dr. Okafor</h2>
                        <p className="text-slate-500 text-sm mt-1">Here's an overview of your practice today.</p>
                    </div>
                    <div>
                         <button className="flex items-center gap-2 cursor-pointer rounded-xl h-12 px-6 bg-primary hover:bg-blue-800 text-white text-sm font-bold shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5 active:translate-y-0">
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
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                            <div className="bg-slate-100 rounded-lg p-1.5 text-slate-400 border border-slate-200 text-xs font-bold uppercase tracking-wider">
                                ⌘ K
                            </div>
                        </div>
                    </label>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
            </div>

            {/* Main Grid: Recent Patients & Schedule */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Recent Patients Table */}
                <div className="xl:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
                    <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                            <span className="material-symbols-outlined text-slate-400">recent_actors</span>
                            Recent Activity
                        </h3>
                        <button className="text-xs font-bold text-primary hover:text-blue-700 bg-primary/5 hover:bg-primary/10 px-3 py-1.5 rounded-lg transition-colors">View All Patients</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                                <tr>
                                    <th className="px-6 py-4">Patient</th>
                                    <th className="px-6 py-4">Health ID</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Last Measurement</th>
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
                                    <td className="px-6 py-4 font-mono text-xs font-medium text-slate-500 bg-slate-50 rounded px-2 w-max">ID-99283-NG</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide bg-green-50 text-green-700 border border-green-100">
                                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                            Stable
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600 text-xs">
                                        BP: <span className="font-bold text-slate-900">120/80</span> 
                                        <span className="text-slate-300 mx-1.5">|</span> 
                                        HR: <span className="font-bold text-slate-900">72</span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-slate-400 hover:text-primary transition-colors bg-white hover:bg-blue-50 p-2 rounded-full border border-transparent hover:border-blue-100">
                                            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                                        </button>
                                    </td>
                                </tr>
                                {/* Row 2 Example */}
                                <tr className="hover:bg-slate-50/80 transition-colors group cursor-pointer">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-black text-xs ring-4 ring-white shadow-sm">SA</div>
                                            <div>
                                                <p className="font-bold text-slate-900 text-sm">Segun Adebayo</p>
                                                <p className="text-xs text-slate-500 font-medium">Male, 28</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-mono text-xs font-medium text-slate-500 bg-slate-50 rounded px-2 w-max">ID-10023-NG</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide bg-red-50 text-red-700 border border-red-100">
                                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                                            Critical
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600 text-xs">
                                        Sugar: <span className="font-bold text-red-600">240 mg/dL</span> 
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

                {/* Simplified Schedule/Feed */}
                <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl shadow-slate-900/20 relative overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-slate-800/50 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                    
                    <h3 className="font-bold text-lg mb-6 relative z-10 flex items-center gap-2">
                        <span className="material-symbols-outlined text-slate-400">schedule</span>
                        Upcoming Schedule
                    </h3>

                    <div className="space-y-4 relative z-10">
                         {/* Item 1 */}
                        <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                            <div className="flex flex-col items-center justify-center bg-blue-600 rounded-xl w-14 h-14 shrink-0 shadow-lg shadow-blue-900/50">
                                <span className="text-xs font-bold opacity-70">OCT</span>
                                <span className="text-xl font-black">25</span>
                            </div>
                            <div>
                                <h4 className="font-bold text-sm">General Checkup</h4>
                                <p className="text-slate-400 text-xs">09:00 AM • Dr. Office</p>
                                <div className="flex items-center gap-2 mt-2">
                                     <div className="w-5 h-5 rounded-full bg-pink-500 text-[8px] flex items-center justify-center font-bold">GO</div>
                                     <span className="text-xs text-slate-300">Grace Okonkwo</span>
                                </div>
                            </div>
                        </div>

                         {/* Item 2 */}
                         <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors opacity-60">
                            <div className="flex flex-col items-center justify-center bg-slate-700 rounded-xl w-14 h-14 shrink-0">
                                <span className="text-xs font-bold opacity-70">OCT</span>
                                <span className="text-xl font-black">25</span>
                            </div>
                            <div>
                                <h4 className="font-bold text-sm">Follow Up</h4>
                                <p className="text-slate-400 text-xs">11:30 AM • Video Call</p>
                                <div className="flex items-center gap-2 mt-2">
                                     <div className="w-5 h-5 rounded-full bg-blue-500 text-[8px] flex items-center justify-center font-bold">SA</div>
                                     <span className="text-xs text-slate-300">Segun Adebayo</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button className="w-full mt-6 py-3 bg-white text-slate-900 rounded-xl font-bold text-sm hover:bg-slate-100 transition-colors">
                        View Full Calendar
                    </button>
                </div>
            </div>
        </div>
    );
};
