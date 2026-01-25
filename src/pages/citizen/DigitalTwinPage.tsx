import { useState } from 'react';
import { DigitalTwin } from '@/components/visualizations/DigitalTwin';
import { useNavigate } from 'react-router-dom';

export const DigitalTwinPage = () => {
    const navigate = useNavigate();
    const [twinView, setTwinView] = useState<'anterior' | 'posterior'>('anterior');
    const [isGenerating, setIsGenerating] = useState(false);
    const [showHistoryModal, setShowHistoryModal] = useState(false);
    
    // Mock data for highlighting
    // Mapping our health alerts to muscles
    const healthData = [
        { name: 'pectoralis-major', value: 2 }, // Cardiovascular (Heart areaish)
        { name: 'quadriceps', value: 1.5 },     // Joints example
    ];

    const handleGenerateTwin = () => {
        setIsGenerating(true);
        // Simulate API call
        setTimeout(() => {
            setIsGenerating(false);
            // Alert removed as requested
        }, 2000);
    };

    const handleExportQR = () => {
        navigate('/twin/share');
    };

    return (
        <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 relative pb-24">
            {/* Simple History Modal */}
            {showHistoryModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[80vh] overflow-y-auto">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="text-xl font-bold font-display text-slate-900">Clinical History</h3>
                            <button onClick={() => setShowHistoryModal(false)} className="text-slate-400 hover:text-slate-600">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            {[1, 2, 3, 4, 5].map((_, i) => (
                                <div key={i} className="flex gap-4 pb-4 border-b border-slate-50 last:border-0">
                                    <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                                        <span className="material-symbols-outlined text-xl">history_edu</span>
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900">Full Checkup Report</p>
                                        <p className="text-sm text-slate-500">Dr. Okafor • Gen. Hospital Lagos</p>
                                        <p className="text-xs text-slate-400 mt-1">Oct {24 - i}, 2023</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-4 bg-slate-50 rounded-b-2xl border-t border-slate-100 flex justify-end">
                            <button onClick={() => setShowHistoryModal(false)} className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50">
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="md:flex md:items-center md:justify-between mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <h2 className="text-2xl font-bold leading-7 text-slate-900 sm:text-3xl sm:truncate font-display">
                            Portable Digital Twin
                        </h2>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
                            Live Snapshot
                        </span>
                    </div>
                    <p className="text-sm text-slate-500">Last synced: October 24, 2023 at 09:42 AM • Version 3.4.1</p>
                </div>
                <div className="mt-4 flex flex-wrap md:mt-0 md:ml-4 gap-3">
                    <button 
                        onClick={handleExportQR}
                        className="inline-flex items-center px-4 py-2 border border-slate-300 rounded-xl shadow-sm text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors flex-1 sm:flex-none justify-center"
                    >
                        <span className="material-symbols-outlined text-lg mr-2">qr_code_2</span>
                        Export QR
                    </button>
                    <button 
                        onClick={() => navigate('/twin/compare')}
                        className="inline-flex items-center px-4 py-2 border border-slate-300 rounded-xl shadow-sm text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors flex-1 sm:flex-none justify-center"
                    >
                         <span className="material-symbols-outlined text-lg mr-2">compare_arrows</span>
                         Compare
                    </button>
                    <button 
                        onClick={handleGenerateTwin}
                        disabled={isGenerating}
                        className="inline-flex items-center px-4 py-2 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-primary hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex-1 sm:flex-none justify-center"
                    >
                        <span className={`material-symbols-outlined text-lg mr-2 ${isGenerating ? 'animate-spin' : ''}`}>
                            {isGenerating ? 'sync' : 'cached'}
                        </span>
                        {isGenerating ? 'Generating...' : 'New Twin'}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Visualizer Column */}
                <div className="xl:col-span-1 min-w-[300px]">
                    <div className="bg-white shadow-sm rounded-2xl p-4 sm:p-6 h-[750px] lg:h-[850px] border border-slate-200 flex flex-col relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                            <span className="material-symbols-outlined text-9xl">accessibility_new</span>
                        </div>
                        
                        <div className="flex justify-between items-center mb-4 relative z-10">
                            <h3 className="text-lg font-semibold flex items-center font-display text-slate-900">
                                <span className="material-symbols-outlined mr-2 text-primary">accessibility</span>
                                Somatic Overview
                            </h3>
                            <button 
                                onClick={() => setTwinView(v => v === 'anterior' ? 'posterior' : 'anterior')}
                                className="text-xs font-bold text-primary bg-blue-50 px-3 py-1 rounded-full hover:bg-blue-100 transition-colors"
                            >
                                Switch to {twinView === 'anterior' ? 'Back' : 'Front'}
                            </button>
                        </div>

                        <div className="flex-grow flex items-center justify-center relative py-4 h-full">
                             {/* The Digital Twin Component */}
                             <div className="flex flex-col items-center h-full w-full">
                                <DigitalTwin 
                                    type={twinView} 
                                    highlightedMuscles={healthData}
                                    height={550} 
                                />
                                <div className="flex gap-6 mt-4 w-full justify-center border-t border-slate-100 pt-4">
                                    <div className="flex flex-col items-center">
                                        <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Height</span>
                                        <span className="text-lg font-bold text-slate-900">178 <span className="text-sm font-medium text-slate-500">cm</span></span>
                                    </div>
                                    <div className="w-px bg-slate-200"></div>
                                    <div className="flex flex-col items-center">
                                        <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Weight</span>
                                        <span className="text-lg font-bold text-slate-900">75 <span className="text-sm font-medium text-slate-500">kg</span></span>
                                    </div>
                                </div>
                             </div>
                             
                             {/* Overlay Badges for demo - simulating specific organ alerts */}
                             <div className="absolute top-1/3 left-0 bg-white border border-slate-200 shadow-lg rounded-xl p-3 text-xs w-36 animate-bounce" style={{ animationDuration: '3s' }}>
                                <div className="font-bold text-rose-500 flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                                    Cardiovascular
                                </div>
                                <div className="text-slate-500 mt-0.5">BP slightly elevated</div>
                             </div>
                             
                             <div className="absolute bottom-1/4 right-0 bg-white border border-slate-200 shadow-lg rounded-xl p-3 text-xs w-36">
                                <div className="font-bold text-amber-500 flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                                    Joint Health
                                </div>
                                <div className="text-slate-500 mt-0.5">Review requested</div>
                             </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-slate-100">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-500">System Status</span>
                                <span className="text-green-600 font-medium flex items-center">
                                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                                    Stable
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Metrics & History Column */}
                <div className="xl:col-span-2 space-y-6">
                    {/* Vitals Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-slate-500">Heart Rate</span>
                                <span className="material-symbols-outlined text-rose-500 bg-rose-50 p-1.5 rounded-lg text-sm">favorite</span>
                            </div>
                            <div className="flex items-baseline">
                                <span className="text-2xl font-bold text-slate-900">72</span>
                                <span className="ml-1 text-xs text-slate-500">bpm</span>
                            </div>
                            <div className="mt-2 text-xs text-green-600 flex items-center font-medium">
                                <span className="material-symbols-outlined text-xs mr-0.5">trending_flat</span>
                                Normal
                            </div>
                        </div>
                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-slate-500">Blood Pressure</span>
                                <span className="material-symbols-outlined text-primary bg-blue-50 p-1.5 rounded-lg text-sm">compress</span>
                            </div>
                            <div className="flex items-baseline">
                                <span className="text-2xl font-bold text-slate-900">128/82</span>
                                <span className="ml-1 text-xs text-slate-500">mmHg</span>
                            </div>
                            <div className="mt-2 text-xs text-amber-500 flex items-center font-medium">
                                <span className="material-symbols-outlined text-xs mr-0.5">arrow_drop_up</span>
                                Pre-hypertensive
                            </div>
                        </div>
                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-slate-500">Blood Glucose</span>
                                <span className="material-symbols-outlined text-purple-500 bg-purple-50 p-1.5 rounded-lg text-sm">water_drop</span>
                            </div>
                            <div className="flex items-baseline">
                                <span className="text-2xl font-bold text-slate-900">5.4</span>
                                <span className="ml-1 text-xs text-slate-500">mmol/L</span>
                            </div>
                            <div className="mt-2 text-xs text-green-600 flex items-center font-medium">
                                <span className="material-symbols-outlined text-xs mr-0.5">check</span>
                                Optimal
                            </div>
                        </div>
                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-slate-500">Oxygen Sat</span>
                                <span className="material-symbols-outlined text-teal-500 bg-teal-50 p-1.5 rounded-lg text-sm">air</span>
                            </div>
                            <div className="flex items-baseline">
                                <span className="text-2xl font-bold text-slate-900">98</span>
                                <span className="ml-1 text-xs text-slate-500">%</span>
                            </div>
                            <div className="mt-2 text-xs text-green-600 flex items-center font-medium">
                                <span className="material-symbols-outlined text-xs mr-0.5">trending_flat</span>
                                Excellent
                            </div>
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className="bg-white shadow-sm rounded-2xl border border-slate-200 overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="text-lg font-semibold text-slate-900 font-display">Clinical Timeline</h3>
                            <button 
                                onClick={() => setShowHistoryModal(true)}
                                className="text-sm text-primary hover:text-blue-700 font-medium transition-colors"
                            >
                                View Full History
                            </button>
                        </div>
                        <ul className="divide-y divide-slate-100">
                            {[
                                { title: 'Annual Malaria Prophylaxis', provider: 'Lagos University Teaching Hospital • Dr. A. Okafor', date: 'Oct 20, 2023', icon: 'vaccines', color: 'blue', status: 'Completed', statusColor: 'green' },
                                { title: 'Full Lipid Profile', provider: 'MediCheck Labs, Abuja • Tech. S. Ibrahim', date: 'Sep 15, 2023', icon: 'science', color: 'orange', status: 'Archived', statusColor: 'slate' },
                                { title: 'Ophthalmology Checkup', provider: 'Vision Care Clinic • Dr. Y. Adebayo', date: 'Aug 02, 2023', icon: 'visibility', color: 'purple', status: 'Normal', statusColor: 'green' }
                            ].map((item, idx) => (
                                <li key={idx} className="px-6 py-4 hover:bg-slate-50 transition-colors cursor-pointer">
                                    <div className="flex justify-between items-center">
                                        <div className="flex gap-4 items-center">
                                            <div className={`flex-shrink-0 h-10 w-10 rounded-full bg-${item.color}-100 flex items-center justify-center text-${item.color}-600`}>
                                                <span className="material-symbols-outlined">{item.icon}</span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-900">{item.title}</p>
                                                <p className="text-sm text-slate-500">{item.provider}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm text-slate-900 font-medium mb-1">{item.date}</p>
                                            <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-${item.statusColor}-100 text-${item.statusColor}-700`}>
                                                {item.status}
                                            </span>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* AI Model Card */}
                    <div className="bg-gradient-to-r from-blue-900 to-primary rounded-2xl shadow-lg p-8 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
                        <div className="flex items-center justify-between relative z-10 flex-wrap gap-4">
                            <div>
                                <h3 className="text-xl font-bold mb-2 font-display">AI Prediction Model</h3>
                                <p className="text-blue-100 text-sm mb-6 max-w-lg">Your digital twin is running on the latest predictive algorithm trained on West African health data.</p>
                                <div className="flex gap-3">
                                    <div className="flex items-center text-xs bg-white/20 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/10">
                                        <span className="w-2 h-2 bg-green-400 rounded-full mr-2 shadow-[0_0_8px_rgba(74,222,128,0.5)]"></span>
                                        Model v4.2 Active
                                    </div>
                                    <div className="flex items-center text-xs bg-white/20 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/10">
                                        <span className="material-symbols-outlined text-sm mr-1.5">lock</span>
                                        End-to-End Encrypted
                                    </div>
                                </div>
                            </div>
                            <div className="w-full sm:w-auto">
                                <button 
                                    onClick={() => navigate('/twin/history')}
                                    className="w-full sm:w-auto bg-white text-blue-900 hover:bg-blue-50 px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                                >
                                    <span className="material-symbols-outlined text-lg">history</span>
                                    Previous Versions
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
