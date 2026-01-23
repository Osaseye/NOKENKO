import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const AuditTrailPage = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="flex-1 flex flex-col h-full bg-slate-50 relative overflow-hidden text-slate-900 font-display">
            {/* Header */}
            <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-8 z-10 sticky top-0">
                <div className="flex items-center gap-4">
                    <button className="md:hidden text-slate-500">
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                    <div className="flex items-center gap-2">
                         <button onClick={() => navigate('/settings')} className="text-slate-500 hover:text-primary transition-colors flex items-center gap-1 text-sm font-medium">
                            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                        </button>
                        <h1 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">security</span>
                            Audit Log & History
                        </h1>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative hidden md:block">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-[20px]">search</span>
                        <input 
                            className="pl-10 pr-4 py-2 rounded-full border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-primary focus:border-transparent w-64 transition-all outline-none" 
                            placeholder="Search by event ID or user..." 
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-500 relative">
                        <span className="material-symbols-outlined">notifications</span>
                        <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
                    </button>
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
                            <p className="text-3xl font-bold text-slate-800">1,204</p>
                        </div>
                        <div className="h-12 w-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                            <span className="material-symbols-outlined">analytics</span>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500 mb-1">Last Update</p>
                            <p className="text-xl font-bold text-slate-800">12 mins ago</p>
                        </div>
                        <div className="h-12 w-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                            <span className="material-symbols-outlined">update</span>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500 mb-1">Access Requests</p>
                            <p className="text-3xl font-bold text-slate-800">3</p>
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
                            Oct 2023 - Nov 2023
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                            <span className="material-symbols-outlined text-[18px] text-slate-400">download</span>
                            Export CSV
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
                                {auditLogs.map((log, index) => (
                                    <tr key={index} className={`group hover:bg-slate-50 transition-colors ${log.pending ? 'bg-amber-50/50' : ''}`}>
                                        <td className="p-4 whitespace-nowrap">
                                            <div className="flex flex-col">
                                                <span className="text-sm font-medium text-slate-800">{log.date}</span>
                                                <span className="text-xs text-slate-500">{log.time}</span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`h-9 w-9 rounded-full flex items-center justify-center font-bold text-xs border ${log.avatarClass}`}>
                                                    {log.initials}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-slate-800">{log.name}</p>
                                                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${log.roleClass}`}>
                                                        {log.role}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2">
                                                <span className={`material-symbols-outlined text-sm ${log.actionIconClass}`}>{log.actionIcon}</span>
                                                <span className="text-sm text-slate-800">{log.actionName}</span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <p className="text-sm text-slate-800 font-medium">{log.details}</p>
                                            {log.pending ? (
                                                <div className="flex items-center gap-2 mt-1">
                                                    <button className="text-xs bg-primary text-white px-2 py-0.5 rounded hover:bg-blue-600 transition">Approve</button>
                                                    <button className="text-xs bg-white border border-slate-200 text-slate-500 px-2 py-0.5 rounded hover:bg-slate-50 transition">Deny</button>
                                                </div>
                                            ) : (
                                                <p className="text-xs text-slate-500 font-mono">{log.subDetails}</p>
                                            )}
                                        </td>
                                        <td className="p-4 text-right">
                                            {log.pending ? (
                                                 <div className="flex items-center justify-end gap-1 text-amber-600">
                                                    <span className="material-symbols-outlined text-base">pending</span>
                                                    <span className="text-xs font-medium">Pending</span>
                                                </div>
                                            ) : (
                                                <div className="flex items-center justify-end gap-1 text-emerald-600">
                                                    <span className="material-symbols-outlined text-base">verified_user</span>
                                                    <span className="text-xs font-medium">Verified</span>
                                                </div>
                                            )}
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

const auditLogs = [
    {
        date: 'Oct 24, 2023',
        time: '14:32 PM',
        initials: 'AO',
        name: 'Dr. Amara Okafor',
        role: 'Cardiologist',
        roleClass: 'bg-blue-100 text-blue-800',
        avatarClass: 'bg-blue-100 text-blue-600 border-blue-200',
        actionIcon: 'add_circle',
        actionIconClass: 'text-emerald-500',
        actionName: 'Added Record',
        details: 'ECG Report Results',
        subDetails: 'ID: #REC-9921-A',
        pending: false
    },
    {
        date: 'Oct 24, 2023',
        time: '09:15 AM',
        initials: 'JD',
        name: 'John Doe',
        role: 'Patient (You)',
        roleClass: 'bg-emerald-100 text-emerald-800',
        avatarClass: 'bg-emerald-100 text-emerald-600 border-emerald-200',
        actionIcon: 'edit',
        actionIconClass: 'text-amber-500',
        actionName: 'Updated Profile',
        details: 'Emergency Contact Info',
        subDetails: 'Field: Phone Number',
        pending: false
    },
    {
        date: 'Oct 23, 2023',
        time: '22:00 PM',
        initials: 'SYS',
        name: 'System Protocol',
        role: 'Automated',
        roleClass: 'bg-slate-100 text-slate-800',
        avatarClass: 'bg-slate-100 text-slate-600 border-slate-200',
        actionIcon: 'backup',
        actionIconClass: 'text-purple-500',
        actionName: 'Data Backup',
        details: 'Daily Encrypted Snapshot',
        subDetails: 'Size: 4.2MB',
        pending: false
    },
    {
        date: 'Oct 23, 2023',
        time: '11:45 AM',
        initials: 'IK',
        name: 'Dr. Ibrahim Kalu',
        role: 'General Practitioner',
        roleClass: 'bg-blue-100 text-blue-800',
        avatarClass: 'bg-blue-100 text-blue-600 border-blue-200',
        actionIcon: 'visibility',
        actionIconClass: 'text-blue-500',
        actionName: 'Viewed History',
        details: 'Past Prescription Log',
        subDetails: 'Session ID: 8821-XyZ',
        pending: false
    },
    {
        date: 'Oct 22, 2023',
        time: '16:20 PM',
        initials: 'LM',
        name: 'Lagos Medical Lab',
        role: 'Third Party',
        roleClass: 'bg-indigo-100 text-indigo-800',
        avatarClass: 'bg-indigo-100 text-indigo-600 border-indigo-200',
        actionIcon: 'vpn_key_alert',
        actionIconClass: 'text-amber-500',
        actionName: 'Access Requested',
        details: 'Upload Blood Test Results',
        subDetails: '',
        pending: true
    }
];