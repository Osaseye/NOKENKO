import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTwin } from '@/hooks/useTwin';
import { useAuth } from '@/context/AuthContext';
import { format } from 'date-fns';
import { getSafeDate } from '@/utils/dateFormatter';

export const TwinHistoryPage = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const { twin, loading } = useTwin();
    const [showExportModal, setShowExportModal] = useState(false);
    const [showCompareModal, setShowCompareModal] = useState(false);
    const [selectedVersions, setSelectedVersions] = useState<string[]>([]); // Storing ISO dates as IDs
    
    // Filters
    const [sortDesc, setSortDesc] = useState(true);
    const [filterType, setFilterType] = useState<string>('All');

    // Transform Twin History into proper schema
    // History entries: { date, score, status, event }
    const versionsList = useMemo(() => {
        if (!twin) return [];
        
        let history: any[] = twin.history || [];
        
        // If no history exists but twin exists, show the initial creation as a version
        if (history.length === 0 && twin.createdAt) {
             const createdDate = getSafeDate(twin.createdAt);
             history = [{
                date: createdDate,
                score: twin.overallScore || 0,
                status: twin.status || 'Normal',
                event: 'Initial Digital Twin Creation',
                isCurrent: true
             }];
        }

        const mapped = history.map((entry: any, index: number) => {
            // Handle both Firestore Timestamp and standard Date/string formats
            const dateObj = entry.date?.toDate ? entry.date.toDate() : new Date(entry.date);
            
            return {
                id: dateObj.toISOString(),
                dateObj: dateObj, // Keep original object for sorting
                date: format(dateObj, 'MMM d, yyyy HH:mm'),
                label: entry.event || 'System Update',
                score: entry.score,
                status: entry.status,
                isCurrent: entry.isCurrent || index === history.length - 1
            };
        });

        // Apply Filters
        let filtered = mapped;
        if (filterType !== 'All') {
            filtered = filtered.filter(v => v.label.includes(filterType)); // Simple text match for now
        }

        // Apply Sort
        return filtered.sort((a, b) => {
            return sortDesc 
                ? b.dateObj.getTime() - a.dateObj.getTime()
                : a.dateObj.getTime() - b.dateObj.getTime();
        });
    }, [twin, sortDesc, filterType]);

    const toggleSort = () => setSortDesc(!sortDesc);
    const cycleFilterType = () => {
        const types = ['All', 'System Update', 'Initial', 'Medical'];
        const nextIdx = (types.indexOf(filterType) + 1) % types.length;
        setFilterType(types[nextIdx]);
    };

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
                                    Patient ID: {currentUser?.uid ? `NK-${currentUser.uid.substring(0, 6).toUpperCase()}` : '--'}
                                </span>
                                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                <span className="font-medium">{currentUser?.displayName || '--'}</span>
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
                                    <button 
                                        onClick={toggleSort}
                                        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200 transition-colors"
                                    >
                                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>calendar_today</span>
                                        {sortDesc ? 'Newest First' : 'Oldest First'}
                                        <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                                            {sortDesc ? 'arrow_downward' : 'arrow_upward'}
                                        </span>
                                    </button>
                                    <button 
                                        onClick={cycleFilterType}
                                        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200 transition-colors"
                                    >
                                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>category</span>
                                        Type: {filterType}
                                        <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>expand_more</span>
                                    </button>
                                </div>
                                <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">Showing {versionsList.length} versions</span>
                            </div>

                            {/* Timeline */}
                            <div className="relative pl-4 min-h-[300px] flex flex-col items-start gap-4 text-slate-500">
                                 {loading ? (
                                    <p>Loading History...</p>
                                 ) : versionsList.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center w-full py-12">
                                        <span className="material-symbols-outlined text-4xl mb-2 text-slate-300">history</span>
                                        <p className="font-medium">No version history available</p>
                                        <p className="text-sm">Digital twin snapshots will appear here.</p>
                                    </div>
                                 ) : (
                                    versionsList.map((v) => (
                                        <div key={v.id} className="w-full bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <span className="font-bold text-slate-900">{v.label}</span>
                                                    {v.isCurrent && <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded font-bold">LATEST</span>}
                                                </div>
                                                <div className="text-xs text-slate-500 mt-1">{v.date}</div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="text-right">
                                                    <div className="text-xs text-slate-400">Score</div>
                                                    <div className="font-bold text-lg text-slate-900">{v.score}</div>
                                                </div>
                                                <div className="text-right px-4 border-l border-slate-100">
                                                    <div className="text-xs text-slate-400">Status</div>
                                                    <div className={`font-medium ${
                                                        v.status === 'Normal' ? 'text-green-600' : 'text-amber-600'
                                                    }`}>{v.status}</div>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                 )}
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
                                        <p className="text-3xl font-bold">{versionsList.length}</p>
                                    </div>
                                    <div>
                                        <p className="text-blue-200 text-sm mb-1">Last Synced</p>
                                        <p className="text-lg font-medium">{versionsList[0]?.date || '--'}</p>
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
                                            <span className="font-semibold text-sm text-slate-700">{version.date}</span>
                                            {version.isCurrent && (
                                                <span className="text-[10px] font-bold bg-green-100 text-green-700 px-1.5 py-0.5 rounded">Current</span>
                                            )}
                                        </div>
                                        <span className="text-xs text-slate-500">{version.label}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                         <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                                            version.status === 'Normal' ? 'bg-green-100 text-green-700' : 
                                            version.status === 'Attention' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                                         }`}>
                                            {version.score}
                                         </span>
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
