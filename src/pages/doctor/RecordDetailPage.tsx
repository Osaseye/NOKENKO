import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

export const RecordDetailPage = () => {
    const { id, recordId } = useParams();
    const navigate = useNavigate();

    return (
        <div className="flex-1 bg-[#f6f7f8] min-h-screen font-display text-[#0e171b]">
            <main className="max-w-[800px] mx-auto py-8 px-4 md:px-8">
                {/* Breadcrumbs */}
                <nav className="flex flex-wrap gap-2 mb-6">
                    <Link to="/doctor/patients" className="text-[#4e7f97] text-sm font-medium hover:text-primary transition-colors">Patients</Link>
                    <span className="text-[#4e7f97] text-sm">/</span>
                    <Link to={`/doctor/patients/${id}`} className="text-[#4e7f97] text-sm font-medium hover:text-primary transition-colors">P-{id || '8823'}</Link>
                    <span className="text-[#4e7f97] text-sm">/</span>
                    <span className="text-[#0e171b] text-sm font-medium">Record #{recordId || '233'}</span>
                </nav>

                <div className="bg-white rounded-xl shadow-sm border border-[#e7eff3] overflow-hidden">
                    {/* Header */}
                    <div className="p-8 border-b border-[#e7eff3]">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex flex-col gap-1">
                                <h1 className="text-2xl font-bold text-[#0e171b]">Routine Checkup & Vitals</h1>
                                <p className="text-sm text-[#4e7f97]">Performed on Jan 12, 2023 at 09:30 AM</p>
                            </div>
                            <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                                Verified
                            </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                            <span className="material-symbols-outlined text-lg">person</span>
                            <span>Recorded by Dr. Smith (General Practitioner)</span>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-8 space-y-8">
                        
                        {/* Summary Section */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-bold text-[#4e7f97] uppercase tracking-widest">Clinical Summary</h3>
                            <p className="text-[#0e171b] leading-relaxed">
                                Patient reported feeling generally well. No specific complaints. Routine checkup scheduled as part of quarterly monitoring for pre-hypertension. 
                                Lung sounds clear bilaterally. Heart rate regular. Abdomen soft, non-tender.
                            </p>
                        </div>

                        {/* Vitals Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                                <span className="text-xs font-bold text-slate-400 uppercase">Blood Pressure</span>
                                <div className="flex items-end gap-2 mt-1">
                                    <span className="text-xl font-bold text-[#0e171b]">128/82</span>
                                    <span className="text-xs text-slate-500 mb-1">mmHg</span>
                                </div>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                                <span className="text-xs font-bold text-slate-400 uppercase">Heart Rate</span>
                                <div className="flex items-end gap-2 mt-1">
                                    <span className="text-xl font-bold text-[#0e171b]">72</span>
                                    <span className="text-xs text-slate-500 mb-1">bpm</span>
                                </div>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                                <span className="text-xs font-bold text-slate-400 uppercase">Temperature</span>
                                <div className="flex items-end gap-2 mt-1">
                                    <span className="text-xl font-bold text-[#0e171b]">36.6</span>
                                    <span className="text-xs text-slate-500 mb-1">°C</span>
                                </div>
                            </div>
                        </div>

                        {/* Prescriptions */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-bold text-[#4e7f97] uppercase tracking-widest">Action Plan</h3>
                            <ul className="list-disc list-inside text-[#0e171b] space-y-2">
                                <li>Continue with current diet plan (low sodium).</li>
                                <li>Recommended 30 mins moderate exercise daily.</li>
                                <li>Follow up in 3 months.</li>
                            </ul>
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="bg-[#f8fafc] px-8 py-6 border-t border-[#e7eff3] flex justify-between items-center">
                        <button 
                            onClick={() => navigate(-1)}
                            className="text-slate-500 font-bold text-sm hover:text-[#0e171b] transition-colors"
                        >
                            &larr; Back to History
                        </button>
                        <button className="flex items-center gap-2 text-primary font-bold text-sm hover:underline">
                            <span className="material-symbols-outlined text-lg">print</span>
                            Print Record
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};
