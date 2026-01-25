import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MOCK_RECENT_RECORDS = [
  { id: '1', name: 'J*** D***', displayId: 'PT-112-90', consentStatus: 'Active', lastAccessed: 'Oct 24, 2023 • 09:12 AM', twinId: 'TW-2024-001' },
  { id: '2', name: 'M**** S*******', displayId: 'PT-883-42', consentStatus: 'Pending', lastAccessed: 'Oct 22, 2023 • 02:45 PM', twinId: 'TW-2024-089' },
  { id: '3', name: 'K**** W****', displayId: 'PT-029-11', consentStatus: 'Active', lastAccessed: 'Oct 20, 2023 • 11:20 AM', twinId: 'TW-2024-112' },
  { id: '4', name: 'R***** G*****', displayId: 'PT-556-33', consentStatus: 'Active', lastAccessed: 'Oct 19, 2023 • 04:05 PM', twinId: 'TW-2024-055' },
];

export const PatientListPage = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState<'id' | 'phone'>('id');
    const [isScannerOpen, setIsScannerOpen] = useState(false);
    const [showAllHistory, setShowAllHistory] = useState(false);

    const extraRecords = [
        { id: '5', name: 'A**** L****', displayId: 'PT-992-01', consentStatus: 'Active', lastAccessed: 'Oct 18, 2023 • 01:15 PM', twinId: 'TW-2024-192' },
        { id: '6', name: 'T**** B****', displayId: 'PT-102-44', consentStatus: 'Revoked', lastAccessed: 'Oct 15, 2023 • 10:00 AM', twinId: 'TW-2024-301' },
        { id: '7', name: 'E**** M****', displayId: 'PT-331-55', consentStatus: 'Active', lastAccessed: 'Oct 12, 2023 • 03:30 PM', twinId: 'TW-2024-552' },
        { id: '8', name: 'S**** P****', displayId: 'PT-772-19', consentStatus: 'Active', lastAccessed: 'Oct 10, 2023 • 08:45 AM', twinId: 'TW-2024-771' },
    ];

    const displayedRecords = showAllHistory ? [...MOCK_RECENT_RECORDS, ...extraRecords] : MOCK_RECENT_RECORDS;

    return (
        <div className="flex-1 min-h-full flex flex-col items-center p-4 md:p-6 pb-24 md:pb-6">
            <div className="w-full max-w-5xl flex flex-col items-center">
                {/* Headline */}
                <h1 className="text-slate-900 tracking-tight text-3xl font-bold leading-tight text-center pb-2 pt-6">
                    Patient Search & Access
                </h1>
                <p className="text-slate-500 text-center text-base mb-8">Securely access digital twin records for your patients</p>
                
                {/* Search Container */}
                <div className="w-full bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col gap-6 transition-all duration-300">
                    {!isScannerOpen ? (
                        <>
                            {/* Search Tabs */}
                            <div className="flex border-b border-slate-200 gap-8 justify-center">
                                <button 
                                    onClick={() => setActiveTab('id')}
                                    className={`flex flex-col items-center justify-center border-b-[3px] pb-3 pt-2 transition-colors ${
                                        activeTab === 'id' 
                                        ? 'border-primary text-primary' 
                                        : 'border-transparent text-slate-500 hover:text-primary'
                                    }`}
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-sm">id_card</span>
                                        <p className="text-sm font-bold leading-normal tracking-wide uppercase">Patient ID</p>
                                    </div>
                                </button>
                                <button 
                                    onClick={() => setActiveTab('phone')}
                                    className={`flex flex-col items-center justify-center border-b-[3px] pb-3 pt-2 transition-colors ${
                                        activeTab === 'phone' 
                                        ? 'border-primary text-primary' 
                                        : 'border-transparent text-slate-500 hover:text-primary'
                                    }`}
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-sm">call</span>
                                        <p className="text-sm font-bold leading-normal tracking-wide uppercase">Phone Number</p>
                                    </div>
                                </button>
                            </div>
                            
                            {/* Search Input */}
                            <div className="w-full">
                                <label className="flex flex-col w-full h-12">
                                    <div className="flex w-full flex-1 items-stretch rounded-lg h-full overflow-hidden shadow-sm border border-transparent focus-within:border-primary transition-all">
                                        <div className="text-slate-500 flex bg-slate-50 items-center justify-center px-4">
                                            <span className="material-symbols-outlined">
                                                {activeTab === 'id' ? 'search' : 'call'}
                                            </span>
                                        </div>
                                        <input 
                                            className="form-input flex w-full min-w-0 flex-1 border-none bg-slate-50 text-slate-900 focus:outline-none focus:ring-0 placeholder:text-slate-400 px-2 text-base font-medium" 
                                            placeholder={activeTab === 'id' ? "Enter Patient ID (e.g. PT-449-21)" : "Enter Phone Number (e.g. +1 555-0199)"}
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            type={activeTab === 'phone' ? 'tel' : 'text'}
                                        />
                                        <div className="bg-slate-50 flex items-center pr-2">
                                            <button className="bg-primary text-white h-9 px-5 rounded-lg font-bold text-sm hover:bg-primary/90 transition-opacity">
                                                SEARCH
                                            </button>
                                        </div>
                                    </div>
                                </label>
                                {/* Security Notice */}
                                <div className="flex items-center gap-2 mt-3 px-2 text-slate-500 justify-center">
                                    <span className="material-symbols-outlined text-[16px]">lock</span>
                                    <p className="text-xs font-medium uppercase tracking-widest">Secure Access Logged: Your ID PHY-8829 is linked to this query</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 py-2">
                                <div className="h-[1px] bg-slate-200 flex-1"></div>
                                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">or</span>
                                <div className="h-[1px] bg-slate-200 flex-1"></div>
                            </div>

                            {/* Scan Button */}
                            <div className="flex justify-center">
                                <button 
                                    onClick={() => setIsScannerOpen(true)}
                                    className="flex min-w-[240px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-white border-2 border-primary text-primary hover:bg-primary/5 transition-colors gap-2 text-base font-bold leading-normal"
                                >
                                    <span className="material-symbols-outlined text-[24px]">qr_code_scanner</span>
                                    <span className="truncate">Scan Digital Twin QR</span>
                                </button>
                            </div>
                        </>
                    ) : (
                        /* Scanner View */
                        <div className="w-full flex flex-col items-center animate-in fade-in duration-300">
                             <div className="w-full h-[320px] bg-slate-900 rounded-lg relative overflow-hidden flex items-center justify-center mb-4 border-2 border-slate-800">
                                <div className="absolute inset-0 z-0 opacity-20" style={{
                                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                                    backgroundSize: '20px 20px'
                                }}></div>
                                {/* Scanning Line Animation */}
                                <div className="absolute top-0 left-0 w-full h-1 bg-primary z-10 animate-[scan_2s_ease-in-out_infinite] shadow-[0_0_15px_rgba(var(--primary-rgb),0.8)]"></div>
                                
                                {/* Target Corners */}
                                <div className="absolute top-8 left-8 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-lg"></div>
                                <div className="absolute top-8 right-8 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-lg"></div>
                                <div className="absolute bottom-8 left-8 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-lg"></div>
                                <div className="absolute bottom-8 right-8 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-lg"></div>
                                
                                <p className="text-white font-medium z-10 bg-slate-900/50 px-4 py-1 rounded-full backdrop-blur-sm">Align QR code within frame</p>
                             </div>
                             
                             <div className="flex items-center gap-4">
                                <button 
                                    onClick={() => setIsScannerOpen(false)}
                                    className="text-slate-500 font-bold text-sm hover:text-slate-700 hover:bg-slate-100 px-4 py-2 rounded-lg transition-colors"
                                >
                                    Cancel Scan
                                </button>
                                <button 
                                    onClick={() => navigate('/doctor/patients/1')} // Mock successful scan
                                    className="bg-primary text-white h-10 px-6 rounded-lg font-bold text-sm hover:bg-primary/90 transition-opacity"
                                >
                                    Simulate Catch
                                </button>
                             </div>
                        </div>
                    )}
                </div>

                {/* Recent Searches Section */}
                <div className="w-full mt-10">
                    <div className="flex items-center justify-between mb-4 px-2">
                        <h3 className="text-lg font-bold text-slate-900">
                            {showAllHistory ? 'All Access History' : 'Recent Records'}
                        </h3>
                        <button 
                            onClick={() => setShowAllHistory(!showAllHistory)}
                            className="text-primary text-sm font-bold flex items-center gap-1 hover:underline focus:outline-none"
                        >
                            {showAllHistory ? 'Show Less' : 'View All History'} 
                            <span className="material-symbols-outlined text-sm">
                                {showAllHistory ? 'expand_less' : 'arrow_forward'}
                            </span>
                        </button>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse whitespace-nowrap">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th className="px-6 py-3 text-slate-500 text-xs font-bold uppercase tracking-wider">Patient Name</th>
                                    <th className="px-6 py-3 text-slate-500 text-xs font-bold uppercase tracking-wider">Patient ID</th>
                                    <th className="px-6 py-3 text-slate-500 text-xs font-bold uppercase tracking-wider">Consent Status</th>
                                    <th className="px-6 py-3 text-slate-500 text-xs font-bold uppercase tracking-wider">Last Accessed</th>
                                    <th className="px-6 py-3 text-right text-slate-500 text-xs font-bold uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {displayedRecords.map((record) => (
                                    <tr key={record.id} className="hover:bg-primary/5 transition-colors cursor-pointer" onClick={() => navigate('/doctor/patients/1')}>
                                        <td className="px-6 py-3 font-medium text-slate-900">{record.name}</td>
                                        <td className="px-6 py-3 text-slate-500">{record.displayId}</td>
                                        <td className="px-6 py-3">
                                            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                                record.consentStatus === 'Active' 
                                                ? 'bg-green-100 text-green-700' 
                                                :  record.consentStatus === 'Revoked'
                                                    ? 'bg-red-100 text-red-700'
                                                    : 'bg-amber-100 text-amber-700'
                                            }`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${
                                                    record.consentStatus === 'Active' ? 'bg-green-600' : record.consentStatus === 'Revoked' ? 'bg-red-600' : 'bg-amber-600'
                                                }`}></span> 
                                                {record.consentStatus}
                                            </span>
                                        </td>
                                        <td className="px-6 py-3 text-sm text-slate-500">{record.lastAccessed}</td>
                                        <td className="px-6 py-3 text-right">
                                            <button className="text-primary font-bold text-xs hover:underline">Open Record</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        </div>
                    </div>
                </div>

                {/* Footer Info */}
                <div className="mt-12 flex flex-col items-center gap-4 text-center border-t border-slate-200 pt-8 w-full mb-8">
                    <div className="flex flex-wrap gap-4 md:gap-8 items-center justify-center">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-[20px]">verified_user</span>
                            <span className="text-xs font-medium text-slate-600">HIPAA Compliant</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-[20px]">history</span>
                            <span className="text-xs font-medium text-slate-600">Audit Logging</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-[20px]">emergency</span>
                            <span className="text-xs font-medium text-slate-600">Emergency Protocol</span>
                        </div>
                    </div>
                    <p className="text-slate-400 text-[10px] max-w-xl mt-2">
                        Nokenko ensures that all data access is strictly monitored. Accessing records without explicit patient consent or outside of a medical emergency is a violation of platform policy and may be subject to legal review.
                    </p>
                </div>
            </div>
        </div>
    );
};
