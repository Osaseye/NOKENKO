import React from 'react';
import { Link, useParams } from 'react-router-dom';

export const RecordSuccessPage = () => {
    const { id } = useParams();

    return (
        <div className="bg-[#f6f7f8] font-display text-[#0e171b] min-h-screen">
            <main className="max-w-[800px] mx-auto px-6 py-8">
                {/* Breadcrumbs */}
                <div className="flex flex-wrap gap-2 py-4 mb-4">
                    <Link to="/doctor/patients" className="text-[#4e7f97] text-sm font-medium leading-normal hover:text-primary transition-colors">Patients</Link>
                    <span className="text-[#4e7f97] text-sm font-medium leading-normal">/</span>
                    <Link to={`/doctor/patients/${id}`} className="text-[#4e7f97] text-sm font-medium leading-normal hover:text-primary transition-colors">P-{id || '8823'}</Link>
                    <span className="text-[#4e7f97] text-sm font-medium leading-normal">/</span>
                    <span className="text-[#0e171b] text-sm font-medium leading-normal">Submission Success</span>
                </div>

                {/* Success Content Container */}
                <div className="bg-white rounded-xl shadow-sm border border-[#e7eff3] overflow-hidden">
                    <div className="p-10 flex flex-col items-center text-center">
                        {/* Success Icon */}
                        <div className="mb-6 flex items-center justify-center size-20 rounded-full bg-green-50 text-green-500">
                            <span className="material-symbols-outlined text-5xl font-bold">check_circle</span>
                        </div>
                        
                        {/* Headline */}
                        <h1 className="text-[#0e171b] tracking-light text-[32px] font-bold leading-tight pb-2">Record Successfully Added</h1>
                        <p className="text-[#4e7f97] text-base max-w-md mb-8">
                            The clinical documentation has been validated and permanently stored in the patient's medical history.
                        </p>

                        {/* DescriptionList (Record Details) */}
                        <div className="w-full max-w-md bg-slate-50 rounded-lg p-6 mb-8 border border-slate-100">
                            <div className="flex justify-between gap-x-6 py-3 border-b border-slate-200/50">
                                <p className="text-[#4e7f97] text-sm font-medium leading-normal">Record Type</p>
                                <p className="text-[#0e171b] text-sm font-semibold leading-normal text-right uppercase tracking-wider">Clinical Note</p>
                            </div>
                            <div className="flex justify-between gap-x-6 py-3 border-b border-slate-200/50">
                                <p className="text-[#4e7f97] text-sm font-medium leading-normal">Timestamp</p>
                                <p className="text-[#0e171b] text-sm font-semibold leading-normal text-right">{new Date().toLocaleString()}</p>
                            </div>
                            <div className="flex justify-between gap-x-6 py-3">
                                <p className="text-[#4e7f97] text-sm font-medium leading-normal">Submission ID</p>
                                <p className="text-[#0e171b] text-sm font-mono leading-normal text-right">#NK-{Math.floor(Math.random() * 100000)}-CD</p>
                            </div>
                        </div>

                        {/* ActionPanel (System Notice) */}
                        <div className="w-full max-w-md p-4 @container mb-10">
                            <div className="flex flex-1 flex-col items-start justify-between gap-4 rounded-lg border border-primary/30 bg-primary/5 p-5 sm:flex-row sm:items-center">
                                <div className="flex gap-4">
                                    <span className="material-symbols-outlined text-primary">auto_awesome</span>
                                    <div className="flex flex-col gap-1 text-left">
                                        <p className="text-[#0e171b] text-sm font-bold leading-tight">Digital Twin Update</p>
                                        <p className="text-[#4e7f97] text-sm font-normal leading-normal">This entry will be reflected in the next Digital Twin generation.</p>
                                    </div>
                                </div>
                                <label className="relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none bg-slate-200 p-0.5 has-[:checked]:justify-end has-[:checked]:bg-primary">
                                    <div className="h-full w-[27px] rounded-full bg-white shadow-md"></div>
                                    <input defaultChecked className="invisible absolute" type="checkbox"/>
                                </label>
                            </div>
                        </div>

                        {/* Footer Actions */}
                        <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
                            <Link to={`/doctor/patients/${id}`} className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-lg transition-all w-full sm:w-auto shadow-sm shadow-primary/20 flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined text-lg">person</span>
                                Return to Patient Overview
                            </Link>
                            <button onClick={() => window.print()} className="bg-white border border-slate-200 hover:bg-slate-50 text-[#0e171b] font-semibold py-3 px-8 rounded-lg transition-all w-full sm:w-auto flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined text-lg">print</span>
                                Print Receipt
                            </button>
                        </div>
                    </div>
                </div>
                <footer className="mt-12 text-center text-[#4e7f97] text-xs">
                    <p>© 2026 Nokenko Health Systems. All clinical records are encrypted and HIPAA compliant.</p>
                </footer>
            </main>
        </div>
    );
};
