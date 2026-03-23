import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { DigitalTwin } from '@/components/visualizations/DigitalTwin';
import { useTwin } from '@/hooks/useTwin';
import { useAuth } from '@/context/AuthContext';
import { getUserProfile } from '@/services/db/userService';
import { getUserRecords, createClinicalRecord } from '@/services/db/recordService';
import { type UserProfile, type HealthRecord } from '@/types/schema';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { getSafeDate } from '@/utils/dateFormatter';
import { systemsToMuscles } from '@/utils/twinMapper';

export const PatientDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    
    // Fetch Twin Data
    const { twin, loading: twinLoading } = useTwin(id);
    const [patientProfile, setPatientProfile] = useState<UserProfile | null>(null);
    const [records, setRecords] = useState<HealthRecord[]>([]);
    const [loadingRecords, setLoadingRecords] = useState(true);

    const [selectedRecord, setSelectedRecord] = useState<HealthRecord | null>(null);

    useEffect(() => {
        if (id) {
            getUserProfile(id).then(setPatientProfile).catch(console.error);
            getUserRecords(id).then((data) => {
                setRecords(data.records);
                setLoadingRecords(false);
            }).catch(console.error);
        }
    }, [id]);

    const [sidebarView, setSidebarView] = useState<'overview' | 'history' | 'analytics' | 'prescriptions' | 'twin-timeline'>('overview');
    const [activeTab, setActiveTab] = useState<'clinical' | 'personal'>('clinical');
    const [selectedTimelineId, setSelectedTimelineId] = useState<number | null>(null);
    const [showExportModal, setShowExportModal] = useState(false);
    const [showTwinModal, setShowTwinModal] = useState(false);

    // Derived Data
    const isClinical = activeTab === 'clinical';
    
    const displayedRecords = useMemo(() => {
        if (!records) return [];
        return records.filter(r => {
            if (activeTab === 'clinical') return r.providerId && r.providerId !== 'self-upload';
            return r.providerId === 'self-upload'; // Personal upload
        });
    }, [records, activeTab]);

    const prescriptions = useMemo(() => records.filter(r => (r as any).type === 'prescription'), [records]);

    return (
        <div className="flex-1 bg-[#f6f7f8] min-h-full font-display text-[#0e171b]">
            <div className="max-w-[1440px] mx-auto flex flex-col min-h-[calc(100vh-64px)]">
                {/* Breadcrumbs & Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 md:px-8 py-4">
                    <div className="flex items-center gap-2">
                        <Link to="/doctor/patients" className="text-[#4e7f97] text-sm font-medium hover:text-primary">Patients</Link>
                        <span className="text-[#4e7f97] text-sm font-medium">/</span>
                        <span className="text-[#0e171b] text-sm font-bold">{patientProfile?.displayName || 'Loading...'} Overview</span>
                    </div>
                    <div className="flex gap-3">
                        <Link 
                            to={`/doctor/patients/${id}/new-record`}
                            className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-9 px-4 bg-primary text-white text-xs font-bold tracking-wide hover:bg-primary/90 transition-opacity"
                        >
                            <span className="material-symbols-outlined text-sm mr-2">edit</span>
                            <span className="hidden sm:inline">New Consultation</span>
                            <span className="sm:hidden">Add</span>
                        </Link>
                        <button 
                            onClick={() => setShowExportModal(true)}
                            className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-9 px-4 bg-[#e7eff3] text-[#0e171b] text-xs font-bold hover:bg-slate-200 transition-colors"
                        >
                            <span className="material-symbols-outlined text-sm mr-2">download</span>
                            <span className="hidden sm:inline">Export Records</span>
                            <span className="sm:hidden">Export</span>
                        </button>
                    </div>
                </div>

                {/* Patient Header Section */}
                <div className="px-4 md:px-8 pb-6">
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e7eff3] flex flex-col @container">
                        <div className="flex w-full flex-col gap-6 md:flex-row md:justify-between items-start">
                            <div className="flex gap-6">
                                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-xl min-h-24 w-24 border border-slate-100" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCS7QKllUO7mPzxVgjuD_o-r7OJJaU5qyiTGh18g8D1ZEpg3XCDJFRICcUX8NDY3BbRlUr6S7kemaqIx-hM8GGo4I1N2Sgt4qmQSrt7xqkVPD6vaJSyoqJBh07psTB6oNi24R_nRCgcfklJRmigrh8T6DC1kOdDs5yg7Nd8QY7_d9Y-EQdCsJ8JhJkWIZrsn043hfYMdgJATc7C_bm12CEuytVSiMhVt63DdZKx12RUDtkD9E_DLqWdTTH03AaI7fXuX40jTYqA0fcU")' }}></div>
                                <div className="flex flex-col justify-center">
                                    <div className="flex items-center gap-3">
                                        <h1 className="text-[#0e171b] text-2xl font-bold leading-tight tracking-tight">{patientProfile?.displayName || ''}</h1>
                                        <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[10px] font-bold rounded uppercase tracking-wider border border-slate-200">Consent: Granted</span>
                                    </div>
                                    <p className="text-[#4e7f97] text-sm font-medium mt-1">
                                        ID: {id?.slice(0,8)} | 
                                        Age: {twin?.attributes?.age || '--'} | 
                                        Gender: {twin?.attributes?.gender || '--'}
                                    </p>
                                    <div className="flex items-center gap-1.5 mt-2 text-primary">
                                        <span className="material-symbols-outlined text-[18px]">verified_user</span>
                                        <p className="text-xs font-bold leading-normal">Nokenko Verified Digital Twin</p>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full md:w-auto">
                                <div className="flex flex-col gap-1 p-3 bg-[#f6f7f8] rounded-lg min-w-[100px]">
                                    <span className="text-[10px] uppercase font-bold text-[#4e7f97] tracking-wider">Blood Type</span>
                                    <span className="text-base font-bold text-[#0e171b]">{twin?.attributes?.bloodType || '--'}</span>
                                </div>
                                <div className="flex flex-col gap-1 p-3 bg-red-50 rounded-lg min-w-[100px] border border-red-100">
                                    <span className="text-[10px] uppercase font-bold text-red-600 tracking-wider">Overall Score</span>
                                    <span className="text-base font-bold text-red-700">{twin?.overallScore || '--'}</span>
                                </div>
                                <div className="flex flex-col gap-1 p-3 bg-[#f6f7f8] rounded-lg min-w-[100px]">
                                    <span className="text-[10px] uppercase font-bold text-[#4e7f97] tracking-wider">Height</span>
                                    <span className="text-base font-bold text-[#0e171b]">{twin?.attributes?.height || '--'} cm</span>
                                </div>
                                <div className="flex flex-col gap-1 p-3 bg-[#f6f7f8] rounded-lg min-w-[100px]">
                                    <span className="text-[10px] uppercase font-bold text-[#4e7f97] tracking-wider">Weight</span>
                                    <span className="text-base font-bold text-[#0e171b]">{twin?.attributes?.weight || '--'} kg</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row flex-1 px-6 md:px-8 gap-6 pb-10 h-full">
                    {/* Sidebar Navigation & Digital Twin */}
                    <aside className="w-full lg:w-72 flex flex-col gap-6 flex-shrink-0">
                        <div className="bg-white rounded-xl border border-[#e7eff3] overflow-hidden shadow-sm">
                            <div className="p-4 border-b border-slate-50 flex justify-between items-center">
                                <h3 className="text-xs font-bold text-[#4e7f97] uppercase tracking-widest">Digital Twin</h3>
                                <span className="text-[10px] text-primary bg-primary/10 px-1.5 py-0.5 rounded font-bold uppercase">v2.4 Live</span>
                            </div>
                            <div className="aspect-[3/4] bg-slate-50 relative group overflow-hidden flex items-center justify-center">
                                {/* Actual Digital Twin Component */}
                                <div className="absolute inset-0 pointer-events-none opacity-50 bg-gradient-to-b from-blue-50/50 to-transparent"></div>
                                <div className="scale-75 origin-center">
                                    <DigitalTwin 
                                        type="anterior" 
                                        gender={twin?.attributes?.gender === 'female' ? 'female' : 'male'}
                                        height={320}
                                        highlightedMuscles={systemsToMuscles(twin?.systems)}
                                    />
                                </div>

                                <div className="absolute bottom-4 left-0 right-0 p-3 bg-white/80 backdrop-blur-sm text-[10px] font-medium leading-tight text-center border-t border-slate-100">
                                    Last synced: Today, 08:42 AM
                                </div>
                            </div>
                            <div className="p-4 flex flex-col gap-2">
                                <button 
                                    onClick={() => setShowTwinModal(true)}
                                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-primary/5 text-primary text-sm font-bold hover:bg-primary/10 transition-colors"
                                >
                                    <span>Open in Full</span>
                                    <span className="material-symbols-outlined text-[18px]">open_in_full</span>
                                </button>
                                <button 
                                    onClick={() => setSidebarView('twin-timeline')}
                                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-indigo-50 text-indigo-600 text-sm font-bold hover:bg-indigo-100 transition-colors"
                                >
                                    <span>Compare History</span>
                                    <span className="material-symbols-outlined text-[18px]">history_toggle_off</span>
                                </button>
                            </div>
                        </div>
                        <nav className="flex flex-col gap-1">
                            <div 
                                onClick={() => setSidebarView('overview')}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer ${
                                    sidebarView === 'overview' 
                                    ? 'bg-primary text-white shadow-md shadow-primary/20' 
                                    : 'text-[#0e171b] hover:bg-[#e7eff3]'
                                }`}
                            >
                                <span className="material-symbols-outlined text-[22px]">dashboard</span>
                                <p className="text-sm font-bold">Overview</p>
                            </div>
                            <div 
                                onClick={() => setSidebarView('twin-timeline')}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer ${
                                    sidebarView === 'twin-timeline' 
                                    ? 'bg-primary text-white shadow-md shadow-primary/20' 
                                    : 'text-[#0e171b] hover:bg-[#e7eff3]'
                                }`}
                            >
                                <span className="material-symbols-outlined text-[22px]">accessibility_new</span>
                                <p className="text-sm font-medium">Twin Timeline</p>
                            </div>
                            <div 
                                onClick={() => setSidebarView('history')}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer ${
                                    sidebarView === 'history' 
                                    ? 'bg-primary text-white shadow-md shadow-primary/20' 
                                    : 'text-[#0e171b] hover:bg-[#e7eff3]'
                                }`}
                            >
                                <span className="material-symbols-outlined text-[22px]">history</span>
                                <p className="text-sm font-medium">Full History</p>
                            </div>
                            <div 
                                onClick={() => setSidebarView('analytics')}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer ${
                                    sidebarView === 'analytics' 
                                    ? 'bg-primary text-white shadow-md shadow-primary/20' 
                                    : 'text-[#0e171b] hover:bg-[#e7eff3]'
                                }`}
                            >
                                <span className="material-symbols-outlined text-[22px]">lab_panel</span>
                                <p className="text-sm font-medium">Lab Analytics</p>
                            </div>
                            <div 
                                onClick={() => setSidebarView('prescriptions')}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer ${
                                    sidebarView === 'prescriptions' 
                                    ? 'bg-primary text-white shadow-md shadow-primary/20' 
                                    : 'text-[#0e171b] hover:bg-[#e7eff3]'
                                }`}
                            >
                                <span className="material-symbols-outlined text-[22px]">medication</span>
                                <p className="text-sm font-medium">Prescriptions</p>
                            </div>
                        </nav>
                    </aside>

                    {/* Main Content Area: Tabs & Records */}
                    <div className="flex-1 flex flex-col bg-white rounded-xl border border-[#e7eff3] shadow-sm overflow-hidden h-[800px]">
                        {/* Tabs - Only show on Overview or if appropriate for other views */}
                        <div className="px-6 pt-2 border-b border-[#e7eff3]">
                            <div className="flex gap-8">
                                <button 
                                    onClick={() => setActiveTab('clinical')}
                                    className={`flex flex-col items-center justify-center border-b-[3px] pb-3 pt-4 transition-colors ${
                                        activeTab === 'clinical'
                                        ? 'border-primary text-primary'
                                        : 'border-transparent text-[#4e7f97] hover:text-[#0e171b]'
                                    }`}
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-[20px]">verified</span>
                                        <p className="text-sm font-bold tracking-wide">Clinical Records</p>
                                    </div>
                                </button>
                                <button 
                                    onClick={() => setActiveTab('personal')}
                                    className={`flex flex-col items-center justify-center border-b-[3px] pb-3 pt-4 transition-colors ${
                                        activeTab === 'personal'
                                        ? 'border-primary text-primary'
                                        : 'border-transparent text-[#4e7f97] hover:text-[#0e171b]'
                                    }`}
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-[20px]">person</span>
                                        <p className="text-sm font-bold tracking-wide">Personal Logs</p>
                                    </div>
                                </button>
                            </div>
                        </div>

                        {/* Record Content Controls */}
                        <div className="p-4 bg-[#f6f7f8] flex items-center justify-between gap-4">
                            <div className="flex gap-2">
                                <button className="px-3 py-1.5 bg-white border border-[#e7eff3] rounded-lg text-xs font-bold text-[#0e171b] flex items-center gap-2 hover:bg-slate-50">
                                    <span>Filter by Type</span>
                                    <span className="material-symbols-outlined text-xs">keyboard_arrow_down</span>
                                </button>
                                <button className="px-3 py-1.5 bg-white border border-[#e7eff3] rounded-lg text-xs font-bold text-[#0e171b] flex items-center gap-2 hover:bg-slate-50">
                                    <span>Date Range</span>
                                    <span className="material-symbols-outlined text-xs">calendar_month</span>
                                </button>
                            </div>
                            <p className="text-[11px] font-bold text-[#4e7f97] uppercase tracking-widest hidden sm:block">
                                Displaying {activeTab === 'clinical' ? '12 Verified' : '5 Personal'} Records
                            </p>
                        </div>

                        {/* Content Feed Container */}
                        <div className="flex-1 overflow-y-auto p-6 relative">
                            <AnimatePresence mode="wait">
                                {sidebarView === 'overview' && (
                                    <motion.div 
                                        key="overview-feed"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="space-y-6"
                                    >
                                        {/* Loading State */}
                                        {loadingRecords && (
                                            <div className="flex flex-col items-center justify-center py-12">
                                                <div className="w-8 h-8 md:w-10 md:h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4"></div>
                                                <p className="text-slate-400 text-sm">Loading records...</p>
                                            </div>
                                        )}

                                        {/* Empty State */}
                                        {!loadingRecords && displayedRecords.length === 0 && (
                                            <div className="flex flex-col gap-6 items-center justify-center py-12">
                                                <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">
                                                    {isClinical ? 'folder_off' : 'sentiment_content'}
                                                </span>
                                                <p className="text-slate-400 text-sm font-medium">
                                                    {isClinical ? 'No clinical records available.' : 'No personal logs available.'}
                                                </p>
                                            </div>
                                        )}

                                        {/* Records List */}
                                        {!loadingRecords && displayedRecords.map((record) => {
                                            const isVitals = (record as any).type === 'vitals' || record.title?.toLowerCase().includes('vital');
                                            const isLab = record.type.includes('lab');
                                            
                                            // Safe Date Formatting
                                            let dateStr = 'Unknown Date';
                                            try {
                                                const d = getSafeDate(record.date);
                                                dateStr = format(d, 'MMM d, HH:mm');
                                            } catch (e) { console.error('Date error', e); }

                                            return (
                                                <div key={record.id} onClick={() => setSelectedRecord(record)} className="cursor-pointer group">
                                                    <RecordItem 
                                                        date={dateStr}
                                                        category={record.type || 'General'}
                                                        source={record.providerId === 'self-upload' ? 'Patient Portal' : 'Clinical Entry'}
                                                        title={record.title}
                                                        description={record.description}
                                                        isPersonal={record.providerId === 'self-upload'}
                                                        iconColor={isLab ? 'purple' : isVitals ? 'amber' : 'blue'}
                                                        customContent={record.details?.vitals && (
                                                            <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                                                                {record.details.vitals.sysBP && (
                                                                    <div className="bg-slate-50 p-2 rounded border border-slate-100 group-hover:border-slate-200 transition-colors">
                                                                        <span className="text-[10px] text-slate-400 block uppercase font-bold">BP</span>
                                                                        <span className="text-sm font-bold text-slate-700">{record.details.vitals.sysBP}/{record.details.vitals.diaBP}</span>
                                                                    </div>
                                                                )}
                                                                {record.details.vitals.heartRate && (
                                                                    <div className="bg-slate-50 p-2 rounded border border-slate-100 group-hover:border-slate-200 transition-colors">
                                                                         <span className="text-[10px] text-slate-400 block uppercase font-bold">HR</span>
                                                                         <span className="text-sm font-bold text-slate-700">{record.details.vitals.heartRate} <span className="text-[10px] font-normal text-slate-400">bpm</span></span>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        )}
                                                    />
                                                </div>
                                            );
                                        })}
                                    </motion.div>
                                )}


                                {sidebarView === 'twin-timeline' && (
                                    <motion.div 
                                        key="twin-timeline"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="h-full flex flex-col"
                                    >
                                        <div className="flex items-center justify-between mb-6 sticky top-0 bg-white z-10 py-2">
                                            <h3 className="text-lg font-bold text-slate-900">Digital Twin Evolution</h3>
                                            <div className="flex bg-slate-100 p-1 rounded-lg">
                                                <button className="px-3 py-1 bg-white shadow-sm text-xs font-bold rounded-md text-slate-900">List View</button>
                                                <button className="px-3 py-1 text-xs font-bold rounded-md text-slate-500 hover:text-slate-900">Graph View</button>
                                            </div>
                                        </div>

                                        <div className="flex flex-col lg:flex-row gap-6 h-full overflow-hidden">
                                            {/* Timeline List */}
                                            <div className="flex-1 overflow-y-auto pr-2 space-y-4">
                                                {(!twin?.history || twin.history.length === 0) ? (
                                                    <div className="flex flex-col items-center justify-center h-48 text-center opacity-60">
                                                        <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">timeline</span>
                                                        <p className="text-sm font-medium text-slate-400">No timeline events recorded.</p>
                                                    </div>
                                                ) : (
                                                    twin.history.slice().reverse().map((snap: any, idx: number) => {
                                                        const dStr = snap.date?.toDate ? format(snap.date.toDate(), 'MMM d, HH:mm') : format(new Date(snap.date), 'MMM d, HH:mm');
                                                        return (
                                                            <div 
                                                                key={idx} 
                                                                onClick={() => setSelectedTimelineId(idx)}
                                                                className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedTimelineId === idx ? 'bg-primary/5 border-primary shadow-sm' : 'bg-white border-slate-200 hover:border-primary/50'}`}
                                                            >
                                                                <div className="flex justify-between items-start mb-2">
                                                                    <span className="text-xs font-bold text-slate-500">{dStr}</span>
                                                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${snap.status === 'Healthy' || snap.status === 'Normal' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                                                        {snap.status || 'Status Update'}
                                                                    </span>
                                                                </div>
                                                                <p className="text-sm font-bold text-slate-900 mb-1">{snap.changeReason || snap.event || 'Routine Sync'}</p>
                                                                
                                                                <div className="flex items-center gap-4 text-xs mt-3">
                                                                    <div className="flex flex-col">
                                                                        <span className="text-slate-400 uppercase font-bold text-[10px]">Health Score</span>
                                                                        <span className="text-lg font-bold text-slate-900">{snap.score}%</span>
                                                                    </div>
                                                                    {snap.metrics && (
                                                                         <div className="flex flex-col">
                                                                            <span className="text-slate-400 uppercase font-bold text-[10px]">Vitals Scope</span>
                                                                            <span className="font-medium text-slate-600">
                                                                                {snap.metrics.heartRate ? `HR: ${snap.metrics.heartRate}` : 'System Check'}
                                                                            </span>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        );
                                                    })
                                                )}
                                            </div>

                                            {/* Preview Panel - Only visible on larger screens within this tab */}
                                            <div className="hidden lg:flex w-1/2 bg-slate-900 rounded-xl overflow-hidden relative flex-col items-center justify-center p-6 text-white">
                                                <div className="absolute top-4 left-4 z-10">
                                                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Snapshot Preview</h5>
                                                    <p className="font-bold text-lg">
                                                        {selectedTimelineId !== null ? 'Historical View' : 'Current View'}
                                                    </p>
                                                </div>
                                                
                                                <div className="relative z-0 scale-90">
                                                   <DigitalTwin 
                                                        type="anterior" 
                                                        gender="male" 
                                                        height={400}
                                                        highlightedMuscles={[]} // Could function to highlight based on selected snapshot
                                                    />
                                                </div>

                                                <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md p-4 border-t border-white/10">
                                                    <div className="flex justify-between items-center text-xs">
                                                        <span className="text-slate-300">Analysis Mode: <span className="text-white font-bold">Standard</span></span>
                                                        <button className="flex items-center gap-1 text-primary hover:text-white transition-colors font-bold">
                                                            Select Snapshot <span className="material-symbols-outlined text-sm">touch_app</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {sidebarView === 'history' && (
                                    <motion.div 
                                        key="history"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="h-full flex flex-col p-6 overflow-y-auto"
                                    >
                                        <div className="flex items-center gap-2 mb-6">
                                            <span className="material-symbols-outlined text-primary">history_edu</span>
                                            <h3 className="text-lg font-bold text-slate-900">Full Medical History</h3>
                                        </div>
                                        
                                        <div className="space-y-4">
                                            {records.length === 0 ? (
                                                <div className="flex flex-col items-center justify-center py-12">
                                                   <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">history</span>
                                                   <p className="text-slate-400 text-sm font-medium">No history available.</p>
                                                </div>
                                            ) : (
                                                records.map((record) => {
                                                    let dStr = 'Unknown';
                                                    try {
                                                        const d = getSafeDate(record.date);
                                                        dStr = format(d, 'MMM d, yyyy HH:mm');
                                                    } catch(e) {}
                                                    
                                                    return (
                                                        <div 
                                                            key={record.id} 
                                                            onClick={() => setSelectedRecord(record)}
                                                            className="p-4 bg-white border border-slate-200 rounded-xl hover:border-primary/50 cursor-pointer transition-colors"
                                                        >
                                                            <div className="flex justify-between items-start mb-2">
                                                                <div className="flex items-center gap-2">
                                                                    <span className="text-sm font-bold text-slate-800">{record.title || 'Untitled Record'}</span>
                                                                    {record.fileUrl && <span className="material-symbols-outlined text-sm text-slate-400">attachment</span>}
                                                                </div>
                                                                <span className="text-xs text-slate-500">{dStr}</span>
                                                            </div>
                                                            <p className="text-xs text-slate-500 line-clamp-2">{record.description || 'No additional details.'}</p>
                                                            <div className="mt-2 flex gap-2">
                                                                <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[10px] uppercase font-bold rounded">
                                                                    {record.type}
                                                                </span>
                                                                <span className={`px-2 py-0.5 text-[10px] uppercase font-bold rounded ${record.providerId === 'self-upload' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>
                                                                    {record.providerId === 'self-upload' ? 'Patient Upload' : 'Clinical Entry'}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    );
                                                })
                                            )}
                                        </div>
                                    </motion.div>
                                )}

                                {sidebarView === 'analytics' && (
                                    <motion.div 
                                        key="analytics"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="h-full flex flex-col items-center justify-center gap-4 py-12"
                                    >
                                        <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">analytics</span>
                                        <p className="text-slate-400 text-sm font-medium">No analytics data available.</p>
                                    </motion.div>
                                )}

                                {sidebarView === 'prescriptions' && (
                                     <motion.div 
                                        key="prescriptions"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="h-full flex flex-col gap-4 p-6 overflow-y-auto"
                                    >
                                        <div className="flex items-center gap-2 mb-4">
                                            <span className="material-symbols-outlined text-primary">prescriptions</span>
                                            <h3 className="text-lg font-bold text-slate-900">Active Prescriptions</h3>
                                        </div>

                                        {prescriptions.length === 0 ? (
                                            <div className="flex flex-col items-center justify-center py-12">
                                                <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">medication</span>
                                                <p className="text-slate-400 text-sm font-medium">No active prescriptions found.</p>
                                            </div>
                                        ) : (
                                            prescriptions.map((rx) => (
                                                <div key={rx.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-3">
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <h4 className="font-bold text-slate-900">{rx.title || 'Medication'}</h4>
                                                            <p className="text-sm text-slate-500">{rx.description}</p>
                                                        </div>
                                                        <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-bold rounded uppercase">Active</span>
                                                    </div>
                                                    
                                                    {(rx as any)?.details?.medications && (rx as any).details.medications.length > 0 && (
                                                        <div className="border-t border-slate-50 pt-3 mt-1 space-y-2">
                                                            {(rx as any).details.medications.map((med: any, i: number) => (
                                                                <div key={i} className="flex justify-between text-sm">
                                                                    <span className="font-medium text-slate-700">{med.name} {med.dosage}</span>
                                                                    <span className="text-slate-400">{med.frequency}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                    
                                                    <div className="flex justify-between items-center text-xs text-slate-400 mt-2">
                                                        <span>Prescribed: {format(getSafeDate(rx.date), 'MMM d, yyyy')}</span>
                                                        <span className="font-medium text-primary">Refills: Available</span>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Footer Meta */}
                <footer className="mt-auto px-8 py-4 border-t border-[#e7eff3] flex justify-between items-center text-[11px] text-[#4e7f97] uppercase tracking-widest font-medium">
                    <div>Nokenko Clinical v4.2.1-stable</div>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-primary transition-colors">HIPAA Compliance</a>
                        <a href="#" className="hover:text-primary transition-colors">Data Privacy</a>
                        <a href="#" className="hover:text-primary transition-colors">Support</a>
                    </div>
                </footer>
            </div>

            {/* Export Modal */}
            <AnimatePresence>
                {showExportModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                            onClick={() => setShowExportModal(false)}
                        />
                        <motion.div 
                            initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
                            className="relative bg-white rounded-2xl shadow-xl w-full max-w-md p-6 flex flex-col gap-4"
                        >
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-bold text-slate-900">Export Patient Records</h3>
                                <button onClick={() => setShowExportModal(false)} className="text-slate-400 hover:text-slate-600">
                                    <span className="material-symbols-outlined">close</span>
                                </button>
                            </div>
                            <p className="text-slate-500 text-sm">Select the format and date range for the export.</p>
                            
                            <div className="space-y-3">
                                <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50">
                                    <input type="radio" name="exportFmt" defaultChecked className="text-primary focus:ring-primary" />
                                    <span className="material-symbols-outlined text-red-500">picture_as_pdf</span>
                                    <span className="text-sm font-bold text-slate-700">PDF Report (Clinical Summary)</span>
                                </label>
                                <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50">
                                    <input type="radio" name="exportFmt" className="text-primary focus:ring-primary" />
                                    <span className="material-symbols-outlined text-green-500">table_chart</span>
                                    <span className="text-sm font-bold text-slate-700">CSV / Excel (Raw Data)</span>
                                </label>
                            </div>

                            <div className="flex gap-3 mt-4">
                                <button onClick={() => setShowExportModal(false)} className="flex-1 py-2.5 rounded-lg border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-50">Cancel</button>
                                <button onClick={() => setShowExportModal(false)} className="flex-1 py-2.5 rounded-lg bg-primary text-white font-bold text-sm hover:bg-primary/90">Export Report</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

             {/* Twin Full View Modal */}
             <AnimatePresence>
                {showTwinModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-slate-900/90 backdrop-blur-md"
                            onClick={() => setShowTwinModal(false)}
                        />
                        <motion.div 
                            initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
                            className="relative w-full max-w-5xl h-[80vh] bg-[#0e171b] rounded-2xl shadow-2xl overflow-hidden flex"
                        >
                            <button onClick={() => setShowTwinModal(false)} className="absolute top-4 right-4 z-10 text-white/50 hover:text-white">
                                <span className="material-symbols-outlined text-3xl">close</span>
                            </button>
                            
                            <div className="flex-1 relative flex items-center justify-center bg-gradient-to-b from-slate-800 to-[#0e171b]">
                                 <DigitalTwin 
                                    type="anterior" 
                                    gender={twin?.attributes?.gender === 'female' ? 'female' : 'male'}
                                    height={600}
                                    highlightedMuscles={[]}
                                />
                                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4">
                                     <div className="bg-white/10 backdrop-blur text-white px-4 py-2 rounded-full text-sm font-bold border border-white/20">
                                        Layer: Muscular
                                     </div>
                                </div>
                            </div>
                            
                            <div className="w-80 bg-slate-900 border-l border-slate-800 p-6 flex flex-col gap-6">
                                <h3 className="text-white text-lg font-bold">Details</h3>
                                <div className="space-y-4">
                                    <div className="bg-slate-800 p-4 rounded-xl">
                                        <p className="text-slate-400 text-xs uppercase font-bold mb-1">Current Status</p>
                                        <p className={`font-bold ${(twin?.status as any) === 'Critical' || twin?.status === 'critical' ? 'text-red-400' : 'text-white'}`}>{twin?.status || 'Normal'}</p>
                                        <p className="text-slate-400 text-sm mt-2">
                                            {(twin?.status as any) === 'Critical' || twin?.status === 'critical' ? 'Immediate attention required.' : 'Patient is stable.'}
                                        </p>
                                    </div>
                                    <div className="bg-slate-800 p-4 rounded-xl">
                                        <p className="text-slate-400 text-xs uppercase font-bold mb-1">Vitals Integration</p>
                                        {twin?.metrics?.heartRate ? (
                                             <div className="flex justify-between items-center mt-2">
                                                <span className="text-white text-sm">Heart Rate</span>
                                                <span className="text-green-400 font-bold">{(twin.metrics.heartRate as any)?.value || twin.metrics.heartRate || '--'} BPM</span>
                                            </div>
                                        ) : (
                                            <p className="text-slate-500 text-sm mt-1">No recent vitals synced.</p>
                                        )}
                                         {(twin?.metrics as any)?.bloodPressure && (
                                             <div className="flex justify-between items-center mt-2">
                                                <span className="text-white text-sm">BP</span>
                                                <span className="text-green-400 font-bold">
                                                    {(twin?.metrics as any)?.bloodPressure?.systolic}/{(twin?.metrics as any)?.bloodPressure?.diastolic}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Record Details Modal */}
            <AnimatePresence>
                {selectedRecord && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                            onClick={() => setSelectedRecord(null)}
                        />
                        <motion.div 
                            initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
                            className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 flex flex-col gap-4"
                        >
                            <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900">{selectedRecord.title}</h3>
                                    <p className="text-sm text-slate-500 mt-1">
                                        {(() => {
                                            try {
                                                const d = selectedRecord.date?.toDate ? selectedRecord.date.toDate() : new Date(selectedRecord.date as any);
                                                return format(d, 'MMM d, yyyy - h:mm a');
                                            } catch(e) { return 'Date Unknown'; }
                                        })()}
                                    </p>
                                </div>
                                <button onClick={() => setSelectedRecord(null)} className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600">
                                    <span className="material-symbols-outlined">close</span>
                                </button>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-sm font-bold text-slate-900 mb-2 uppercase tracking-wide">Description</h4>
                                    <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                                        {selectedRecord.description || 'No description provided.'}
                                    </p>
                                </div>

                                {selectedRecord.details?.vitals && (
                                    <div>
                                        <h4 className="text-sm font-bold text-slate-900 mb-2 uppercase tracking-wide">Vitals Recorded</h4>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                            {Object.entries(selectedRecord.details.vitals).map(([key, value]) => (
                                                <div key={key} className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                                                    <span className="text-xs font-bold text-blue-400 uppercase">{key}</span>
                                                    <p className="text-lg font-bold text-blue-700">{value as any}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {selectedRecord.fileUrl && (
                                    <div>
                                        <h4 className="text-sm font-bold text-slate-900 mb-2 uppercase tracking-wide">Attachments</h4>
                                        <a 
                                            href={selectedRecord.fileUrl} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-primary hover:bg-primary/5 transition-all group"
                                        >
                                            <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 group-hover:text-primary">
                                                <span className="material-symbols-outlined">description</span>
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-bold text-slate-900 group-hover:text-primary">View Attached Document</p>
                                                <p className="text-xs text-slate-500">Click to open full preview</p>
                                            </div>
                                            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary">open_in_new</span>
                                        </a>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Helper Component for Content Feed Indices
const RecordItem = ({ date, category, source, title, description, code, signedBy, iconColor = 'primary', isPersonal = false, customContent }: any) => {
    
    const colorMap: any = {
        primary: 'bg-primary border-primary text-primary',
        green: 'bg-green-500 border-green-500 text-green-500',
        amber: 'bg-amber-500 border-amber-500 text-amber-500',
        purple: 'bg-purple-500 border-purple-500 text-purple-500',
        slate: 'bg-slate-500 border-slate-500 text-slate-500',
        blue: 'bg-blue-500 border-blue-500 text-blue-500'
    };

    return (
        <div className="relative pl-10">
            {/* Vertical Timeline Indicator */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-200"></div>
            <div className={`absolute left-[-4px] top-2 w-2 h-2 rounded-full border-2 border-white ring-1 ring-slate-200 ${colorMap[iconColor].split(' ')[0]}`}></div>
            
            <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-[#4e7f97]">{date}</span>
                        <span className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase bg-opacity-10 ${colorMap[iconColor].split(' ')[0]} ${colorMap[iconColor].split(' ')[2]}`}>
                            {category}
                        </span>
                    </div>
                    {source && (
                        <div className="flex items-center gap-2">
                            {!isPersonal && <span className="material-symbols-outlined text-[16px] text-primary">verified</span>}
                            <span className="text-[10px] font-bold text-[#4e7f97] uppercase tracking-wide hidden sm:inline">{source}</span>
                        </div>
                    )}
                </div>
                <div className="p-4 border border-[#e7eff3] rounded-xl hover:shadow-md transition-shadow bg-white">
                     {title && <h4 className="text-base font-bold text-[#0e171b]">{title}</h4>}
                     {description && <p className="text-sm text-[#4e7f97] mt-1">{description}</p>}
                     
                     {customContent}

                     {(code || signedBy) && (
                        <div className="mt-4 flex items-center justify-between">
                            <div className="flex gap-2">
                                {code && <span className="px-2 py-1 bg-slate-100 text-[#4e7f97] text-[10px] font-medium rounded">{code}</span>}
                            </div>
                            {signedBy && <div className="text-[11px] text-slate-400">Signed by: {signedBy}</div>}
                        </div>
                     )}
                </div>
            </div>
        </div>
    );
};

