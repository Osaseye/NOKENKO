import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { DigitalTwin } from '@/components/visualizations/DigitalTwin';
import { motion, AnimatePresence } from 'framer-motion';

export const PatientDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [sidebarView, setSidebarView] = useState<'overview' | 'history' | 'analytics' | 'prescriptions' | 'twin-timeline'>('overview');
    const [activeTab, setActiveTab] = useState<'clinical' | 'personal'>('clinical');
    const [selectedTimelineId, setSelectedTimelineId] = useState<number | null>(null);
    const [showExportModal, setShowExportModal] = useState(false);
    const [showTwinModal, setShowTwinModal] = useState(false);

    // Mock Data Helpers
    const isClinical = activeTab === 'clinical';

    return (
        <div className="flex-1 bg-[#f6f7f8] min-h-full font-display text-[#0e171b]">
            <div className="max-w-[1440px] mx-auto flex flex-col min-h-[calc(100vh-64px)]">
                {/* Breadcrumbs & Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 md:px-8 py-4">
                    <div className="flex items-center gap-2">
                        <Link to="/doctor/patients" className="text-[#4e7f97] text-sm font-medium hover:text-primary">Patients</Link>
                        <span className="text-[#4e7f97] text-sm font-medium">/</span>
                        <span className="text-[#0e171b] text-sm font-bold">P-8823 Overview</span>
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
                                        <h1 className="text-[#0e171b] text-2xl font-bold leading-tight tracking-tight">J. Doe (Masked)</h1>
                                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded uppercase tracking-wider border border-green-200">Consent: Active</span>
                                    </div>
                                    <p className="text-[#4e7f97] text-sm font-medium mt-1">ID: NK-991 | Age: 45y | Gender: Male</p>
                                    <div className="flex items-center gap-1.5 mt-2 text-primary">
                                        <span className="material-symbols-outlined text-[18px]">verified_user</span>
                                        <p className="text-xs font-bold leading-normal">Nokenko Verified Digital Twin</p>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full md:w-auto">
                                <div className="flex flex-col gap-1 p-3 bg-[#f6f7f8] rounded-lg min-w-[100px]">
                                    <span className="text-[10px] uppercase font-bold text-[#4e7f97] tracking-wider">Blood Type</span>
                                    <span className="text-base font-bold text-[#0e171b]">A+ Positive</span>
                                </div>
                                <div className="flex flex-col gap-1 p-3 bg-red-50 rounded-lg min-w-[100px] border border-red-100">
                                    <span className="text-[10px] uppercase font-bold text-red-600 tracking-wider">Allergies</span>
                                    <span className="text-base font-bold text-red-700">Penicillin</span>
                                </div>
                                <div className="flex flex-col gap-1 p-3 bg-[#f6f7f8] rounded-lg min-w-[100px]">
                                    <span className="text-[10px] uppercase font-bold text-[#4e7f97] tracking-wider">Height</span>
                                    <span className="text-base font-bold text-[#0e171b]">182 cm</span>
                                </div>
                                <div className="flex flex-col gap-1 p-3 bg-[#f6f7f8] rounded-lg min-w-[100px]">
                                    <span className="text-[10px] uppercase font-bold text-[#4e7f97] tracking-wider">Weight</span>
                                    <span className="text-base font-bold text-[#0e171b]">78 kg</span>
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
                                        gender="male" 
                                        height={320}
                                        highlightedMuscles={[
                                            { name: 'chest', value: 0.8 },
                                            { name: 'abs', value: 0.2 }
                                        ]}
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
                                {sidebarView === 'overview' && isClinical && (
                                    <motion.div 
                                        key="overview-clinical"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="flex flex-col gap-6"
                                    >
                                        {/* Clinical Overview Content (Existing) */}
                                        <RecordItem 
                                            date="Oct 12, 2023" category="Diagnosis" 
                                            source="St. Mary's Hospital" title="Type 2 Diabetes Mellitus"
                                            description="Confirmed via HbA1c screening. Patient presents with mild polyuria and history of family insulin resistance."
                                            code="E11.9 (ICD-10)" signedBy="Dr. Alice Vance, MD"
                                            iconColor="primary"
                                        />
                                        <RecordItem 
                                            date="Oct 10, 2023" category="Lab Results" 
                                            source="City Central Labs" title=""
                                            description=""
                                            customContent={
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <div>
                                                        <h4 className="text-xs font-bold text-[#4e7f97] uppercase tracking-widest mb-1">HbA1c Level</h4>
                                                        <p className="text-2xl font-bold text-red-600">7.2 <span className="text-sm font-medium">%</span></p>
                                                        <p className="text-[10px] text-red-400 mt-1 flex items-center gap-1">
                                                            <span className="material-symbols-outlined text-[14px]">arrow_upward</span>
                                                            Above target range (&lt; 6.5%)
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <h4 className="text-xs font-bold text-[#4e7f97] uppercase tracking-widest mb-1">Fast Plasma Glucose</h4>
                                                        <p className="text-2xl font-bold text-[#0e171b]">126 <span className="text-sm font-medium">mg/dL</span></p>
                                                        <p className="text-[10px] text-[#4e7f97] mt-1 italic">Borderline critical threshold</p>
                                                    </div>
                                                </div>
                                            }
                                            iconColor="amber"
                                        />
                                        <RecordItem 
                                            date="Oct 12, 2023" category="Prescription" 
                                            source="St. Mary's Pharmacy" title="Metformin 500mg"
                                            description="Take 1 tablet daily with evening meal."
                                            customContent={
                                                 <p className="text-[11px] font-bold text-primary mt-2">Active | 3 Refills Remaining</p>
                                            }
                                            iconColor="green"
                                        />
                                    </motion.div>
                                )}

                                {sidebarView === 'overview' && !isClinical && (
                                    <motion.div 
                                        key="overview-personal"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="flex flex-col gap-6"
                                    >
                                        <RecordItem 
                                            date="Today, 09:30 AM" category="Mood Log" 
                                            source="Patient App" title="Feeling Energetic"
                                            description="Woke up feeling well rested. Blood sugar was 110 mg/dL before breakfast."
                                            iconColor="purple"
                                            isPersonal
                                        />
                                        <RecordItem 
                                            date="Yesterday, 08:00 PM" category="Diet" 
                                            source="Patient App" title="Evening Meal"
                                            description="Grilled chicken salad, no dressing. Water."
                                            iconColor="blue"
                                            isPersonal
                                        />
                                         <RecordItem 
                                            date="Oct 23, 2023" category="Symptom" 
                                            source="Patient App" title="Mild Headache"
                                            description="Lasted about 30 mins, improved after drinking water."
                                            iconColor="slate"
                                            isPersonal
                                        />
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
                                                {[
                                                    { id: 1, date: 'Today, 10:42 AM', title: 'Current State', desc: 'Elevated BP noted. Stage 1 Hypertension markers active.', status: 'critical' },
                                                    { id: 2, date: 'Oct 12, 2023', title: 'Routine Checkup', desc: 'All vitals within normal range. Slight dehydration detected.', status: 'good' },
                                                    { id: 3, date: 'Aug 05, 2023', title: 'Post-Recovery Scan', desc: 'Inflammation in right quadriceps reduced by 85%.', status: 'warning' },
                                                    { id: 4, date: 'Jul 22, 2023', title: 'Sports Injury Report', desc: 'Acute trauma to right leg muscles. Mobility reduced.', status: 'critical' },
                                                ].map((event, idx) => (
                                                    <div 
                                                        key={event.id}
                                                        onClick={() => setSelectedTimelineId(event.id)}
                                                        className={`p-4 rounded-xl border cursor-pointer transition-all ${
                                                            selectedTimelineId === event.id || (selectedTimelineId === null && idx === 0)
                                                            ? 'bg-blue-50 border-blue-200 ring-1 ring-blue-200'
                                                            : 'bg-white border-slate-100 hover:border-slate-300'
                                                        }`}
                                                    >
                                                        <div className="flex justify-between items-start mb-2">
                                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{event.date}</span>
                                                            <span className={`w-2 h-2 rounded-full ${
                                                                event.status === 'critical' ? 'bg-red-500' : 
                                                                event.status === 'warning' ? 'bg-amber-400' : 'bg-green-500'
                                                            }`}></span>
                                                        </div>
                                                        <h4 className="font-bold text-slate-900 mb-1">{event.title}</h4>
                                                        <p className="text-xs text-slate-500 leading-relaxed">{event.desc}</p>
                                                    </div>
                                                ))}
                                                
                                                <div className="flex items-center justify-center py-4">
                                                    <div className="h-8 w-[1px] bg-slate-200"></div>
                                                </div>
                                                
                                                <div className="p-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center text-center gap-2 opacity-60">
                                                    <span className="material-symbols-outlined text-slate-400">history</span>
                                                    <p className="text-xs font-bold text-slate-500">End of Digital History (Jan 2023)</p>
                                                </div>
                                            </div>

                                            {/* Preview Panel - Only visible on larger screens within this tab */}
                                            <div className="hidden lg:flex w-1/2 bg-slate-900 rounded-xl overflow-hidden relative flex-col items-center justify-center p-6 text-white">
                                                <div className="absolute top-4 left-4 z-10">
                                                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Snapshot Preview</h5>
                                                    <p className="font-bold text-lg">
                                                        {selectedTimelineId === 3 || selectedTimelineId === 4 ? 'Muscular Integrity View' : 'Cardiovascular View'}
                                                    </p>
                                                </div>
                                                
                                                <div className="relative z-0 scale-90">
                                                   <DigitalTwin 
                                                        type="anterior" 
                                                        gender="male" 
                                                        height={400}
                                                        highlightedMuscles={
                                                            selectedTimelineId === 4 ? [{ name: 'quadriceps_right', value: 0.9 }, { name: 'calves', value: 0.4 }] :
                                                            selectedTimelineId === 3 ? [{ name: 'quadriceps_right', value: 0.3 }] :
                                                            selectedTimelineId === 2 ? [] :
                                                            [{ name: 'chest', value: 0.8 }] // Default (Today)
                                                        }
                                                    />
                                                </div>

                                                <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md p-4 border-t border-white/10">
                                                    <div className="flex justify-between items-center text-xs">
                                                        <span className="text-slate-300">Recorded by: <span className="text-white font-bold">Dr. Sarah Jenkin</span></span>
                                                        <button className="flex items-center gap-1 text-primary hover:text-white transition-colors font-bold">
                                                            Full Diagnostics <span className="material-symbols-outlined text-sm">arrow_forward</span>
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
                                        className="h-full flex flex-col"
                                    >
                                        <h3 className="text-lg font-bold text-slate-900 mb-4 sticky top-0 bg-white z-10 py-2">Full Medical History (Timeline)</h3>
                                        <div className="space-y-4">
                                            {[1,2,3,4,5,6].map((i) => (
                                                <div 
                                                    key={i} 
                                                    onClick={() => navigate(`/doctor/patients/${id}/history/${100 + i}`)}
                                                    className="flex gap-4 p-4 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer group"
                                                >
                                                    <div className="text-sm font-bold text-slate-400 w-24 flex-shrink-0">Jan {10 + i}, 2023</div>
                                                    <div className="flex-1">
                                                        <p className="font-bold text-slate-800 group-hover:text-primary transition-colors">Routine Checkup {i}</p>
                                                        <p className="text-xs text-slate-500">General Clinic • Dr. Smith</p>
                                                    </div>
                                                    <button className="text-primary text-xs font-bold bg-primary/5 px-3 py-1.5 rounded-md group-hover:bg-primary group-hover:text-white transition-all">View Record</button>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {sidebarView === 'analytics' && (
                                    <motion.div 
                                        key="analytics"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="h-full"
                                    >
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="p-4 border border-slate-200 rounded-xl">
                                                <h4 className="font-bold text-slate-700 mb-4">Glucose Trends (30 Days)</h4>
                                                <div className="h-40 bg-slate-50 rounded-lg flex items-end justify-between px-4 pb-4 gap-2">
                                                    {[40, 60, 55, 70, 45, 80, 65, 50, 60, 75].map((h, i) => (
                                                        <div key={i} className="w-full bg-primary/20 hover:bg-primary/40 transition-colors rounded-t" style={{ height: `${h}%` }}></div>
                                                    ))}
                                                </div>
                                                <div className="mt-2 flex justify-between text-[10px] text-slate-400">
                                                    <span>Oct 1</span>
                                                    <span>Oct 15</span>
                                                    <span>Oct 30</span>
                                                </div>
                                            </div>
                                             <div className="p-4 border border-slate-200 rounded-xl">
                                                <h4 className="font-bold text-slate-700 mb-4">Blood Pressure Log</h4>
                                                 <div className="space-y-3">
                                                    <div className="flex justify-between items-center text-sm">
                                                        <span className="text-slate-500">Average Sys</span>
                                                        <span className="font-bold text-slate-900">128 mmHg</span>
                                                    </div>
                                                     <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                                        <div className="w-[60%] h-full bg-green-500 rounded-full"></div>
                                                    </div>
                                                    <div className="flex justify-between items-center text-sm pt-2">
                                                        <span className="text-slate-500">Average Dia</span>
                                                        <span className="font-bold text-slate-900">82 mmHg</span>
                                                    </div>
                                                     <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                                        <div className="w-[40%] h-full bg-blue-500 rounded-full"></div>
                                                    </div>
                                                 </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {sidebarView === 'prescriptions' && (
                                     <motion.div 
                                        key="prescriptions"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="h-full"
                                    >
                                        <div className="space-y-4">
                                            <div className="p-4 border border-green-100 bg-green-50/30 rounded-xl flex items-start gap-4">
                                                <div className="w-10 h-10 bg-green-100 text-green-700 rounded-lg flex items-center justify-center flex-shrink-0">
                                                    <span className="material-symbols-outlined">pill</span>
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex justify-between">
                                                        <h4 className="font-bold text-slate-900">Metformin 500mg</h4>
                                                        <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded uppercase">Active</span>
                                                    </div>
                                                    <p className="text-sm text-slate-500 mt-1">Take 1 tablet daily with evening meal.</p>
                                                    <div className="flex gap-4 mt-3 text-xs text-slate-400 font-medium">
                                                        <span>Prescribed: Oct 12, 2023</span>
                                                        <span>Refills: 3</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="p-4 border border-slate-100 rounded-xl flex items-start gap-4 opacity-75">
                                                <div className="w-10 h-10 bg-slate-100 text-slate-500 rounded-lg flex items-center justify-center flex-shrink-0">
                                                    <span className="material-symbols-outlined">pill_off</span>
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex justify-between">
                                                        <h4 className="font-bold text-slate-700">Amoxicillin 250mg</h4>
                                                        <span className="px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold rounded uppercase">Completed</span>
                                                    </div>
                                                    <p className="text-sm text-slate-500 mt-1">Short course for infection.</p>
                                                    <div className="flex gap-4 mt-3 text-xs text-slate-400 font-medium">
                                                        <span>Ended: Aug 10, 2023</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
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
                                    gender="male" 
                                    height={600}
                                    highlightedMuscles={[
                                        { name: 'chest', value: 0.8 },
                                        { name: 'abs', value: 0.2 },
                                        { name: 'legs', value: 0.5 }
                                    ]}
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
                                        <p className="text-slate-400 text-xs uppercase font-bold mb-1">Highlight</p>
                                        <p className="text-white font-bold">Chest Area</p>
                                        <p className="text-slate-400 text-sm mt-2">Patient reported mild discomfort. ECG data from wearables indicates normal rhythm.</p>
                                    </div>
                                    <div className="bg-slate-800 p-4 rounded-xl">
                                        <p className="text-slate-400 text-xs uppercase font-bold mb-1">Vitals Integration</p>
                                        <div className="flex justify-between items-center mt-2">
                                            <span className="text-white text-sm">BPM</span>
                                            <span className="text-green-400 font-bold">72</span>
                                        </div>
                                    </div>
                                </div>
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

