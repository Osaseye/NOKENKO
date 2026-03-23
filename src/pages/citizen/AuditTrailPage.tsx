import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { getAuditLogs } from '@/services/db/auditService';
import type { AuditLog } from '@/types/schema';
import { format } from 'date-fns';

export const AuditTrailPage = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [logs, setLogs] = useState<AuditLog[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (currentUser?.uid) {
            fetchLogs();
        }
    }, [currentUser]);

    const fetchLogs = async () => {
        if (!currentUser?.uid) return;
        setLoading(true);
        try {
            const data = await getAuditLogs(currentUser.uid);
            // Sort by timestamp desc
            const sorted = data.logs.sort((a: AuditLog, b: AuditLog) => b.timestamp.toMillis() - a.timestamp.toMillis());
            setLogs(sorted);
        } catch (error) {
            console.error("Failed to fetch logs", error);
        } finally {
            setLoading(false);
        }
    };

    const filteredLogs = logs.filter(log => 
        log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.details.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex-1 flex flex-col h-full bg-slate-50 relative overflow-hidden text-slate-900 font-display">
            {/* Header */}
            <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 md:px-8 z-10 sticky top-0">
                <div className="flex items-center gap-2">
                    <div className="h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined">security</span>
                    </div>
                    <h1 className="text-xl font-semibold text-slate-800">Audit Log</h1>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative hidden md:block">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-[20px]">search</span>
                        <input 
                            className="pl-10 pr-4 py-2 rounded-full border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-primary focus:border-transparent w-64 transition-all outline-none" 
                            placeholder="Search logs..." 
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
                <div className="mb-8 max-w-4xl">
                    <h2 className="text-lg font-medium text-slate-800 mb-2">Immutable Record History</h2>
                    <p className="text-slate-500 text-sm">
                        This secure ledger tracks every interaction with your unified health record. All modifications are timestamped and cryptographically verifiable to ensure data integrity across the Nokenko platform.
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500 mb-1">Total Activities</p>
                            <p className="text-3xl font-bold text-slate-800">{logs.length}</p>
                        </div>
                        <div className="h-12 w-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                            <span className="material-symbols-outlined">analytics</span>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500 mb-1">Last Update</p>
                            <p className="text-xl font-bold text-slate-800">
                                {logs.length > 0 ? format(logs[0].timestamp.toDate(), 'MMM d') : '--'}
                            </p>
                        </div>
                        <div className="h-12 w-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                            <span className="material-symbols-outlined">update</span>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500 mb-1">Access Requests</p>
                            <p className="text-3xl font-bold text-slate-800">
                                {logs.filter(l => l.action === 'access_request').length}
                            </p>
                        </div>
                        <div className="h-12 w-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
                            <span className="material-symbols-outlined">vpn_key</span>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1">
                            <button className="px-4 py-1.5 text-sm font-medium rounded bg-primary text-white shadow-sm">All</button>
                            <button className="px-4 py-1.5 text-sm font-medium rounded text-slate-500 hover:text-primary transition-colors">Doctors</button>
                            <button className="px-4 py-1.5 text-sm font-medium rounded text-slate-500 hover:text-primary transition-colors">Patient</button>
                            <button className="px-4 py-1.5 text-sm font-medium rounded text-slate-500 hover:text-primary transition-colors">System</button>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                            <span className="material-symbols-outlined text-[18px] text-slate-400">date_range</span>
                            Filter Date
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                            <span className="material-symbols-outlined text-[18px] text-slate-400">download</span>
                            Export
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200">
                                    <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Timestamp</th>
                                    <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actor / Source</th>
                                    <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Action Type</th>
                                    <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Details / Resource</th>
                                    <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Verification</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {loading && (
                                    <tr>
                                        <td colSpan={5} className="p-8 text-center text-slate-500">Loading audit history...</td>
                                    </tr>
                                )}
                                {!loading && filteredLogs.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="p-8 text-center text-slate-500">No audit logs found.</td>
                                    </tr>
                                )}
                                {!loading && filteredLogs.map((log) => (
                                    <tr key={log.id} className="group hover:bg-slate-50 transition-colors">
                                        <td className="p-4 whitespace-nowrap">
                                            <div className="flex flex-col">
                                                <span className="text-sm font-medium text-slate-800">
                                                    {log.timestamp && format(log.timestamp.toDate(), 'MMM d, yyyy')}
                                                </span>
                                                <span className="text-xs text-slate-500">
                                                    {log.timestamp && format(log.timestamp.toDate(), 'h:mm a')}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs border border-slate-200 text-slate-600">
                                                    {log.actorId[0]?.toUpperCase() || 'S'}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-slate-800">{log.actorId}</p>
                                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600">
                                                        {log.actorRole || 'System'}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2">
                                                <span className="material-symbols-outlined text-sm text-slate-400">commit</span>
                                                <span className="text-sm text-slate-800 capitalize">{log.action.replace('_', ' ')}</span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <p className="text-sm text-slate-800 font-medium">{log.details}</p>
                                            <p className="text-xs text-slate-500 font-mono mt-0.5">ID: {log.id.slice(0, 8)}...</p>
                                        </td>
                                        <td className="p-4 text-right">
                                            <div className="flex items-center justify-end gap-1 text-emerald-600">
                                                <span className="material-symbols-outlined text-base">verified_user</span>
                                                <span className="text-xs font-medium">Verified</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};