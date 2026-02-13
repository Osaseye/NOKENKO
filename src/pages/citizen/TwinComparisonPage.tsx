import { useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { DigitalTwin } from '@/components/visualizations/DigitalTwin';
import { useTwin } from '@/hooks/useTwin';
import { format } from 'date-fns';
import { getSafeDate } from '@/utils/dateFormatter';

export const TwinComparisonPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { twin } = useTwin();

    // Versions passed as ISO strings
    const { versions } = location.state || { versions: [] };
    
    const [showExportModal, setShowExportModal] = useState(false);

    // Get the two snapshot objects from history
    const { snapshotA, snapshotB } = useMemo(() => {
        if (!twin?.history || versions.length !== 2) return { snapshotA: null, snapshotB: null };
        
        // Sort input so older one is usually left (A), newer right (B)
        const sortedIds = [...versions].sort();
        
        const findSnapshot = (targetId: string) => {
             return twin.history.find((h: any) => {
                 const d = h.date?.toDate ? h.date.toDate() : new Date(h.date);
                 return d.toISOString() === targetId;
             });
        };

        const verA = findSnapshot(sortedIds[0]);
        const verB = findSnapshot(sortedIds[1]);
        
        return { snapshotA: verA, snapshotB: verB };
    }, [twin, versions]);

    const dateA = snapshotA ? format(getSafeDate(snapshotA.date), 'MMM d, HH:mm') : '--';
    const dateB = snapshotB ? format(getSafeDate(snapshotB.date), 'MMM d, HH:mm') : '--';
    const scoreA = snapshotA?.score || 0;
    const scoreB = snapshotB?.score || 0;
    const scoreDiff = scoreB - scoreA;
    
    // Helper to generate visual highlights from system scores
    const getHighlights = (snap: any) => {
        if (!snap || !snap.systems) return [];
        const highlights = [];
        const sys = snap.systems;
        
        // Simple mapping of low system scores to body parts
        if (sys.cardiovascular < 85) highlights.push({ name: 'Heart', value: 90 - (sys.cardiovascular || 50), reason: 'Cardiovascular Stress' });
        if (sys.respiratory < 85) highlights.push({ name: 'Chest', value: 90 - (sys.respiratory || 50), reason: 'Respiratory Strain' });
        if (sys.nervous < 85) highlights.push({ name: 'Head', value: 90 - (sys.nervous || 50), reason: 'Nervous System Alert' });
        if (sys.digestive < 85) highlights.push({ name: 'Abs', value: 80 - (sys.digestive || 50), reason: 'Digestive Issue' });
        if (sys.musculoskeletal < 85) highlights.push({ name: 'Lower-Back', value: 80 - (sys.musculoskeletal || 50), reason: 'Musculoskeletal Strain' });
        
        return highlights;
    };

    const twinDataV23 = useMemo(() => getHighlights(snapshotA), [snapshotA]);
    const twinDataV24 = useMemo(() => getHighlights(snapshotB), [snapshotB]);
    
    // Metrics Comparison Helpers
    const formatValue = (val: any, unit: string) => val ? `${val} ${unit}` : '--';
    const getDiff = (valA?: number, valB?: number) => {
        if (!valA || !valB) return null;
        const d = valB - valA;
        if (d === 0) return null;
        return (
            <span className={`text-xs ml-2 font-medium ${d > 0 ? 'text-red-500' : 'text-green-600'}`}>
                {d > 0 ? '↑' : '↓'} {Math.abs(d)}
            </span>
        );
    };

    const handleExport = () => {
        setShowExportModal(true);
    };

    return (
        <div className="flex-1 w-full overflow-y-auto bg-slate-50 text-slate-900 font-display min-h-screen flex flex-col">
            {/* Top Navigation / Breadcrumbs Area */}
            <header className="w-full border-b border-slate-200 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-2">
                            <button onClick={() => navigate('/twin/history')} className="text-slate-500 hover:text-primary transition-colors flex items-center gap-1 text-sm font-medium">
                                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                                Patient History
                            </button>
                            <span className="text-slate-300">/</span>
                            <span className="text-slate-900 text-sm font-medium">Comparison</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-xs text-slate-500 font-medium bg-slate-100 px-2 py-1 rounded">Last synced: 2 mins ago</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Page Heading & Controls */}
            <div className="w-full bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div className="flex flex-col gap-1">
                            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Twin Version Comparison</h1>
                            <p className="text-slate-500 text-sm">Reviewing changes between snapshot {dateA} and {dateB}</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 bg-slate-50 p-1 rounded-lg border border-slate-200">
                                <button className="px-3 py-1.5 text-xs font-semibold rounded bg-white shadow-sm text-primary">All Changes</button>
                                <button className="px-3 py-1.5 text-xs font-medium rounded text-slate-600 hover:bg-slate-100 transition">Critical Only</button>
                            </div>
                            <button 
                                onClick={handleExport}
                                className="flex items-center justify-center gap-2 bg-primary hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm transition-colors"
                            >
                                <span className="material-symbols-outlined text-[20px]">download</span>
                                Export Report
                            </button>
                        </div>
                    </div>

                    {/* Version Header Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-8">
                        {/* Version A Header */}
                        <div className="md:col-span-5 p-4 rounded-xl bg-slate-50 border border-slate-200 relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-1 h-full bg-slate-300"></div>
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="bg-slate-200 text-slate-700 text-xs font-bold px-2 py-0.5 rounded">OLD</span>
                                        <h3 className="text-lg font-bold text-slate-900">{dateA}</h3>
                                    </div>
                                    <p className="text-sm text-slate-500">{(snapshotA as any)?.status || 'No Data'}</p>
                                </div>
                                <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
                                    <div className="flex flex-col text-right">
                                        <span className="text-xs text-slate-400 uppercase">Health Score</span>
                                        <span className="text-lg font-bold text-slate-900 leading-none">{scoreA}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Comparison Graphic / Arrow */}
                        <div className="md:col-span-2 flex items-center justify-center relative">
                            <div className="absolute inset-x-0 h-px bg-slate-200 top-1/2 -z-10 hidden md:block"></div>
                            <div className="bg-white p-2 rounded-full border border-slate-200 text-slate-400">
                                <span className="material-symbols-outlined">compare_arrows</span>
                            </div>
                        </div>

                        {/* Version B Header */}
                        <div className="md:col-span-5 p-4 rounded-xl bg-primary/5 border border-primary/20 relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded">NEW</span>
                                        <h3 className="text-lg font-bold text-slate-900">{dateB}</h3>
                                    </div>
                                    <p className="text-sm text-slate-500">{(snapshotB as any)?.status || 'No Data'}</p>
                                </div>
                                <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
                                    <div className="flex flex-col text-right">
                                        <span className="text-xs text-slate-400 uppercase">Health Score</span>
                                        <span className={`text-lg font-bold leading-none ${scoreDiff > 0 ? 'text-green-600' : scoreDiff < 0 ? 'text-red-500' : 'text-slate-900'}`}>
                                            {scoreB} 
                                            <span className="text-xs ml-1">
                                                ({scoreDiff > 0 ? '+' : ''}{scoreDiff})
                                            </span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                
                {/* 3D Model Comparison */}
                <section>
                    <div className="flex items-center gap-2 mb-4 px-1">
                        <span className="bg-blue-100 text-primary p-1.5 rounded-lg">
                            <span className="material-symbols-outlined text-sm">accessibility_new</span>
                        </span>
                        <h2 className="text-xl font-bold text-slate-900">Structural Twin Comparison</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* V2.3 Twin */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden p-4 h-[500px] flex flex-col">
                           <div className="flex justify-between items-center mb-2">
                                <h4 className="font-semibold text-slate-500 text-sm uppercase tracking-wide">Version: {dateA}</h4>
                           </div>
                           <div className="flex-grow relative">
                                <DigitalTwin type="anterior" height={400} highlightedMuscles={twinDataV23} />
                           </div>
                        </div>
                        
                        {/* V2.4 Twin */}
                         <div className="bg-white rounded-xl border border-primary/30 shadow-sm overflow-hidden p-4 h-[500px] flex flex-col relative">
                           <div className="absolute top-0 right-0 p-2 z-10">
                                <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded border border-primary/20">CURRENT SELECTION</span>
                           </div>
                           <div className="flex justify-between items-center mb-2">
                                <h4 className="font-semibold text-primary text-sm uppercase tracking-wide">Version: {dateB}</h4>
                           </div>
                           <div className="flex-grow relative">
                                <DigitalTwin type="anterior" height={400} highlightedMuscles={twinDataV24} />
                           </div>
                        </div>
                    </div>
                </section>


                {/* Section 1: Data Comparison */}
                <section>
                    <div className="flex items-center gap-2 mb-4 px-1">
                         <span className="bg-blue-100 text-primary p-1.5 rounded-lg">
                            <span className="material-symbols-outlined text-sm">analytics</span>
                        </span>
                        <h2 className="text-xl font-bold text-slate-900">Analysis & Vitals</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Vitals Overview Comparison */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                             <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                                <span className="material-symbols-outlined mr-2 text-rose-500">monitor_heart</span>
                                Vitals Metrics
                            </h3>
                            
                            <div className="space-y-6">
                                {/* Heart Rate */}
                                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-100">
                                    <div>
                                        <p className="text-xs text-slate-400 uppercase font-bold mb-1">Heart Rate</p>
                                        <p className="text-xl font-bold text-slate-900">
                                            {formatValue(snapshotA?.metrics?.heartRate, 'bpm')}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-slate-400 uppercase font-bold mb-1">Heart Rate</p>
                                        <p className="text-xl font-bold text-slate-900">
                                            {formatValue(snapshotB?.metrics?.heartRate, 'bpm')}
                                            {getDiff(snapshotA?.metrics?.heartRate, snapshotB?.metrics?.heartRate)}
                                        </p>
                                    </div>
                                </div>
                                
                                {/* BP */}
                                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-100">
                                    <div>
                                        <p className="text-xs text-slate-400 uppercase font-bold mb-1">Blood Pressure</p>
                                        <p className="text-xl font-bold text-slate-900">
                                            {snapshotA?.metrics?.systolic ? `${snapshotA.metrics.systolic}/${snapshotA.metrics.diastolic} mmHg` : '--'}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-slate-400 uppercase font-bold mb-1">Blood Pressure</p>
                                        <p className="text-xl font-bold text-slate-900">
                                            {snapshotB?.metrics?.systolic ? `${snapshotB.metrics.systolic}/${snapshotB.metrics.diastolic} mmHg` : '--'}
                                        </p>
                                    </div>
                                </div>

                                {/* Weight */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-xs text-slate-400 uppercase font-bold mb-1">Weight</p>
                                        <p className="text-xl font-bold text-slate-900">
                                            {formatValue((snapshotA?.metrics as any)?.weight, 'kg')}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-slate-400 uppercase font-bold mb-1">Weight</p>
                                        <p className="text-xl font-bold text-slate-900">
                                             {formatValue((snapshotB?.metrics as any)?.weight, 'kg')}
                                             {getDiff((snapshotA?.metrics as any)?.weight, (snapshotB?.metrics as any)?.weight)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Systems Comparison */}
                         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                                <span className="material-symbols-outlined mr-2 text-primary">accessibility_new</span>
                                Systematic Health
                            </h3>
                            
                            <div className="space-y-4">
                                {['cardiovascular', 'respiratory', 'nervous', 'digestive', 'immune'].map((sys) => {
                                    const scoreA = (snapshotA as any)?.systems?.[sys] || 0;
                                    const scoreB = (snapshotB as any)?.systems?.[sys] || 0;
                                    const diff = scoreB - scoreA;
                                    
                                    return (
                                        <div key={sys} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                            <span className="capitalize text-sm font-bold text-slate-700">{sys}</span>
                                            <div className="flex items-center gap-4">
                                                <span className="text-slate-400 text-sm">{scoreA}%</span>
                                                <span className="material-symbols-outlined text-xs text-slate-300">arrow_forward</span>
                                                <span className={`text-sm font-bold ${diff > 0 ? 'text-green-600' : diff < 0 ? 'text-red-500' : 'text-slate-700'}`}>
                                                    {scoreB}%
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 2: Split View for Medications & Diagnoses */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Diagnoses List */}
                    <section className="flex flex-col gap-4">
                        <div className="flex items-center justify-between px-1">
                            <div className="flex items-center gap-2">
                                <span className="bg-purple-100 text-purple-600 p-1.5 rounded-lg">
                                    <span className="material-symbols-outlined text-sm">diagnosis</span>
                                </span>
                                <h2 className="text-xl font-bold text-slate-900">Active Diagnoses</h2>
                            </div>
                            <div className="text-xs text-slate-400">0 changes detected</div>
                        </div>
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 flex flex-col items-center justify-center text-slate-500 h-[200px]">
                            <span className="material-symbols-outlined text-3xl mb-1 text-slate-300">check_circle</span>
                            <p className="text-sm">No diagnosis changes</p>
                        </div>
                    </section>
                    
                    {/* Medications Changes */}
                    <section className="flex flex-col gap-4">
                        <div className="flex items-center justify-between px-1">
                            <div className="flex items-center gap-2">
                                <span className="bg-teal-100 text-teal-600 p-1.5 rounded-lg">
                                    <span className="material-symbols-outlined text-sm">pill</span>
                                </span>
                                <h2 className="text-xl font-bold text-slate-900">Medication Plan</h2>
                            </div>
                            <div className="text-xs text-slate-400">0 changes detected</div>
                        </div>
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 flex flex-col items-center justify-center text-slate-500 h-[200px]">
                            <span className="material-symbols-outlined text-3xl mb-1 text-slate-300">medication</span>
                            <p className="text-sm">No medication changes</p>
                        </div>
                    </section>
                </div>
            </main>

             {/* Export Modal */}
             {showExportModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6">
                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-blue-50 text-primary rounded-full flex items-center justify-center mb-4">
                                <span className="material-symbols-outlined text-3xl">download_done</span>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Export Initiated</h3>
                            <p className="text-slate-500 text-sm mb-6">
                                The comparison report is being generated. It will be emailed to <strong>segun@example.com</strong> shortly.
                            </p>
                            <button 
                                onClick={() => setShowExportModal(false)}
                                className="w-full py-2.5 bg-primary text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
