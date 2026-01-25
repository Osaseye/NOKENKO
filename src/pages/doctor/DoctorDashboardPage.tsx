import { useNavigate } from 'react-router-dom';

export const DoctorDashboardPage = () => {
    const navigate = useNavigate();

    return (
        <div className="flex-1 flex flex-col min-h-full relative">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200">
                <div className="max-w-7xl mx-auto w-full px-6 py-5">
                    <div className="flex flex-col gap-6">
                        {/* Top Row: Greeting & Primary Action */}
                        <div className="flex flex-wrap justify-between items-center gap-4">
                            <div>
                                <h2 className="text-2xl font-black tracking-tight text-slate-900">Welcome back, Dr. Okafor</h2>
                                <p className="text-slate-500 text-sm">Here's an overview of your practice today.</p>
                            </div>
                            <div className="flex gap-3">
                                <button className="flex items-center gap-2 cursor-pointer rounded-xl h-10 px-4 bg-primary hover:bg-blue-800 text-white text-sm font-bold shadow-lg shadow-blue-500/20 transition-all">
                                    <span className="material-symbols-outlined text-[20px]">add</span>
                                    <span>Quick Add Record</span>
                                </button>
                            </div>
                        </div>
                        {/* Search Row */}
                        <div className="w-full">
                            <label className="relative block w-full max-w-2xl">
                                <span className="sr-only">Search patients</span>
                                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
                                    <span className="material-symbols-outlined">search</span>
                                </div>
                                <input 
                                    className="block w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-10 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-primary/20 focus:border-primary sm:text-sm shadow-sm transition-shadow focus:outline-none" 
                                    placeholder="Search by Patient Name, NIN, or Health ID..." 
                                    type="text"
                                />
                                <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                                    <span className="material-symbols-outlined text-slate-400">search</span>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>
            </header>

            {/* Content */}
            <div className="p-6">
                <div className="max-w-7xl mx-auto w-full flex flex-col gap-6 pb-12">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* Stat Card 1 */}
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-1 hover:border-primary/50 transition-colors cursor-pointer group">
                            <div className="flex justify-between items-start">
                                <div className="p-2 bg-blue-50 rounded-lg text-primary">
                                    <span className="material-symbols-outlined">groups</span>
                                </div>
                                <span className="text-xs font-semibold text-teal-600 bg-teal-50 px-2 py-1 rounded-full">+5%</span>
                            </div>
                            <div className="mt-3">
                                <p className="text-slate-500 text-sm font-medium">Total Patients</p>
                                <p className="text-2xl font-bold text-slate-900">1,240</p>
                            </div>
                        </div>
                        {/* Stat Card 2 */}
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-1 hover:border-primary/50 transition-colors cursor-pointer group">
                            <div className="flex justify-between items-start">
                                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                                    <span className="material-symbols-outlined">calendar_today</span>
                                </div>
                                <span className="text-xs font-semibold text-teal-600 bg-teal-50 px-2 py-1 rounded-full">+2 new</span>
                            </div>
                            <div className="mt-3">
                                <p className="text-slate-500 text-sm font-medium">Today's Appointments</p>
                                <p className="text-2xl font-bold text-slate-900">12</p>
                            </div>
                        </div>
                        {/* Stat Card 3 */}
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-1 hover:border-red-500/50 transition-colors cursor-pointer group">
                            <div className="flex justify-between items-start">
                                <div className="p-2 bg-red-50 rounded-lg text-red-600">
                                    <span className="material-symbols-outlined">warning</span>
                                </div>
                                <span className="text-xs font-semibold text-red-600 bg-red-50 px-2 py-1 rounded-full">Action Req.</span>
                            </div>
                            <div className="mt-3">
                                <p className="text-slate-500 text-sm font-medium">Critical Alerts</p>
                                <p className="text-2xl font-bold text-slate-900">3</p>
                            </div>
                        </div>
                        {/* Stat Card 4 */}
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-1 hover:border-teal-500/50 transition-colors cursor-pointer group">
                            <div className="flex justify-between items-start">
                                <div className="p-2 bg-teal-50 rounded-lg text-teal-600">
                                    <span className="material-symbols-outlined">lab_profile</span>
                                </div>
                                <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded-full">Pending</span>
                            </div>
                            <div className="mt-3">
                                <p className="text-slate-500 text-sm font-medium">Lab Results</p>
                                <p className="text-2xl font-bold text-slate-900">8</p>
                            </div>
                        </div>
                    </div>

                    {/* Main Grid: Recent Patients & Schedule */}
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                        {/* Recent Patients Table */}
                        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col">
                            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                                <h3 className="text-lg font-bold text-slate-900">Recent Patients</h3>
                                <button className="text-sm text-primary font-medium hover:text-blue-700 hover:underline">View All</button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-slate-50 text-slate-500 font-medium">
                                        <tr>
                                            <th className="px-6 py-3">Patient Name</th>
                                            <th className="px-6 py-3">Health ID / NIN</th>
                                            <th className="px-6 py-3">Status</th>
                                            <th className="px-6 py-3">Last Vitals</th>
                                            <th className="px-6 py-3 text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {/* Row 1 */}
                                        <tr className="hover:bg-slate-50 transition-colors group cursor-pointer" onClick={() => navigate('/doctor/patients/1')}>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center font-bold text-xs ring-2 ring-white shadow-sm">GO</div>
                                                    <div>
                                                        <p className="font-semibold text-slate-900">Grace Okonkwo</p>
                                                        <p className="text-xs text-slate-500">F, 34y</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-mono text-slate-600">ID-99283-NG</td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                                    Stable
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-slate-600">
                                                BP: 120/80 <span className="text-slate-400 mx-1">|</span> HR: 72
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-slate-400 hover:text-primary transition-colors">
                                                    <span className="material-symbols-outlined">arrow_forward_ios</span>
                                                </button>
                                            </td>
                                        </tr>
                                        {/* Row 2 */}
                                        <tr className="hover:bg-slate-50 transition-colors group cursor-pointer">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs ring-2 ring-white shadow-sm">EO</div>
                                                    <div>
                                                        <p className="font-semibold text-slate-900">Emeka Obi</p>
                                                        <p className="text-xs text-slate-500">M, 52y</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-mono text-slate-600">ID-77421-LG</td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                                                    Critical
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-slate-600">
                                                BP: 160/95 <span className="text-slate-400 mx-1">|</span> HR: 110
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-slate-400 hover:text-primary transition-colors">
                                                    <span className="material-symbols-outlined">arrow_forward_ios</span>
                                                </button>
                                            </td>
                                        </tr>
                                        {/* Row 3 */}
                                        <tr className="hover:bg-slate-50 transition-colors group cursor-pointer">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-xs ring-2 ring-white shadow-sm">ZY</div>
                                                    <div>
                                                        <p className="font-semibold text-slate-900">Zainab Yusuf</p>
                                                        <p className="text-xs text-slate-500">F, 28y</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-mono text-slate-600">ID-33211-KD</td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                                                    Recovering
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-slate-600">
                                                Temp: 37.2°C <span className="text-slate-400 mx-1">|</span> SpO2: 98%
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-slate-400 hover:text-primary transition-colors">
                                                    <span className="material-symbols-outlined">arrow_forward_ios</span>
                                                </button>
                                            </td>
                                        </tr>
                                        {/* Row 4 */}
                                        <tr className="hover:bg-slate-50 transition-colors group cursor-pointer">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center font-bold text-xs ring-2 ring-white shadow-sm">DA</div>
                                                    <div>
                                                        <p className="font-semibold text-slate-900">David Adeleke</p>
                                                        <p className="text-xs text-slate-500">M, 41y</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-mono text-slate-600">ID-10292-LA</td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                                    Stable
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-slate-600">
                                                BP: 118/75 <span className="text-slate-400 mx-1">|</span> HR: 68
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-slate-400 hover:text-primary transition-colors">
                                                    <span className="material-symbols-outlined">arrow_forward_ios</span>
                                                </button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Side Widget: Schedule / Updates */}
                        <div className="flex flex-col gap-6">
                            {/* Today's Schedule */}
                            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col flex-1">
                                <div className="px-5 py-4 border-b border-slate-200 flex justify-between items-center">
                                    <h3 className="text-lg font-bold text-slate-900">Today's Schedule</h3>
                                    <button className="text-slate-400 hover:text-primary">
                                        <span className="material-symbols-outlined">more_horiz</span>
                                    </button>
                                </div>
                                <div className="p-2 flex flex-col gap-1 overflow-y-auto max-h-[400px]">
                                    {/* Schedule Item 1 (Active/Next) */}
                                    <div className="p-3 rounded-lg bg-blue-50 border border-blue-100 flex gap-4 items-center">
                                        <div className="flex flex-col items-center justify-center min-w-[50px] border-r border-blue-200 pr-3 text-blue-700">
                                            <span className="text-xs font-bold uppercase">Now</span>
                                            <span className="text-lg font-black">10:30</span>
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-bold text-slate-900 text-sm">Chinedu Eze</p>
                                            <p className="text-xs text-slate-500">General Checkup</p>
                                        </div>
                                        <button className="bg-primary text-white p-2 rounded-lg shadow-sm hover:bg-blue-800 transition-colors">
                                            <span className="material-symbols-outlined text-sm">videocam</span>
                                        </button>
                                    </div>
                                    {/* Schedule Item 2 */}
                                    <div className="p-3 rounded-lg hover:bg-slate-50 flex gap-4 items-center group cursor-pointer transition-colors">
                                        <div className="flex flex-col items-center justify-center min-w-[50px] pr-3 text-slate-500">
                                            <span className="text-sm font-medium">11:15</span>
                                            <span className="text-xs">AM</span>
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-semibold text-slate-900 text-sm">Aisha Bello</p>
                                            <p className="text-xs text-slate-500">Lab Results Review</p>
                                        </div>
                                        <span className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400">
                                            <span className="material-symbols-outlined text-sm">chevron_right</span>
                                        </span>
                                    </div>
                                    {/* Schedule Item 3 */}
                                    <div className="p-3 rounded-lg hover:bg-slate-50 flex gap-4 items-center group cursor-pointer transition-colors">
                                        <div className="flex flex-col items-center justify-center min-w-[50px] pr-3 text-slate-500">
                                            <span className="text-sm font-medium">12:00</span>
                                            <span className="text-xs">PM</span>
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-semibold text-slate-900 text-sm">Tunde Bakare</p>
                                            <p className="text-xs text-slate-500">Follow Up</p>
                                        </div>
                                        <span className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400">
                                            <span className="material-symbols-outlined text-sm">chevron_right</span>
                                        </span>
                                    </div>
                                </div>
                                <div className="p-3 border-t border-slate-200 text-center">
                                    <button className="text-xs font-bold text-primary hover:underline">View Full Calendar</button>
                                </div>
                            </div>

                            {/* Live Updates Feed */}
                            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col p-5">
                                <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                                    </span>
                                    Live Updates
                                </h3>
                                <div className="relative pl-4 border-l border-slate-200 space-y-6">
                                    <div className="relative">
                                        <div className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-slate-200 border-2 border-white"></div>
                                        <p className="text-xs text-slate-400 mb-0.5">10 mins ago</p>
                                        <p className="text-sm text-slate-800"><span className="font-semibold">Lab</span> uploaded MRI results for <span className="text-primary font-medium cursor-pointer hover:underline">Emeka Obi</span>.</p>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-slate-200 border-2 border-white"></div>
                                        <p className="text-xs text-slate-400 mb-0.5">32 mins ago</p>
                                        <p className="text-sm text-slate-800">Prescription refill approved for <span className="text-primary font-medium cursor-pointer hover:underline">Grace Okonkwo</span>.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
