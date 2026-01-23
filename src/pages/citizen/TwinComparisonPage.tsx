import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { DigitalTwin } from '@/components/visualizations/DigitalTwin';

export const TwinComparisonPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { versions } = location.state || { versions: ['v2.3', 'v2.4'] };
    const [versionA, versionB] = versions.length === 2 ? versions : ['v2.3', 'v2.4'];
    
    const [showExportModal, setShowExportModal] = useState(false);

    // Mock data for twins
    const twinDataV23: { name: string; value: number }[] = [
        // v2.3 data (older)
    ];
    
    const twinDataV24 = [
        // v2.4 data (newer/current) - maybe highlighted heart
        { name: 'pectoralis-major', value: 2 } 
    ];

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
                            <p className="text-slate-500 text-sm">Reviewing changes between snapshot {versionA} and {versionB}</p>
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
                                        <h3 className="text-lg font-bold text-slate-900">Version 2.3</h3>
                                    </div>
                                    <p className="text-sm text-slate-500">Oct 12, 2023 • 09:42 AM</p>
                                </div>
                                <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
                                    <div className="flex flex-col">
                                        <span className="text-xs font-semibold text-slate-900 leading-none">Dr. A. Okafor</span>
                                        <span className="text-[10px] text-green-600 flex items-center gap-0.5 leading-none mt-0.5">
                                            <span className="material-symbols-outlined text-[10px]">verified</span> Verified
                                        </span>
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
                                        <h3 className="text-lg font-bold text-slate-900">Version 2.4</h3>
                                    </div>
                                    <p className="text-sm text-slate-500">Nov 02, 2023 • 02:15 PM</p>
                                </div>
                                <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
                                    <div className="flex flex-col">
                                        <span className="text-xs font-semibold text-slate-900 leading-none">Dr. B. Adebayo</span>
                                        <span className="text-[10px] text-green-600 flex items-center gap-0.5 leading-none mt-0.5">
                                            <span className="material-symbols-outlined text-[10px]">verified</span> Verified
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
                                <h4 className="font-semibold text-slate-500 text-sm uppercase tracking-wide">Version {versionA} Model</h4>
                           </div>
                           <div className="flex-grow relative">
                                <DigitalTwin type="anterior" height={400} highlightedMuscles={twinDataV23} />
                           </div>
                        </div>
                        
                        {/* V2.4 Twin */}
                         <div className="bg-white rounded-xl border border-primary/30 shadow-sm overflow-hidden p-4 h-[500px] flex flex-col relative">
                           <div className="absolute top-0 right-0 p-2 z-10">
                                <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded border border-primary/20">Active</span>
                           </div>
                           <div className="flex justify-between items-center mb-2">
                                <h4 className="font-semibold text-primary text-sm uppercase tracking-wide">Version {versionB} Model</h4>
                           </div>
                           <div className="flex-grow relative">
                                <DigitalTwin type="anterior" height={400} highlightedMuscles={twinDataV24} />
                           </div>
                        </div>
                    </div>
                </section>

                {/* Section 1: Vitals Comparison */}
                <section>
                    <div className="flex items-center gap-2 mb-4 px-1">
                        <span className="bg-blue-100 text-primary p-1.5 rounded-lg">
                            <span className="material-symbols-outlined text-sm">cardiology</span>
                        </span>
                        <h2 className="text-xl font-bold text-slate-900">Vitals Overview</h2>
                    </div>
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                        {/* Table Header */}
                        <div className="grid grid-cols-12 bg-slate-50 text-xs font-semibold uppercase text-slate-500 border-b border-slate-200 py-3 px-6">
                            <div className="col-span-3">Metric</div>
                            <div className="col-span-4 pl-4">{versionA} Value</div>
                            <div className="col-span-4 pl-4">{versionB} Value</div>
                            <div className="col-span-1 text-right">Status</div>
                        </div>
                        {/* Row 1: Blood Pressure */}
                        <div className="grid grid-cols-12 py-4 px-6 border-b border-slate-100 hover:bg-slate-50 transition-colors items-center">
                            <div className="col-span-3 font-medium text-slate-700">Blood Pressure</div>
                            <div className="col-span-4 pl-4 text-slate-500 font-mono">120/80 mmHg</div>
                            <div className="col-span-4 pl-4 font-mono font-medium text-slate-900 flex items-center gap-2">
                                118/79 mmHg
                                <span className="text-xs text-green-600 bg-green-50 px-1.5 py-0.5 rounded border border-green-100">-2/-1</span>
                            </div>
                            <div className="col-span-1 flex justify-end">
                                <span className="flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                                    <span className="material-symbols-outlined text-sm">trending_down</span> Improved
                                </span>
                            </div>
                        </div>
                        {/* Row 2: Weight */}
                        <div className="grid grid-cols-12 py-4 px-6 border-b border-slate-100 hover:bg-slate-50 transition-colors items-center">
                            <div className="col-span-3 font-medium text-slate-700">Body Weight</div>
                            <div className="col-span-4 pl-4 text-slate-500 font-mono">75.0 kg</div>
                            <div className="col-span-4 pl-4 font-mono font-medium text-slate-900 flex items-center gap-2">
                                74.5 kg
                                <span className="text-xs text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">-0.5</span>
                            </div>
                            <div className="col-span-1 flex justify-end">
                                <span className="flex items-center gap-1 text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                                    <span className="material-symbols-outlined text-sm">remove</span> Stable
                                </span>
                            </div>
                        </div>
                        {/* Row 3: Heart Rate (Slight Warning) */}
                        <div className="grid grid-cols-12 py-4 px-6 border-b border-slate-100 hover:bg-slate-50 transition-colors items-center bg-orange-50/30">
                            <div className="col-span-3 font-medium text-slate-700 flex items-center gap-2">
                                Heart Rate (Resting)
                            </div>
                            <div className="col-span-4 pl-4 text-slate-500 font-mono">72 bpm</div>
                            <div className="col-span-4 pl-4 font-mono font-medium text-slate-900 flex items-center gap-2">
                                88 bpm
                                <span className="text-xs text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded border border-orange-100">+16</span>
                            </div>
                            <div className="col-span-1 flex justify-end">
                                <span className="flex items-center gap-1 text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-full">
                                    <span className="material-symbols-outlined text-sm">trending_up</span> Elevated
                                </span>
                            </div>
                        </div>
                        {/* Row 4: Oxygen Saturation */}
                        <div className="grid grid-cols-12 py-4 px-6 hover:bg-slate-50 transition-colors items-center">
                            <div className="col-span-3 font-medium text-slate-700">Oxygen Saturation</div>
                            <div className="col-span-4 pl-4 text-slate-500 font-mono">98%</div>
                            <div className="col-span-4 pl-4 font-mono font-medium text-slate-900">
                                98%
                            </div>
                            <div className="col-span-1 flex justify-end">
                                <span className="flex items-center gap-1 text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                                    <span className="material-symbols-outlined text-sm">check</span> Match
                                </span>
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
                            <div className="text-xs text-slate-400">1 change detected</div>
                        </div>
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3">
                            {/* Diagnosis Item: Unchanged */}
                            <div className="flex items-center p-3 rounded-lg border border-slate-100 bg-slate-50 opacity-60">
                                <div className="w-10 flex-shrink-0 flex justify-center text-slate-400">
                                    <span className="material-symbols-outlined">drag_handle</span>
                                </div>
                                <div className="flex-grow">
                                    <h4 className="font-semibold text-slate-700">Type 2 Diabetes Mellitus</h4>
                                    <p className="text-xs text-slate-500">ICD-10: E11.9</p>
                                </div>
                                <span className="text-xs font-medium text-slate-500 px-2 py-1 rounded bg-slate-200">Unchanged</span>
                            </div>
                            {/* Diagnosis Item: Removed */}
                            <div className="flex items-center p-3 rounded-lg border border-red-100 bg-red-50/50">
                                <div className="w-10 flex-shrink-0 flex justify-center text-red-500">
                                    <span className="material-symbols-outlined">remove_circle</span>
                                </div>
                                <div className="flex-grow">
                                    <h4 className="font-semibold text-slate-700 line-through decoration-red-400">Acute Bronchitis</h4>
                                    <p className="text-xs text-slate-500">ICD-10: J20.9</p>
                                </div>
                                <span className="text-xs font-medium text-red-600 bg-red-100 px-2 py-1 rounded">Resolved in v2.4</span>
                            </div>
                            {/* Diagnosis Item: New */}
                            <div className="flex items-center p-3 rounded-lg border border-green-100 bg-green-50/50">
                                <div className="w-10 flex-shrink-0 flex justify-center text-green-500">
                                    <span className="material-symbols-outlined">add_circle</span>
                                </div>
                                <div className="flex-grow">
                                    <h4 className="font-semibold text-slate-900">Mild Hypertension</h4>
                                    <p className="text-xs text-slate-500">ICD-10: I10</p>
                                </div>
                                <span className="text-xs font-medium text-green-700 bg-green-100 px-2 py-1 rounded">Added in v2.4</span>
                            </div>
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
                            <div className="text-xs text-slate-400">2 changes detected</div>
                        </div>
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                            <div className="grid grid-cols-2 bg-slate-50 border-b border-slate-200">
                                <div className="p-2 text-center text-xs font-bold text-slate-500 uppercase tracking-wider border-r border-slate-200">{versionA}</div>
                                <div className="p-2 text-center text-xs font-bold text-primary uppercase tracking-wider">{versionB}</div>
                            </div>
                            {/* Med Comparison Row 1: Modified */}
                            <div className="grid grid-cols-2 border-b border-slate-100 group hover:bg-slate-50 transition-colors">
                                <div className="p-4 border-r border-slate-200 flex flex-col justify-center">
                                    <p className="text-sm font-medium text-slate-600">Metformin</p>
                                    <p className="text-xs text-slate-400">500mg • Once daily</p>
                                </div>
                                <div className="p-4 relative bg-blue-50/30">
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 bg-white rounded-full border border-slate-200 flex items-center justify-center z-10">
                                        <span className="material-symbols-outlined text-[12px] text-blue-500">edit</span>
                                    </div>
                                    <p className="text-sm font-bold text-slate-900">Metformin</p>
                                    <div className="flex items-center gap-2 mt-0.5">
                                        <p className="text-xs font-medium text-blue-600">850mg • Twice daily</p>
                                    </div>
                                </div>
                            </div>
                            {/* Med Comparison Row 2: Discontinued */}
                            <div className="grid grid-cols-2 border-b border-slate-100 group hover:bg-slate-50 transition-colors">
                                <div className="p-4 border-r border-slate-200 flex flex-col justify-center">
                                    <p className="text-sm font-medium text-slate-600">Amoxicillin</p>
                                    <p className="text-xs text-slate-400">500mg • Every 8 hours</p>
                                </div>
                                <div className="p-4 relative bg-slate-50 flex items-center">
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 bg-white rounded-full border border-slate-200 flex items-center justify-center z-10">
                                        <span className="material-symbols-outlined text-[12px] text-slate-400 py-4">close</span>
                                    </div>
                                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 border border-slate-200 rounded px-2 py-1 bg-white">
                                        Discontinued
                                    </span>
                                </div>
                            </div>
                            {/* Med Comparison Row 3: New */}
                            <div className="grid grid-cols-2 group hover:bg-slate-50 transition-colors">
                                <div className="p-4 border-r border-slate-200 flex items-center justify-center bg-slate-50/50">
                                    <span className="text-xs text-slate-400 italic">-- Not Prescribed --</span>
                                </div>
                                <div className="p-4 relative bg-green-50/20">
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 bg-white rounded-full border border-slate-200 flex items-center justify-center z-10">
                                        <span className="material-symbols-outlined text-[12px] text-green-500">add</span>
                                    </div>
                                    <p className="text-sm font-bold text-slate-900">Lisinopril</p>
                                    <p className="text-xs text-slate-500">10mg • Once daily</p>
                                    <span className="inline-block mt-1 text-[10px] font-medium text-green-700 bg-green-100 px-1.5 py-0.5 rounded">New Prescription</span>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
                {/* Section 3: Lab Results Table (Full Width) */}
                <section className="pb-12">
                    <div className="flex items-center gap-2 mb-4 px-1">
                        <span className="bg-indigo-100 text-indigo-600 p-1.5 rounded-lg">
                            <span className="material-symbols-outlined text-sm">science</span>
                        </span>
                        <h2 className="text-xl font-bold text-slate-900">Hematology & Biochemistry</h2>
                    </div>
                    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                                <tr>
                                    <th className="px-6 py-4 font-semibold w-1/4" scope="col">Test Name</th>
                                    <th className="px-6 py-4 font-semibold w-1/5" scope="col">Range</th>
                                    <th className="px-6 py-4 font-semibold w-1/5 text-slate-400" scope="col">{versionA} Result</th>
                                    <th className="px-6 py-4 font-semibold w-1/5 text-primary" scope="col">{versionB} Result</th>
                                    <th className="px-6 py-4 font-semibold w-1/6 text-right" scope="col">Difference</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {/* Lab Row 1 */}
                                <tr className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-900">Hemoglobin (Hb)</td>
                                    <td className="px-6 py-4 text-slate-500 text-xs">13.5 - 17.5 g/dL</td>
                                    <td className="px-6 py-4 text-slate-500 font-mono">14.2</td>
                                    <td className="px-6 py-4 font-mono font-bold text-slate-900">14.1</td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="text-slate-400 text-xs">-0.1</span>
                                    </td>
                                </tr>
                                {/* Lab Row 2 (Improved) */}
                                <tr className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-900">Fasting Glucose</td>
                                    <td className="px-6 py-4 text-slate-500 text-xs">70 - 100 mg/dL</td>
                                    <td className="px-6 py-4 text-slate-500 font-mono">95</td>
                                    <td className="px-6 py-4 font-mono font-bold text-slate-900">92</td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="text-green-600 text-xs font-medium bg-green-50 px-2 py-1 rounded">-3 mg/dL</span>
                                    </td>
                                </tr>
                                {/* Lab Row 3 (Significant Change) */}
                                <tr className="hover:bg-slate-50 transition-colors bg-orange-50/20">
                                    <td className="px-6 py-4 font-medium text-slate-900">Total Cholesterol</td>
                                    <td className="px-6 py-4 text-slate-500 text-xs">&lt; 200 mg/dL</td>
                                    <td className="px-6 py-4 text-slate-500 font-mono">190</td>
                                    <td className="px-6 py-4 font-mono font-bold text-slate-900">185</td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="text-green-600 text-xs font-medium bg-green-50 px-2 py-1 rounded flex items-center justify-end gap-1">
                                            <span className="material-symbols-outlined text-[14px]">arrow_downward</span> Improved
                                        </span>
                                    </td>
                                </tr>
                                {/* Lab Row 4 */}
                                <tr className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-900">Creatinine</td>
                                    <td className="px-6 py-4 text-slate-500 text-xs">0.7 - 1.3 mg/dL</td>
                                    <td className="px-6 py-4 text-slate-500 font-mono">0.9</td>
                                    <td className="px-6 py-4 font-mono font-bold text-slate-900">0.9</td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="text-slate-400 text-xs">No Change</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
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
