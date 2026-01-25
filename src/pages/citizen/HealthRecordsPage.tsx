import React, { useState } from 'react';

// --- Types ---
interface ClinicalRecord {
    id: string;
    type: 'lab' | 'consultation' | 'radiology';
    title: string;
    provider: string;
    date: string;
    verified: boolean;
    summary: string;
    details: string; // Full report content
    icon: string;
    colorClass: string;
    textClass: string;
    bgClass: string;
}

interface PersonalLog {
    id: string;
    title: string;
    date: string;
    content: string;
    mood?: 'good' | 'neutral' | 'poor';
}

interface Prescription {
    id: string;
    medication: string;
    dosage: string;
    frequency: string;
    prescribedBy: string;
    datePrescribed: string;
    status: 'active' | 'completed' | 'discontinued';
    instructions: string;
}

// --- Mock Data ---
const MOCK_CLINICAL_RECORDS: ClinicalRecord[] = [
    {
        id: '1',
        type: 'lab',
        title: 'Comprehensive Metabolic Panel',
        provider: 'Lagoon Hospital Lab',
        date: 'Oct 20, 2023',
        verified: true,
        summary: 'Glucose levels elevated. Creatinine within normal range.',
        details: 'Full metabolic panel results indicate slightly elevated fasting glucose levels (110 mg/dL). Renal function parameters (Creatinine, BUN) are within optimal range. Liver enzymes (ALT, AST) show no abnormalities. Electrolyte balance is stable. Recommendation: Monitor dietary sugar intake and repeat fasting blood sugar test in 3 months.',
        icon: 'biotech',
        colorClass: 'text-green-600',
        bgClass: 'bg-green-100',
        textClass: 'text-green-800'
    },
    {
        id: '2',
        type: 'consultation',
        title: 'General Consultation Note',
        provider: 'Dr. Chidi Okeke',
        date: 'Sep 15, 2023',
        verified: true,
        summary: 'Diagnosis: Mild Hypertension. Plan: Lifestyle modification.',
        details: 'Patient presented with occasional headaches. Blood pressure reading 135/85 mmHg. Diagnosis of Pre-hypertension/Mild Hypertension. Patient advised on DASH diet (Low sodium). Prescribed lifestyle modifications including 30 mins daily walking. Follow-up scheduled for 3 months to reassess BP control.',
        icon: 'sticky_note_2',
        colorClass: 'text-blue-600',
        bgClass: 'bg-blue-100',
        textClass: 'text-blue-800'
    },
    {
        id: '3',
        type: 'radiology',
        title: 'Chest X-Ray (PA/Lateral)',
        provider: 'Reddington Hospital',
        date: 'Aug 02, 2023',
        verified: true,
        summary: 'Result: Clear lung fields. No cardiomegaly.',
        details: 'Radiological examination of the chest (PA and Lateral views). Trachea is midline. Lung fields are clear with no evidence of consolidation, effusion, or pneumothorax. Heart size is normal. Hila and mediastinal contours are unremarkable. Impression: Normal Chest X-Ray.',
        icon: 'image',
        colorClass: 'text-purple-600',
        bgClass: 'bg-purple-100',
        textClass: 'text-purple-800'
    }
];

const MOCK_PERSONAL_LOGS: PersonalLog[] = [
    {
        id: 'p1',
        title: 'Morning Headache',
        date: 'Oct 22, 2023 - 08:30 AM',
        content: 'Woke up with a slight throbbing pain on the left side. Drank 2 glasses of water and it subsided after an hour. Maybe dehydration?',
        mood: 'neutral'
    },
    {
        id: 'p2',
        title: 'Post-Run Feeling',
        date: 'Oct 18, 2023 - 06:15 PM',
        content: 'Felt great after a 5km run. Heart rate recovered quickly (down to 90bpm within 2 mins). Energy levels high.',
        mood: 'good'
    }
];

const MOCK_PRESCRIPTIONS: Prescription[] = [
    {
        id: 'rx1',
        medication: 'Lisinopril',
        dosage: '10mg',
        frequency: 'Once daily',
        prescribedBy: 'Dr. Chidi Okeke',
        datePrescribed: 'Sep 15, 2023',
        status: 'active',
        instructions: 'Take one tablet by mouth every morning with or without food. Maintain consistent timing.'
    },
    {
        id: 'rx2',
        medication: 'Amoxicillin',
        dosage: '500mg',
        frequency: 'Every 8 hours',
        prescribedBy: 'Dr. Amina Bello',
        datePrescribed: 'Aug 10, 2023',
        status: 'completed',
        instructions: 'Take 1 capsule 3 times a day for 7 days. Finish the full course even if you feel better.'
    }
];

export const HealthRecordsPage = () => {
    const [activeTab, setActiveTab] = useState<'clinical' | 'personal' | 'prescriptions'>('clinical');
    const [selectedRecord, setSelectedRecord] = useState<ClinicalRecord | null>(null);
    const [selectedLog, setSelectedLog] = useState<PersonalLog | null>(null);
    const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
    
    // Modal State
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [isLogOpen, setIsLogOpen] = useState(false);
    const [isPrescriptionOpen, setIsPrescriptionOpen] = useState(false);
    
    // Action Sheet / Modals
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    const [isShareOpen, setIsShareOpen] = useState(false);

    // New Log State
    const [isWritingLog, setIsWritingLog] = useState(false);
    const [newLogTitle, setNewLogTitle] = useState('');
    const [newLogContent, setNewLogContent] = useState('');

    const openRecord = (record: ClinicalRecord) => {
        setSelectedRecord(record);
        setIsDetailOpen(true);
    };

    const openLog = (log: PersonalLog) => {
        setSelectedLog(log);
        setIsLogOpen(true);
    };

    const openPrescription = (rx: Prescription) => {
        setSelectedPrescription(rx);
        setIsPrescriptionOpen(true);
    };

    const closeModals = () => {
        setIsDetailOpen(false);
        setIsLogOpen(false);
        setIsPrescriptionOpen(false);
        setIsWritingLog(false);
        setIsUploadOpen(false);
        setIsShareOpen(false);
    };

    return (
        <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 relative">
            {/* Header */}
            <div className="md:flex md:items-center md:justify-between mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-bold leading-7 text-slate-900 sm:text-3xl sm:truncate font-display">
                        Unified Health Record
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Patient ID: <span className="font-mono text-primary font-medium">NKN-8821-NG</span> • Last Updated: Oct 24, 2023
                    </p>
                </div>
                <div className="mt-4 flex md:mt-0 md:ml-4 gap-3">
                    <button 
                        onClick={() => setIsUploadOpen(true)}
                        className="inline-flex items-center px-4 py-2 border border-slate-300 rounded-xl shadow-sm text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors cursor-pointer"
                    >
                        <span className="material-symbols-outlined text-lg mr-2">upload_file</span>
                        Upload
                    </button>
                    <button 
                        onClick={() => setIsShareOpen(true)}
                        className="inline-flex items-center px-4 py-2 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-primary hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors cursor-pointer"
                    >
                        <span className="material-symbols-outlined text-lg mr-2">share</span>
                        Share
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
                {/* Left Column - Snapshots (Static for now) */}
                <div className="lg:col-span-1 space-y-6 hidden lg:block">
                    <div className="bg-white overflow-hidden shadow-sm rounded-2xl border border-slate-200">
                        <div className="px-4 py-5 sm:p-6">
                            <div className="flex items-center mb-4">
                                <span className="material-symbols-outlined text-secondary text-3xl mr-3">accessibility_new</span>
                                <h3 className="text-lg leading-6 font-medium text-slate-900 font-display">Digital Twin Snapshot</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                                    <span className="text-sm text-slate-500">Blood Type</span>
                                    <span className="text-sm font-semibold text-slate-900">O+</span>
                                </div>
                                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                                    <span className="text-sm text-slate-500">Height / Weight</span>
                                    <span className="text-sm font-semibold text-slate-900">178cm / 75kg</span>
                                </div>
                                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                                    <span className="text-sm text-slate-500">Allergies</span>
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                        Penicillin
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Dynamic Content */}
                <div className="lg:col-span-2 col-span-1">
                    {/* Tabs - Scrollable on mobile */}
                    <div className="border-b border-slate-200 mb-6 overflow-x-auto no-scrollbar">
                        <nav className="-mb-px flex space-x-6 min-w-max pb-2" aria-label="Tabs">
                            {[
                                { id: 'clinical', label: 'Clinical Records', icon: 'medical_services', count: MOCK_CLINICAL_RECORDS.length },
                                { id: 'personal', label: 'Personal Logs', icon: 'edit_note', count: MOCK_PERSONAL_LOGS.length },
                                { id: 'prescriptions', label: 'Prescriptions', icon: 'medication', count: MOCK_PRESCRIPTIONS.length }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={`
                                        whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center transition-colors
                                        ${activeTab === tab.id
                                            ? 'border-primary text-primary'
                                            : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                                        }
                                    `}
                                >
                                    <span className="material-symbols-outlined mr-2 text-lg">{tab.icon}</span>
                                    {tab.label}
                                    {tab.count !== null && (
                                        <span className={`ml-3 py-0.5 px-2.5 rounded-full text-xs font-medium inline-block
                                            ${activeTab === tab.id ? 'bg-blue-100 text-primary' : 'bg-slate-100 text-slate-900'}
                                        `}>
                                            {tab.count}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </nav>
                    </div>

                    {/* Content Area */}
                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {/* Clinical Records List */}
                        {activeTab === 'clinical' && (
                            <>
                                <div className="flex gap-4 mb-6">
                                    <div className="relative flex-grow">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <span className="material-symbols-outlined text-slate-400">search</span>
                                        </div>
                                        <input
                                            type="text"
                                            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-xl leading-5 bg-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm"
                                            placeholder="Search diagnoses, labs, doctors..."
                                        />
                                    </div>
                                </div>
                                {MOCK_CLINICAL_RECORDS.map(record => (
                                    <div 
                                        key={record.id}
                                        onClick={() => openRecord(record)}
                                        className="bg-white shadow-sm rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition-all cursor-pointer group hover:border-primary/30"
                                    >
                                        <div className="p-6">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center">
                                                    <div className={`flex-shrink-0 h-10 w-10 rounded-full ${record.bgClass} flex items-center justify-center ${record.colorClass} group-hover:scale-110 transition-transform`}>
                                                        <span className="material-symbols-outlined">{record.icon}</span>
                                                    </div>
                                                    <div className="ml-4">
                                                        <h4 className="text-lg font-medium text-slate-900 group-hover:text-primary transition-colors">{record.title}</h4>
                                                        <div className="flex flex-col sm:flex-row sm:items-center text-sm text-slate-500 mt-1">
                                                            <span>{record.provider}</span>
                                                            <span className="hidden sm:inline mx-2">•</span>
                                                            <span>{record.date}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                {record.verified && (
                                                    <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                                                        <span className="material-symbols-outlined text-xs mr-1">verified</span> Verified
                                                    </span>
                                                )}
                                            </div>
                                            <div className="mt-4 border-t border-slate-100 pt-4">
                                                <p className="text-sm text-slate-600 mb-2 line-clamp-2">
                                                    <span className="font-medium">Summary:</span> {record.summary}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </>
                        )}
                        
                        {/* Other Tabs (Personal Logs & Prescriptions) - Keeping existing structure but rendered properly */}
                        {activeTab === 'personal' && (
                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div 
                                    onClick={() => setIsWritingLog(true)}
                                    className="border-2 border-dashed border-slate-300 rounded-2xl p-6 flex flex-col items-center justify-center text-slate-500 hover:border-primary hover:text-primary hover:bg-blue-50 transition-all cursor-pointer min-h-[150px]"
                                >
                                    <span className="material-symbols-outlined text-4xl mb-2">add_circle</span>
                                    <span className="font-medium">New Daily Log</span>
                                </div>
                                {MOCK_PERSONAL_LOGS.map(log => (
                                    <div 
                                        key={log.id} 
                                        onClick={() => openLog(log)}
                                        className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 cursor-pointer hover:shadow-md transition-shadow relative overflow-hidden"
                                    >
                                        <div className={`absolute top-0 right-0 w-16 h-16 -mr-8 -mt-8 rounded-full opacity-20 ${
                                            log.mood === 'good' ? 'bg-green-500' : log.mood === 'neutral' ? 'bg-blue-500' : 'bg-red-500'
                                        }`}></div>
                                        <h4 className="font-bold text-slate-900 mb-1">{log.title}</h4>
                                        <p className="text-xs text-slate-400 mb-3">{log.date}</p>
                                        <p className="text-sm text-slate-600 line-clamp-3">{log.content}</p>
                                    </div>
                                ))}
                             </div>
                        )}

                         {activeTab === 'prescriptions' && (
                            <div className="space-y-4">
                                {MOCK_PRESCRIPTIONS.map(rx => (
                                    <div 
                                        key={rx.id}
                                        onClick={() => openPrescription(rx)}
                                        className="bg-white shadow-sm rounded-2xl border border-slate-200 p-6 flex items-center justify-between cursor-pointer hover:border-primary/50 transition-colors"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                                                <span className="material-symbols-outlined">pill</span>
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-900">{rx.medication} <span className="text-slate-400 text-sm font-normal">{rx.dosage}</span></h4>
                                                <p className="text-sm text-slate-500">{rx.frequency}</p>
                                            </div>
                                        </div>
                                        <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                                            rx.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
                                        }`}>
                                            {rx.status}
                                        </div>
                                    </div>
                                ))}
                            </div>
                         )}
                    </div>
                </div>
            </div>

            {/* Modals & Overlays */}
            
            {/* Upload Modal */}
            {isUploadOpen && (
                <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-md shadow-2xl animate-in slide-in-from-bottom-10 sm:zoom-in-95 duration-200">
                         <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-bold text-slate-900">Upload Record</h3>
                                <button onClick={closeModals} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                                    <span className="material-symbols-outlined text-slate-400">close</span>
                                </button>
                            </div>
                            <div className="space-y-4">
                                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors cursor-pointer">
                                    <span className="material-symbols-outlined text-4xl text-slate-400 mb-2">cloud_upload</span>
                                    <p className="font-medium text-slate-700">Tap to upload file</p>
                                    <p className="text-xs text-slate-400 mt-1">PDF, JPG, PNG (Max 10MB)</p>
                                </div>
                                <button className="w-full py-3 bg-primary text-white rounded-xl font-bold hover:bg-blue-700 transition-colors">
                                    Select from Device
                                </button>
                            </div>
                         </div>
                    </div>
                </div>
            )}

            {/* Share Modal */}
            {isShareOpen && (
                 <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-md shadow-2xl animate-in slide-in-from-bottom-10 sm:zoom-in-95 duration-200">
                         <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-bold text-slate-900">Share with Doctor</h3>
                                <button onClick={closeModals} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                                    <span className="material-symbols-outlined text-slate-400">close</span>
                                </button>
                            </div>
                            <p className="text-slate-500 text-sm mb-6">Generate a secure, temporary link for your healthcare provider.</p>
                            
                            <div className="bg-slate-50 p-4 rounded-xl flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-blue-600">qr_code</span>
                                    <div>
                                        <p className="font-bold text-slate-900 text-sm">QR Code Access</p>
                                        <p className="text-xs text-slate-500">Scan to view records</p>
                                    </div>
                                </div>
                                <span className="material-symbols-outlined text-slate-400">chevron_right</span>
                            </div>

                             <button className="w-full py-3 bg-primary text-white rounded-xl font-bold hover:bg-blue-700 transition-colors">
                                Generate Link
                            </button>
                         </div>
                    </div>
                </div>
            )}

            {/* Clinical Record Detail Modal */}
            {isDetailOpen && selectedRecord && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl animate-in zoom-in-95 duration-200 max-h-[85vh] flex flex-col">
                        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl">
                            <div className="flex items-center gap-3">
                                <div className={`h-10 w-10 rounded-full ${selectedRecord.bgClass} flex items-center justify-center ${selectedRecord.colorClass}`}>
                                    <span className="material-symbols-outlined">{selectedRecord.icon}</span>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">{selectedRecord.type.toUpperCase()}</h3>
                                    <p className="text-xs text-slate-500">{selectedRecord.date}</p>
                                </div>
                            </div>
                            <button onClick={closeModals} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                                <span className="material-symbols-outlined text-slate-400">close</span>
                            </button>
                        </div>
                        <div className="p-6 overflow-y-auto">
                            <h2 className="text-xl font-bold text-slate-900 mb-2">{selectedRecord.title}</h2>
                            <p className="text-sm font-medium text-slate-500 mb-6">{selectedRecord.provider}</p>
                            
                            <div className="prose prose-slate max-w-none">
                                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg mb-6">
                                    <h4 className="font-bold text-blue-900 text-sm uppercase tracking-wide mb-1">Summary</h4>
                                    <p className="text-blue-800 m-0">{selectedRecord.summary}</p>
                                </div>
                                <h4 className="font-bold text-slate-900 mb-2">Detailed Report</h4>
                                <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">{selectedRecord.details}</p>
                            </div>
                        </div>
                        <div className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl flex justify-end gap-3">
                            <button onClick={closeModals} className="px-4 py-2 text-slate-600 font-bold hover:bg-slate-200 rounded-lg transition-colors">Close</button>
                            <button className="px-4 py-2 bg-primary text-white font-bold rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">download</span> Download PDF
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Log Detail Modal */}
            {isLogOpen && selectedLog && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-slate-900">Personal Log</h3>
                            <button onClick={closeModals} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                                <span className="material-symbols-outlined text-slate-400">close</span>
                            </button>
                        </div>
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-sm text-slate-500 font-medium">{selectedLog.date}</span>
                                {selectedLog.mood && (
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                                        selectedLog.mood === 'good' ? 'bg-green-100 text-green-700' : 
                                        selectedLog.mood === 'neutral' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                                    }`}>
                                        Mood: {selectedLog.mood}
                                    </span>
                                )}
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">{selectedLog.title}</h2>
                            <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{selectedLog.content}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Prescription Detail Modal */}
            {isPrescriptionOpen && selectedPrescription && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-6 border-b border-slate-100 flex justify-between items-start">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900">{selectedPrescription.medication}</h3>
                                <p className="text-slate-500 text-lg">{selectedPrescription.dosage}</p>
                            </div>
                            <button onClick={closeModals} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                                <span className="material-symbols-outlined text-slate-400">close</span>
                            </button>
                        </div>
                        <div className="p-6 space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Frequency</label>
                                    <p className="font-medium text-slate-900">{selectedPrescription.frequency}</p>
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Status</label>
                                    <p className={`font-medium ${selectedPrescription.status === 'active' ? 'text-green-600' : 'text-slate-500'} capitalize`}>
                                        {selectedPrescription.status}
                                    </p>
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Prescribed By</label>
                                    <p className="font-medium text-slate-900">{selectedPrescription.prescribedBy}</p>
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Date</label>
                                    <p className="font-medium text-slate-900">{selectedPrescription.datePrescribed}</p>
                                </div>
                            </div>
                            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
                                <div className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-amber-500 mt-0.5">info</span>
                                    <div>
                                        <h5 className="font-bold text-amber-900 text-sm mb-1">Instructions</h5>
                                        <p className="text-amber-800 text-sm leading-relaxed">{selectedPrescription.instructions}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
