import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/services/firebase';
import type { HealthRecord } from '@/types/schema';
import { getSafeDate, formatDateTime } from '@/utils/dateFormatter';

export const RecordDetailPage = () => {
    const { id, recordId } = useParams();
    const navigate = useNavigate();
    const [record, setRecord] = useState<HealthRecord | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!recordId) return;
        const fetchRecord = async () => {
            try {
                const snap = await getDoc(doc(db, 'records', recordId));
                if (snap.exists()) setRecord({ id: snap.id, ...snap.data() } as HealthRecord);
            } finally {
                setLoading(false);
            }
        };
        fetchRecord();
    }, [recordId]);

    if (loading) return <div className="p-8 text-center">Loading record...</div>;
    if (!record) return <div className="p-8 text-center">Record not found.</div>;

    return (
        <div className="flex-1 bg-[#f6f7f8] min-h-screen font-display text-[#0e171b]">
            <main className="max-w-[800px] mx-auto py-8 px-4 md:px-8">
                {/* Breadcrumbs */}
                <nav className="flex flex-wrap gap-2 mb-6">
                    <Link to="/doctor/patients" className="text-[#4e7f97] text-sm font-medium hover:text-primary transition-colors">Patients</Link>
                    <span className="text-[#4e7f97] text-sm">/</span>
                    <Link to={`/doctor/patients/${id}`} className="text-[#4e7f97] text-sm font-medium hover:text-primary transition-colors">P-{id || '--'}</Link>
                    <span className="text-[#4e7f97] text-sm">/</span>
                    <span className="text-[#0e171b] text-sm font-medium">Record #{recordId || '--'}</span>
                </nav>

                <div className="bg-white rounded-xl shadow-sm border border-[#e7eff3] overflow-hidden">
                    {/* Header */}
                    <div className="p-8 border-b border-[#e7eff3]">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex flex-col gap-1">
                                <h1 className="text-2xl font-bold text-[#0e171b]">Clinical Record</h1>
                                <p className="text-sm text-[#4e7f97]">Performed on {formatDateTime(getSafeDate(record.date || record.uploadedAt))}</p>
                            </div>
                            <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                                Verified
                            </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                            <span className="material-symbols-outlined text-lg">person</span>
                            <span>Recorded by {record.details?.providerName || record.providerId || '--'} ({record.type === 'device_data' ? 'Remote' : 'In-Person'})</span>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-8 space-y-8">
                        
                        {/* Summary Section */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-bold text-[#4e7f97] uppercase tracking-widest">Clinical Summary</h3>
                            <p className="text-[#0e171b] leading-relaxed">
                                {record.description || record.details?.notes || record.title || 'No clinical summary available.'}
                            </p>
                        </div>

                        {/* Vitals Grid */}
                        {record.details?.vitals && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                                <span className="text-xs font-bold text-slate-400 uppercase">Blood Pressure</span>
                                <div className="flex items-end gap-2 mt-1">
                                    <span className="text-xl font-bold text-[#0e171b]">{record.details.vitals.bloodPressure || '--'}</span>
                                    <span className="text-xs text-slate-500 mb-1">mmHg</span>
                                </div>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                                <span className="text-xs font-bold text-slate-400 uppercase">Heart Rate</span>
                                <div className="flex items-end gap-2 mt-1">
                                    <span className="text-xl font-bold text-[#0e171b]">{record.details.vitals.heartRate || '--'}</span>
                                    <span className="text-xs text-slate-500 mb-1">bpm</span>
                                </div>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                                <span className="text-xs font-bold text-slate-400 uppercase">Temperature</span>
                                <div className="flex items-end gap-2 mt-1">
                                    <span className="text-xl font-bold text-[#0e171b]">{record.details.vitals.temperature || '--'}</span>
                                    <span className="text-xs text-slate-500 mb-1">°C</span>
                                </div>
                            </div>
                        </div>
                        )}

                        {/* Prescriptions */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-bold text-[#4e7f97] uppercase tracking-widest">Action Plan</h3>
                            <p className="text-[#0e171b] italic text-sm">
                                {record.details?.prescriptions?.length ? (
                                    <ul className="list-disc pl-5 not-italic">
                                        {record.details.prescriptions.map((p: any, i: number) => (
                                            <li key={i}>{p.medication} - {p.dosage} ({p.frequency})</li>
                                        ))}
                                    </ul>
                                ) : 'No action plan recorded.'}
                            </p>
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
