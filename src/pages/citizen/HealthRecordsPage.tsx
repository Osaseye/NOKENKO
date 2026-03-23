import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useTwin } from '@/hooks/useTwin';
import { uploadHealthRecord, getUserRecords, getDailyLogs } from '@/services/db/recordService';
import { regenerateTwinAnalysis } from '@/services/db/twinService';
import type { HealthRecord } from '@/types/schema';
import { toast } from 'sonner';

// --- Types ---
interface ClinicalRecord {
    id: string;
    type: string; // broadened from literal union for flexibility
    title: string;
    provider: string;
    date: string;
    verified: boolean;
    summary: string;
    details: string; 
    icon: string;
    colorClass: string;
    textClass: string;
    bgClass: string;
    fileUrl?: string; // Added
}

interface PersonalLog {
    id: string;
    title: string; // derived from Check-in
    date: string;
    content: string; // notes + symptoms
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
const MOCK_PRESCRIPTIONS: Prescription[] = [];

export const HealthRecordsPage = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const { twin } = useTwin();
    
    // Data State
    const [clinicalRecords, setClinicalRecords] = useState<ClinicalRecord[]>([]);
    const [personalLogs, setPersonalLogs] = useState<PersonalLog[]>([]);
    const [isLoadingRecords, setIsLoadingRecords] = useState(true);

    // UI State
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

    // Upload Form State
    const [uploadFile, setUploadFile] = useState<File | null>(null);
    const [uploadTitle, setUploadTitle] = useState('');
    const [uploadType, setUploadType] = useState<HealthRecord['type']>('lab_result');
    const [isUploading, setIsUploading] = useState(false);

    // Fetch Records on Mount
    useEffect(() => {
        if (currentUser?.uid) {
            fetchRecords();
        }
    }, [currentUser]);

    const fetchRecords = async () => {
        if (!currentUser?.uid) return;
        setIsLoadingRecords(true);
        try {
            const [docs, logs] = await Promise.all([
                getUserRecords(currentUser.uid),
                getDailyLogs(currentUser.uid)
            ]);
            
            // Map Clinical Records
            const mappedRecords: ClinicalRecord[] = docs.records.map((doc: any) => ({
                id: doc.id,
                type: doc.type,
                title: doc.title,
                provider: doc.providerId || 'Self Upload',
                date: doc.date ? new Date(doc.date.seconds * 1000).toLocaleDateString() : 'N/A',
                verified: !!doc.providerId,
                summary: doc.aiAnalysis || 'Analysis Pending...',
                details: doc.description || '',
                icon: getIconForType(doc.type),
                colorClass: 'text-blue-600',
                textClass: 'text-blue-600',
                bgClass: 'bg-blue-100',
                fileUrl: doc.fileUrl
            }));
            setClinicalRecords(mappedRecords);

            // Map Personal Logs
            const mappedLogs: PersonalLog[] = logs.logs.map((log: any) => ({
                id: log.id,
                title: 'Daily Check-in',
                date: log.date ? new Date(log.date).toLocaleDateString() : 'N/A',
                content: `${log.mood ? `Mood: ${log.mood}\n` : ''}${log.symptoms ? `Symptoms: ${log.symptoms}\n` : ''}${log.notes || ''}`,
                mood: log.mood as any
            }));
            setPersonalLogs(mappedLogs);

        } catch (error) {
            console.error("Failed to load records", error);
            toast.error("Failed to load records");
        } finally {
            setIsLoadingRecords(false);
        }
    };

    const getIconForType = (type: string) => {
        if (type.includes('lab')) return 'science';
        if (type.includes('image') || type.includes('radiology')) return 'imagesmode';
        if (type.includes('note')) return 'description';
        return 'folder';
    };

    const handleUpload = async () => {
        if (isUploading) return;
        if (!uploadFile || !uploadTitle || !currentUser?.uid) return;
        
        setIsUploading(true);
        const toastId = toast.loading("Uploading securely...");
        try {
            await uploadHealthRecord(currentUser.uid, uploadFile, {
                title: uploadTitle,
                type: uploadType,
                twinId: twin?.id || '',
                description: 'Uploaded via Patient Portal'
            });

            // Trigger Twin Analysis
            toast.loading("Analyzing document for Digital Twin...", { id: toastId });
            await regenerateTwinAnalysis(currentUser.uid, { 
                title: uploadTitle, 
                type: uploadType, 
                description: 'Uploaded via Patient Portal' 
            }, 'record');
            
            // Reset and Refresh
            setIsUploadOpen(false);
            setUploadFile(null);
            setUploadTitle('');
            toast.success("Record uploaded & Twin updated!", { id: toastId });
            fetchRecords(); // Refresh list
        } catch (error) {
            console.error("Upload failed", error);
            toast.error("Upload failed. Please try again.", { id: toastId });
        } finally {
            setIsUploading(false);
        }
    };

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
                        Patient ID: <span className="font-mono text-primary font-medium">{currentUser?.uid ? `NK-${currentUser.uid.substring(0, 6).toUpperCase()}` : '--'}</span> • Last Updated: Today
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
                    {/* Share removed */}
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
                                    <span className="text-sm font-semibold text-slate-900">{twin?.attributes?.bloodType || '--'}</span>
                                </div>
                                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                                    <span className="text-sm text-slate-500">Height / Weight</span>
                                    <span className="text-sm font-semibold text-slate-900">
                                        {twin?.attributes?.height ? `${twin.attributes.height}cm` : '--'} / {twin?.attributes?.weight ? `${twin.attributes.weight}kg` : '--'}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                                    <span className="text-sm text-slate-500">Allergies</span>
                                    <span className="text-sm text-slate-500 italic">
                                        No allergies recorded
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
                                { id: 'clinical', label: 'Clinical Records', icon: 'medical_services', count: clinicalRecords.length },
                                { id: 'personal', label: 'Personal Logs', icon: 'edit_note', count: personalLogs.length },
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
                                {isLoadingRecords ? (
                                    <div className="flex justify-center py-12">
                                        <div className="flex flex-col items-center gap-2">
                                            <span className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></span>
                                            <span className="text-slate-400 text-sm">Loading records...</span>
                                        </div>
                                    </div>
                                ) : clinicalRecords.length > 0 ? (
                                    clinicalRecords.map(record => (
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
                                ))
                                ) : (
                                    <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 border-dashed">
                                        <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">medical_services</span>
                                        <p className="text-slate-500 font-medium">No clinical records found</p>
                                        <p className="text-sm text-slate-400">Records will appear here once added by your provider.</p>
                                    </div>
                                )}
                            </>
                        )}
                        
                        {/* Other Tabs (Personal Logs & Prescriptions) - Keeping existing structure but rendered properly */}
                        {activeTab === 'personal' && (
                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div 
                                    onClick={() => navigate('/records/new-log')}
                                    className="border-2 border-dashed border-slate-300 rounded-2xl p-6 flex flex-col items-center justify-center text-slate-500 hover:border-primary hover:text-primary hover:bg-blue-50 transition-all cursor-pointer min-h-[150px]"
                                >
                                    <span className="material-symbols-outlined text-4xl mb-2">add_circle</span>
                                    <span className="font-medium">New Daily Log</span>
                                </div>
                                {personalLogs.length > 0 ? (
                                    personalLogs.map(log => (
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
                                ))
                            ) : null}
                             </div>
                        )}

                         {activeTab === 'prescriptions' && (
                            <div className="space-y-4">
                                {MOCK_PRESCRIPTIONS.length > 0 ? (
                                    MOCK_PRESCRIPTIONS.map(rx => (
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
                                ))
                                ) : (
                                    <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 border-dashed">
                                        <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">medication</span>
                                        <p className="text-slate-500 font-medium">No prescriptions found</p>
                                    </div>
                                )}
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
                            <div className="space-y-4">
                                {/* Title Input */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Record Title</label>
                                    <input 
                                        type="text" 
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
                                        placeholder="e.g. Blood Test Results"
                                        value={uploadTitle}
                                        onChange={(e) => setUploadTitle(e.target.value)}
                                    />
                                </div>

                                {/* Type Selector */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Record Type</label>
                                    <select 
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
                                        value={uploadType}
                                        onChange={(e) => setUploadType(e.target.value as any)}
                                    >
                                        <option value="lab_result">Lab Result</option>
                                        <option value="clinical_note">Clinical Note</option>
                                        <option value="imaging">Imaging (X-Ray/Scan)</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                {/* File Dropzone */}
                                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors cursor-pointer relative">
                                    <input 
                                        type="file" 
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        onChange={(e) => {
                                            if (e.target.files && e.target.files[0]) {
                                                setUploadFile(e.target.files[0]);
                                            }
                                        }}
                                        accept=".pdf,.jpg,.jpeg,.png"
                                    />
                                    <span className="material-symbols-outlined text-4xl text-slate-400 mb-2">
                                        {uploadFile ? 'check_circle' : 'cloud_upload'}
                                    </span>
                                    <p className="font-medium text-slate-700">
                                        {uploadFile ? uploadFile.name : 'Tap to upload file'}
                                    </p>
                                    <p className="text-xs text-slate-400 mt-1">PDF, JPG, PNG (Max 10MB)</p>
                                </div>

                                <button 
                                    className="w-full py-3 bg-primary text-white rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    onClick={handleUpload}
                                    disabled={!uploadFile || !uploadTitle || isUploading}
                                >
                                    {isUploading ? (
                                        <>
                                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                            <span>Uploading...</span>
                                        </>
                                    ) : (
                                        'Upload Securely'
                                    )}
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
