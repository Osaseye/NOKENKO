import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getUserAuditHistory } from '@/services/api/auditService';
import { formatDateTime } from '@/utils/dateFormatter';
import { getSafeDate } from '@/utils/dateFormatter';
import type { AuditLog } from '@/types';

export const DoctorAuditLogPage = () => {
    const { currentUser } = useAuth();
    const [logs, setLogs] = useState<AuditLog[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLogs = async () => {
            if (currentUser?.uid) {
                try {
                    const data = await getUserAuditHistory(currentUser.uid);
                    setLogs(data);
                } catch (error) {
                    console.error("Error fetching logs", error);
                } finally {
                    setLoading(false);
                }
            }
        };
        fetchLogs();
    }, [currentUser]);

    return (
        <div className="flex-1 bg-[#f6f7f8] min-h-full font-display text-[#0e171b] p-8">
            <div className="max-w-[1200px] w-full mx-auto flex flex-col gap-6">
                {/* Page Heading */}
                <div className="flex flex-wrap justify-between items-end gap-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                    <div className="flex flex-col gap-2 max-w-2xl">
                        <h1 className="text-[#0e171b] text-3xl font-black leading-tight tracking-[-0.033em]">Personal Audit &amp; Transparency Log</h1>
                        <div className="flex items-start gap-2 text-primary bg-primary/10 p-3 rounded-lg border border-primary/20">
                            <span className="material-symbols-outlined mt-0.5">info</span>
                            <p className="text-sm font-medium leading-relaxed">
                                Transparency Log: All access to patient records is tracked and reported to patients via their personal portals to ensure data integrity and trust.
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button className="flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-slate-100 text-[#0e171b] text-sm font-bold border border-slate-200 hover:bg-slate-200 transition-colors">
                            <span className="material-symbols-outlined">download</span>
                            <span>Export Log</span>
                        </button>
                    </div>
                </div>

                {/* Search & Filter Controls */}
                <div className="flex flex-col gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                    <div className="w-full">
                        <label className="flex flex-col h-12 w-full">
                            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                                <div className="text-slate-400 flex border-none bg-slate-50 items-center justify-center pl-4 rounded-l-lg border-r-0">
                                    <span className="material-symbols-outlined">search</span>
                                </div>
                                <input 
                                    className="flex w-full min-w-0 flex-1 border-none bg-slate-50 text-[#0e171b] focus:ring-2 focus:ring-primary/20 h-full placeholder:text-slate-400 px-4 rounded-r-lg text-base font-normal focus:outline-none" 
                                    placeholder="Search logs by Patient ID or Action..." 
                                />
                            </div>
                        </label>
                    </div>
                    {/* Filter Chips */}
                    <div className="flex gap-3 flex-wrap">
                        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-primary text-white px-4 text-sm font-semibold">
                            <span>All Actions</span>
                            <span className="material-symbols-outlined text-white">expand_more</span>
                        </button>
                        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-100 text-slate-600 px-4 text-sm font-medium border border-slate-200">
                            <span>Viewed Records</span>
                            <span className="material-symbols-outlined">expand_more</span>
                        </button>
                        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-100 text-slate-600 px-4 text-sm font-medium border border-slate-200">
                            <span>Added Prescription</span>
                            <span className="material-symbols-outlined">expand_more</span>
                        </button>
                        <div className="h-9 w-px bg-slate-200 mx-1"></div>
                        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-100 text-slate-600 px-4 text-sm font-medium border border-slate-200">
                            <span className="material-symbols-outlined">calendar_today</span>
                            <span>Last 30 Days</span>
                            <span className="material-symbols-outlined">expand_more</span>
                        </button>
                    </div>
                </div>

                {/* Table Section */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="px-4 py-3 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Activity Log Stream</span>
                        <span className="text-xs font-medium text-slate-500">Showing 1-15 of 124 entries</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-white border-b border-slate-200">
                                    <th className="px-6 py-4 text-slate-500 text-sm font-bold leading-normal w-[220px]">Timestamp</th>
                                    <th className="px-6 py-4 text-slate-500 text-sm font-bold leading-normal w-[180px]">Patient ID (Masked)</th>
                                    <th className="px-6 py-4 text-slate-500 text-sm font-bold leading-normal">Action Performed</th>
                                    <th className="px-6 py-4 text-slate-500 text-sm font-bold leading-normal w-[300px]">IP / Device Source</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {loading ? (
                                    <tr><td colSpan={4} className="p-8 text-center text-slate-500">Loading audit trail...</td></tr>
                                ) : logs.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-12 text-center text-slate-400 text-sm">
                                            <div className="flex flex-col items-center gap-2">
                                                <span className="material-symbols-outlined text-4xl text-slate-300">manage_search</span>
                                                <p>No audit logs found for this period.</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    logs.map((log) => (
                                        <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 text-slate-600 font-mono text-xs font-semibold">{formatDateTime(getSafeDate(log.timestamp))}</td>
                                            <td className="px-6 py-4 text-slate-900 text-sm font-bold font-mono">
                                                {log.resourceId ? `...${log.resourceId.slice(-6)}` : 'N/A'}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold leading-none ${
                                                    log.action.includes('ACCESS') ? 'bg-blue-50 text-blue-700' :
                                                    log.action.includes('VIEW') ? 'bg-emerald-50 text-emerald-700' :
                                                    'bg-slate-100 text-slate-700'
                                                }`}>
                                                    {log.action}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-slate-500 text-sm">
                                                {log.ipAddress || '192.168.x.x'} <span className="text-slate-300 mx-1">•</span> Web Client
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Additional Context Footer */}
                <div className="text-center py-4">
                    <p className="text-slate-400 text-xs flex items-center justify-center gap-1">
                        <span className="material-symbols-outlined !text-[14px]">lock</span>
                        Secure Immutable Ledger • Records are maintained for compliance for 7 years
                    </p>
                </div>
            </div>
        </div>
    );
};
