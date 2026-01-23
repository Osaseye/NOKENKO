import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const versionsList = [
    { id: 'v3.0', date: 'Today, 10:42 AM', label: 'Blood Work Results Added', isCurrent: true },
    { id: 'v2.9', date: 'Yesterday, 4:15 PM', label: 'Medication Adherence Log Updated', isCurrent: false },
    { id: 'v2.4', date: 'Oct 24, 2023', label: 'Vitals Log - Blood Pressure Update', isCurrent: false },
    { id: 'v1.0', date: 'Oct 10, 2023', label: 'Initial Profile Creation', isCurrent: false },
];

export const TwinHistoryPage = () => {
    const navigate = useNavigate();
    const [showExportModal, setShowExportModal] = useState(false);
    const [showCompareModal, setShowCompareModal] = useState(false);
    const [selectedVersions, setSelectedVersions] = useState<string[]>([]);

    const handleExport = () => {
        setShowExportModal(true);
    };

    const toggleVersionSelection = (id: string) => {
        if (selectedVersions.includes(id)) {
            setSelectedVersions(selectedVersions.filter(v => v !== id));
        } else {
            if (selectedVersions.length < 2) {
                setSelectedVersions([...selectedVersions, id]);
            }
        }
    };

    const handleProceedComparison = () => {
        navigate('/twin/compare', { state: { versions: selectedVersions } });
    };

    return (
        <div className="flex-1 w-full overflow-y-auto bg-slate-50 text-slate-900 font-display">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col py-8">
                <div className="flex flex-col w-full flex-1">
                    {/* Breadcrumbs */}
                    <div className="flex flex-wrap gap-2 px-4 pb-2 mb-4">
                        <button onClick={() => navigate('/dashboard')} className="text-slate-500 hover:text-primary transition-colors text-sm font-medium flex items-center gap-1">
                            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>home</span> Home
                        </button>
                        <span className="text-slate-400 text-sm font-medium">/</span>
                        <button onClick={() => navigate('/twin')} className="text-slate-500 hover:text-primary transition-colors text-sm font-medium">Digital Twin</button>
                        <span className="text-slate-400 text-sm font-medium">/</span>
                        <span className="text-primary text-sm font-semibold">Version History</span>
                    </div>

                    {/* Page Heading */}
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 p-4 mb-6 bg-white rounded-xl border border-slate-200 shadow-sm">
                        <div className="flex flex-col gap-2">
                            <h1 className="text-[#0f121a] text-3xl font-bold leading-tight tracking-tight">Digital Twin Version History</h1>
                            <div className="flex items-center gap-3 text-slate-500 text-sm">
                                <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded text-xs font-medium uppercase tracking-wider text-slate-600">
                                    Patient ID: #NG-8392-LKA
                                </span>
                                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                <span className="font-medium">Segun Adebayo</span>
                                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                <span className="text-secondary flex items-center gap-1 font-medium">
                                    <span className="material-symbols-outlined text-secondary" style={{ fontSize: '16px' }}>verified</span> Verified
                                </span>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <button 
                                onClick={() => setShowCompareModal(true)}
                                className="flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-white border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors shadow-sm"
                            >
                                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>compare_arrows</span>
                                <span>Compare Versions</span>
                            </button>
                            <button 
                                onClick={handleExport}
                                className="flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-primary text-white text-sm font-semibold hover:bg-blue-900 transition-all shadow-md hover:shadow-lg"
                            >
                                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>download</span>
                                <span>Export History</span>
                            </button>
                        </div>
                    </div>

                    {/* Filters & Stats Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 px-4">
                        {/* Main Content Column */}
                        <div className="flex flex-col gap-6">
                            {/* Filters */}
                            <div className="flex flex-wrap items-center justify-between gap-4 py-2 border-b border-slate-200">
                                <div className="flex gap-2">
                                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200 transition-colors">
                                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>calendar_today</span>
                                        Filter by Date
                                        <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>expand_more</span>
                                    </button>
                                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200 transition-colors">
                                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>category</span>
                                        Type
                                        <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>expand_more</span>
                                    </button>
                                </div>
                                <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">Showing all 4 versions</span>
                            </div>

                            {/* Timeline */}
                            <div className="relative pl-4">
                                {/* Vertical Line */}
                                <div className="absolute left-[34px] top-6 bottom-6 w-0.5 bg-slate-200"></div>
                                {/* Timeline Items */}
                                <div className="flex flex-col gap-8">
                                    {/* Item 1: Current */}
                                    <div className="relative group">
                                        <div className="grid grid-cols-[60px_1fr] gap-x-6">
                                            {/* Icon/Node */}
                                            <div className="flex flex-col items-center pt-1 z-10">
                                                <div className="size-10 rounded-full bg-white border-2 border-secondary flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-200">
                                                    <span className="material-symbols-outlined text-secondary" style={{ fontSize: '24px' }}>check_circle</span>
                                                </div>
                                            </div>
                                            {/* Card */}
                                            <div className="flex flex-col bg-white rounded-xl border border-secondary/30 shadow-sm hover:shadow-md transition-shadow p-5 relative overflow-hidden">
                                                <div className="absolute top-0 right-0 p-3">
                                                    <span className="bg-secondary/10 text-secondary text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">Current</span>
                                                </div>
                                                <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
                                                    <div>
                                                        <div className="flex items-center gap-3 mb-1">
                                                            <h3 className="text-[#0f121a] text-lg font-bold">v3.0</h3>
                                                            <span className="text-slate-400 text-sm font-medium flex items-center gap-1">
                                                                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>schedule</span> Today, 10:42 AM
                                                            </span>
                                                        </div>
                                                        <p className="text-slate-900 font-medium">Blood Work Results Added</p>
                                                    </div>
                                                </div>
                                                <div className="bg-slate-50 rounded-lg p-3 mb-4">
                                                    <ul className="space-y-2">
                                                        <li className="flex items-start gap-2 text-sm text-slate-600">
                                                            <span className="material-symbols-outlined text-green-500 mt-0.5" style={{ fontSize: '16px' }}>add_circle</span>
                                                            <span>New Lipid Panel results integrated from LabCorp.</span>
                                                        </li>
                                                        <li className="flex items-start gap-2 text-sm text-slate-600">
                                                            <span className="material-symbols-outlined text-blue-500 mt-0.5" style={{ fontSize: '16px' }}>update</span>
                                                            <span>Updated metabolic profile trends.</span>
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className="flex gap-3 pt-2 border-t border-slate-100">
                                                    <button className="text-primary text-sm font-semibold hover:underline flex items-center gap-1">
                                                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>visibility</span> View Snapshot
                                                    </button>
                                                    <button onClick={() => navigate('/twin/compare')} className="text-slate-500 hover:text-slate-700 text-sm font-medium flex items-center gap-1">
                                                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>compare</span> Compare
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Item 2 */}
                                    <div className="relative group">
                                        <div className="grid grid-cols-[60px_1fr] gap-x-6">
                                            <div className="flex flex-col items-center pt-1 z-10">
                                                <div className="size-10 rounded-full bg-white border-2 border-slate-300 flex items-center justify-center shadow-sm group-hover:border-primary transition-colors">
                                                    <span className="material-symbols-outlined text-slate-500 group-hover:text-primary transition-colors" style={{ fontSize: '20px' }}>medication</span>
                                                </div>
                                            </div>
                                            <div className="flex flex-col bg-white rounded-xl border border-slate-200 p-5 hover:border-primary/30 transition-colors">
                                                <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
                                                    <div>
                                                        <div className="flex items-center gap-3 mb-1">
                                                            <h3 className="text-[#0f121a] text-lg font-semibold">v2.9</h3>
                                                            <span className="text-slate-400 text-sm font-medium flex items-center gap-1">
                                                                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>schedule</span> Yesterday, 4:15 PM
                                                            </span>
                                                        </div>
                                                        <p className="text-slate-900 font-medium">Medication Adherence Log Updated</p>
                                                    </div>
                                                </div>
                                                <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                                                    Patient confirmed daily intake of Metformin. Dosage adjustment note added by Dr. Okonkwo.
                                                </p>
                                                <div className="flex gap-3 pt-2 border-t border-slate-100">
                                                    <button className="text-slate-600 hover:text-primary text-sm font-medium flex items-center gap-1 transition-colors">
                                                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>visibility</span> View Snapshot
                                                    </button>
                                                    <button className="text-slate-500 hover:text-slate-700 text-sm font-medium flex items-center gap-1">
                                                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>restore</span> Restore
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Item 3 */}
                                    <div className="relative group">
                                        <div className="grid grid-cols-[60px_1fr] gap-x-6">
                                            <div className="flex flex-col items-center pt-1 z-10">
                                                <div className="size-10 rounded-full bg-white border-2 border-slate-300 flex items-center justify-center shadow-sm group-hover:border-primary transition-colors">
                                                    <span className="material-symbols-outlined text-slate-500 group-hover:text-primary transition-colors" style={{ fontSize: '20px' }}>monitor_heart</span>
                                                </div>
                                            </div>
                                            <div className="flex flex-col bg-white rounded-xl border border-slate-200 p-5 hover:border-primary/30 transition-colors">
                                                <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
                                                    <div>
                                                        <div className="flex items-center gap-3 mb-1">
                                                            <h3 className="text-[#0f121a] text-lg font-semibold">v2.4</h3>
                                                            <span className="text-slate-400 text-sm font-medium flex items-center gap-1">
                                                                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>schedule</span> Oct 24, 2023
                                                            </span>
                                                        </div>
                                                        <p className="text-slate-900 font-medium">Vitals Log - Blood Pressure Update</p>
                                                    </div>
                                                </div>
                                                <p className="text-sm text-slate-600 mb-4">
                                                    Routine checkup data synced from wearable device. BP: 120/80 mmHg. Heart Rate: 72 bpm.
                                                </p>
                                                <div className="flex gap-3 pt-2 border-t border-slate-100">
                                                    <button className="text-slate-600 hover:text-primary text-sm font-medium flex items-center gap-1 transition-colors">
                                                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>visibility</span> View Snapshot
                                                    </button>
                                                    <button onClick={() => navigate('/twin/compare')} className="text-slate-500 hover:text-slate-700 text-sm font-medium flex items-center gap-1">
                                                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>compare</span> Compare
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Item 4: Initial */}
                                    <div className="relative group">
                                        <div className="grid grid-cols-[60px_1fr] gap-x-6">
                                            <div className="flex flex-col items-center pt-1 z-10">
                                                <div className="size-10 rounded-full bg-slate-100 border-2 border-slate-300 flex items-center justify-center shadow-sm">
                                                    <span className="material-symbols-outlined text-slate-400" style={{ fontSize: '20px' }}>flag</span>
                                                </div>
                                            </div>
                                            <div className="flex flex-col bg-slate-50 rounded-xl border border-dashed border-slate-300 p-5 opacity-80 hover:opacity-100 transition-opacity">
                                                <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
                                                    <div>
                                                        <div className="flex items-center gap-3 mb-1">
                                                            <h3 className="text-slate-600 text-lg font-semibold">v1.0</h3>
                                                            <span className="text-slate-400 text-sm font-medium flex items-center gap-1">
                                                                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>schedule</span> Oct 10, 2023
                                                            </span>
                                                        </div>
                                                        <p className="text-slate-700 font-medium">Initial Profile Creation</p>
                                                    </div>
                                                    <span className="bg-slate-200 text-slate-500 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">Archived</span>
                                                </div>
                                                <p className="text-sm text-slate-500">
                                                    Digital Twin initialized. Base demographics and historical records imported from national database.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar Summary */}
                        <div className="hidden lg:flex flex-col gap-6">
                            <div className="bg-primary rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-10">
                                    <span className="material-symbols-outlined" style={{ fontSize: '120px' }}>history</span>
                                </div>
                                <h3 className="text-lg font-bold mb-4 relative z-10">History Summary</h3>
                                <div className="flex flex-col gap-4 relative z-10">
                                    <div>
                                        <p className="text-blue-200 text-sm mb-1">Total Versions</p>
                                        <p className="text-3xl font-bold">14</p>
                                    </div>
                                    <div>
                                        <p className="text-blue-200 text-sm mb-1">Last Synced</p>
                                        <p className="text-lg font-medium">10 mins ago</p>
                                    </div>
                                    <div>
                                        <p className="text-blue-200 text-sm mb-1">Data Storage</p>
                                        <div className="w-full bg-blue-900/40 rounded-full h-2 mt-2 mb-1">
                                            <div className="bg-secondary h-2 rounded-full" style={{ width: '35%' }}></div>
                                        </div>
                                        <p className="text-xs text-blue-200">35% of 5GB used</p>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                                <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-slate-400">info</span>
                                    Quick Actions
                                </h4>
                                <ul className="space-y-3">
                                    <li>
                                        <a className="block p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors group" href="#">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-sm font-medium text-slate-700">Export All Data</span>
                                                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary" style={{ fontSize: '18px' }}>arrow_forward</span>
                                            </div>
                                            <p className="text-xs text-slate-500">Download CSV or PDF report</p>
                                        </a>
                                    </li>
                                    <li>
                                        <a className="block p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors group" href="#">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-sm font-medium text-slate-700">Audit Logs</span>
                                                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary" style={{ fontSize: '18px' }}>arrow_forward</span>
                                            </div>
                                            <p className="text-xs text-slate-500">View access history</p>
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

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
                                Your full version history report is being generated. It will be emailed to <strong>segun@example.com</strong> shortly.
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
            {/* Compare Versions Modal */}
            {showCompareModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-slate-900">Compare Versions</h3>
                            <button 
                                onClick={() => setShowCompareModal(false)}
                                className="text-slate-400 hover:text-slate-500 transition-colors"
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        
                        <p className="text-sm text-slate-500 mb-4">
                            Select exactly two versions to compare side-by-side.
                        </p>

                        <div className="flex flex-col gap-2 mb-6 max-h-[300px] overflow-y-auto">
                            {versionsList.map((version) => (
                                <div 
                                    key={version.id}
                                    onClick={() => toggleVersionSelection(version.id)}
                                    className={`
                                        flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all
                                        ${selectedVersions.includes(version.id) 
                                            ? 'bg-blue-50 border-primary ring-1 ring-primary' 
                                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100'}
                                    `}
                                >
                                    <div className="flex flex-col">
                                        <div className="flex items-center gap-2">
                                            <span className="font-semibold text-sm text-slate-700">{version.id}</span>
                                            {version.isCurrent && (
                                                <span className="text-[10px] font-bold bg-green-100 text-green-700 px-1.5 py-0.5 rounded">Current</span>
                                            )}
                                        </div>
                                        <span className="text-xs text-slate-500">{version.date}</span>
                                    </div>
                                    <div className={`
                                        w-5 h-5 rounded-full border flex items-center justify-center
                                        ${selectedVersions.includes(version.id)
                                            ? 'bg-primary border-primary text-white'
                                            : 'bg-white border-slate-300'}
                                    `}>
                                        {selectedVersions.includes(version.id) && (
                                            <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>check</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex gap-3">
                            <button 
                                onClick={() => setShowCompareModal(false)}
                                className="flex-1 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handleProceedComparison}
                                disabled={selectedVersions.length !== 2}
                                className={`
                                    flex-1 py-2.5 text-white rounded-xl font-semibold transition-all shadow-md
                                    ${selectedVersions.length === 2 
                                        ? 'bg-primary hover:bg-blue-700 hover:shadow-lg' 
                                        : 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'}
                                `}
                            >
                                Compare (2)
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
