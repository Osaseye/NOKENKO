import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';

export const NewClinicalRecordPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [recordType, setRecordType] = useState('vitals');

    return (
        <div className="flex-1 bg-[#f6f7f8] min-h-full font-display text-[#0e171b]">
            <main className="max-w-[960px] mx-auto py-8 px-4 md:px-8">
                {/* Breadcrumbs */}
                <nav className="flex flex-wrap gap-2 mb-4">
                    <Link to="/doctor/dashboard" className="text-[#4e7f97] text-sm font-medium hover:text-primary transition-colors">Home</Link>
                    <span className="text-[#4e7f97] text-sm">/</span>
                    <Link to="/doctor/patients" className="text-[#4e7f97] text-sm font-medium hover:text-primary transition-colors">Patient List</Link>
                    <span className="text-[#4e7f97] text-sm">/</span>
                    <Link to={`/doctor/patients/${id}`} className="text-[#4e7f97] text-sm font-medium hover:text-primary transition-colors">P-8823</Link>
                    <span className="text-[#4e7f97] text-sm">/</span>
                    <span className="text-[#0e171b] text-sm font-medium">Add Clinical Record</span>
                </nav>

                {/* Page Heading */}
                <div className="flex flex-wrap justify-between items-end gap-3 mb-8">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-[#0e171b] text-4xl font-black leading-tight tracking-[-0.033em]">Add Clinical Record</h1>
                        <div className="flex items-center gap-4 text-[#4e7f97] text-sm md:text-base">
                            <span className="font-normal">Patient: <strong className="text-primary">J. Doe</strong></span>
                            <span className="h-4 w-[1px] bg-slate-300"></span>
                            <span className="font-normal">ID: {id || 'NK-991'}</span>
                            <span className="h-4 w-[1px] bg-slate-300"></span>
                            <span className="font-normal">Age: 45</span>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button 
                            onClick={() => navigate(-1)}
                            className="flex items-center justify-center rounded-lg h-10 px-4 bg-slate-200 text-[#0e171b] text-sm font-bold tracking-wide hover:bg-slate-300 transition-colors"
                        >
                            Discard
                        </button>
                        <button className="flex items-center justify-center rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold tracking-wide shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors">
                            <span className="material-symbols-outlined text-lg mr-2">save</span>
                            Quick Save
                        </button>
                    </div>
                </div>

                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); navigate(`/doctor/patients/${id}`); }}>
                    {/* Section 1: Classification */}
                    <div className="bg-white rounded-xl border border-[#e7eff3] overflow-hidden shadow-sm">
                        <div className="bg-[#f8fafc] px-6 py-4 border-b border-[#e7eff3] flex items-center gap-2">
                            <span className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">1</span>
                            <h2 className="text-[#0e171b] text-lg font-bold">Classification</h2>
                        </div>
                        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <label className="flex flex-col gap-2">
                                <span className="text-[#0e171b] text-sm font-semibold">Record Type</span>
                                <select 
                                    className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-4 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                                    value={recordType}
                                    onChange={(e) => setRecordType(e.target.value)}
                                >
                                    <option value="vitals">Physical Vitals Assessment</option>
                                    <option value="diagnosis">Diagnosis & Consultation</option>
                                    <option value="lab">Lab Result Entry</option>
                                    <option value="prescription">Prescription Update</option>
                                </select>
                            </label>
                            <label className="flex flex-col gap-2">
                                <span className="text-[#0e171b] text-sm font-semibold">Encounter Date & Time</span>
                                <input 
                                    className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-4 focus:ring-2 focus:ring-primary focus:border-primary outline-none" 
                                    type="datetime-local" 
                                    defaultValue={new Date().toISOString().slice(0, 16)}
                                />
                            </label>
                        </div>
                    </div>

                    {/* Section 2: Vitals Entry */}
                    <div className="bg-white rounded-xl border border-[#e7eff3] overflow-hidden shadow-sm">
                        <div className="bg-[#f8fafc] px-6 py-4 border-b border-[#e7eff3] flex items-center gap-2">
                            <span className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">2</span>
                            <h2 className="text-[#0e171b] text-lg font-bold">Physical Vitals</h2>
                        </div>
                        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Blood Pressure */}
                            <div className="flex flex-col gap-2">
                                <div className="flex justify-between">
                                    <span className="text-[#0e171b] text-sm font-semibold">Blood Pressure</span>
                                    <span className="text-xs text-red-500 font-medium flex items-center gap-1">
                                        <span className="material-symbols-outlined text-xs">error</span> High Range
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <input className="w-full rounded-lg border border-red-400 bg-white text-[#0e171b] h-12 px-3 text-center focus:outline-none focus:ring-2 focus:ring-red-400" placeholder="Sys" type="number" defaultValue="145"/>
                                    <span className="text-slate-400">/</span>
                                    <input className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-3 text-center focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Dia" type="number" defaultValue="92"/>
                                    <span className="text-xs text-slate-500 font-medium">mmHg</span>
                                </div>
                                <p className="text-[10px] text-red-500 mt-1">Systolic BP &gt; 140 is considered Stage 1 Hypertension.</p>
                            </div>
                            {/* Heart Rate */}
                            <div className="flex flex-col gap-2">
                                <span className="text-[#0e171b] text-sm font-semibold">Heart Rate (Pulse)</span>
                                <div className="flex items-center gap-2">
                                    <input className="w-full rounded-lg border border-green-500 bg-white text-[#0e171b] h-12 px-3 text-center focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="72" type="number" defaultValue="78"/>
                                    <span className="text-xs text-slate-500 font-medium">bpm</span>
                                </div>
                                <p className="text-[10px] text-green-600 mt-1 flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[10px]">check_circle</span> Normal Range (60-100)
                                </p>
                            </div>
                            {/* Body Temperature */}
                            <div className="flex flex-col gap-2">
                                <span className="text-[#0e171b] text-sm font-semibold">Body Temperature</span>
                                <div className="flex items-center gap-2">
                                    <input className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-3 text-center focus:outline-none focus:ring-2 focus:ring-primary" placeholder="36.5" step="0.1" type="number" defaultValue="36.8"/>
                                    <span className="text-xs text-slate-500 font-medium">°C</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Diagnosis & Notes */}
                    <div className="bg-white rounded-xl border border-[#e7eff3] overflow-hidden shadow-sm">
                        <div className="bg-[#f8fafc] px-6 py-4 border-b border-[#e7eff3] flex items-center gap-2">
                            <span className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">3</span>
                            <h2 className="text-[#0e171b] text-lg font-bold">Diagnosis & Clinical Findings</h2>
                        </div>
                        <div className="p-6 space-y-6">
                            <div className="flex flex-col gap-2 relative">
                                <span className="text-[#0e171b] text-sm font-semibold">ICD-11 Code Search</span>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-3 top-3.5 text-slate-400">search</span>
                                    <input className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Search for diagnosis code (e.g. I10 for Hypertension)" type="text" defaultValue="Essential hypertension (I10)"/>
                                </div>
                                <div className="flex gap-2 mt-1">
                                    <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-medium">Hypertension</span>
                                    <span className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded-full font-medium">Chronic</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <span className="text-[#0e171b] text-sm font-semibold">Clinical Notes</span>
                                <textarea className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] p-4 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Enter detailed observations, patient complaints, and prescribed action plan..." rows={4} defaultValue="Patient presents with mild persistent headache for 3 days. Elevated blood pressure noted. Discussed dietary modifications and reduced sodium intake. Scheduled follow-up in 2 weeks for BP monitoring."></textarea>
                            </div>
                        </div>
                    </div>

                    {/* Section 4: Prescriptions */}
                    <div className="bg-white rounded-xl border border-[#e7eff3] overflow-hidden shadow-sm">
                        <div className="bg-[#f8fafc] px-6 py-4 border-b border-[#e7eff3] flex items-center gap-2">
                            <span className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">4</span>
                            <h2 className="text-[#0e171b] text-lg font-bold">Prescriptions</h2>
                            <span className="ml-auto text-xs font-medium text-[#4e7f97] bg-[#e7eff3] px-2 py-1 rounded">Optional</span>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <label className="flex flex-col gap-2">
                                    <span className="text-[#0e171b] text-sm font-semibold">Medication Name</span>
                                    <input className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-4 focus:ring-2 focus:ring-primary focus:border-primary outline-none" placeholder="e.g. Metformin" type="text"/>
                                </label>
                                <label className="flex flex-col gap-2">
                                    <span className="text-[#0e171b] text-sm font-semibold">Dosage</span>
                                    <input className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-4 focus:ring-2 focus:ring-primary focus:border-primary outline-none" placeholder="e.g. 500mg" type="text"/>
                                </label>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <label className="flex flex-col gap-2">
                                    <span className="text-[#0e171b] text-sm font-semibold">Frequency</span>
                                    <select className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-4 focus:ring-2 focus:ring-primary focus:border-primary outline-none">
                                        <option value="">Select frequency...</option>
                                        <option value="1">Once Daily (q24h)</option>
                                        <option value="2">Twice Daily (BID)</option>
                                        <option value="3">Three Times Daily (TID)</option>
                                    </select>
                                </label>
                                <label className="flex flex-col gap-2">
                                    <span className="text-[#0e171b] text-sm font-semibold">Duration</span>
                                    <div className="flex items-center gap-2">
                                        <input className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-4 focus:ring-2 focus:ring-primary focus:border-primary outline-none" placeholder="7" type="number"/>
                                        <span className="text-sm font-medium text-slate-500">Days</span>
                                    </div>
                                </label>
                                <label className="flex flex-col gap-2">
                                    <span className="text-[#0e171b] text-sm font-semibold">Refills</span>
                                    <input className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-4 focus:ring-2 focus:ring-primary focus:border-primary outline-none" placeholder="0" type="number"/>
                                </label>
                            </div>
                            <button type="button" className="text-primary text-sm font-bold flex items-center gap-2 hover:bg-primary/5 px-3 py-2 rounded-lg transition-colors w-fit">
                                <span className="material-symbols-outlined text-lg">add_circle</span>
                                <span>Add Another Medication</span>
                            </button>
                        </div>
                    </div>

                    {/* Section 5: Finalization */}
                    <div className="bg-primary/5 rounded-xl border border-primary/20 p-8 flex flex-col items-center text-center gap-6">
                        <div className="flex flex-col gap-2 max-w-lg">
                            <h3 className="text-xl font-bold text-primary">Final Verification</h3>
                            <p className="text-sm text-slate-600">Please review all entered data. Clinical records on Nokenko are timestamped and signed upon submission to ensure medical integrity.</p>
                        </div>
                        <label className="flex items-center gap-3 cursor-pointer group select-none">
                            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-primary text-primary focus:ring-primary" />
                            <span className="text-[#0e171b] text-sm font-medium group-hover:text-primary transition-colors">
                                I confirm this information is accurate and immutable.
                            </span>
                        </label>
                        <div className="w-full flex flex-col md:flex-row items-center justify-center gap-4 border-t border-primary/10 pt-6">
                            <div className="text-xs text-slate-500 flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">schedule</span>
                                Last draft saved at 10:45 AM
                            </div>
                            <button type="submit" className="w-full md:w-auto min-w-[240px] flex items-center justify-center rounded-xl h-14 px-8 bg-primary text-white text-lg font-bold shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all">
                                Submit Record to Nokenko
                            </button>
                        </div>
                    </div>
                </form>

                <footer className="mt-12 text-center text-slate-400 text-xs pb-10">
                    © 2023 Nokenko Health Platform. Secure HIPAA-compliant medical record system.
                </footer>
            </main>
        </div>
    );
};
