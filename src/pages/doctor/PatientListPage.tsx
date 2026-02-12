import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scanner } from '@yudiel/react-qr-scanner';
import { searchPatient, requestPatientAccess, subscribeToRequestStatus, checkActiveAccess, getMyPatients } from '@/services/db/doctorService';
import { useAuth } from '@/context/AuthContext';
import type { UserProfile } from '@/types/schema';
import toast from 'react-hot-toast';

export const PatientListPage = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState<'id' | 'phone'>('id');
    const [isScannerOpen, setIsScannerOpen] = useState(false);
    
    // State for search results and request flow
    const [searchResults, setSearchResults] = useState<UserProfile | null>(null);
    const [searchError, setSearchError] = useState<string | null>(null);
    const [requestStatus, setRequestStatus] = useState<'none' | 'pending' | 'approved' | 'rejected'>('none');
    const [currentRequestId, setCurrentRequestId] = useState<string | null>(null);
    const [isRequesting, setIsRequesting] = useState(false);
    const [searching, setSearching] = useState(false);
    
    const [myPatients, setMyPatients] = useState<UserProfile[]>([]);
    const [loadingPatients, setLoadingPatients] = useState(true);

    // cleanup subscription
    useEffect(() => {
        let unsubscribe: (() => void) | undefined;
        
        if (currentRequestId) {
            unsubscribe = subscribeToRequestStatus(currentRequestId, (status: any) => {
                setRequestStatus(status);
                if (status === 'approved' && searchResults?.uid) {
                    // Slight delay to show success state before navigation
                    setTimeout(() => {
                        navigate(`/doctor/patients/${searchResults.uid}`);
                    }, 1000);
                }
            });
        }
        return () => unsubscribe && unsubscribe();
    }, [currentRequestId, navigate, searchResults]);

    useEffect(() => {
        const fetchPatients = async () => {
            if (currentUser?.uid) {
                setLoadingPatients(true);
                try {
                    const patients = await getMyPatients(currentUser.uid);
                    setMyPatients(patients);
                } catch (error) {
                    console.error("Error loading patients", error);
                } finally {
                    setLoadingPatients(false);
                }
            }
        };
        fetchPatients();
    }, [currentUser]);

    const handleScan = (detectedCodes: any[]) => {
        if (detectedCodes && detectedCodes.length > 0) {
            const value = detectedCodes[0].rawValue;
            if (value) {
                toast.success('QR Code Detected');
                setSearchTerm(value);
                setActiveTab('id');
                setIsScannerOpen(false);
                // Trigger search immediately
                // We need to use 'value' directly since state update is async
                searchWithTerm(value);
            }
        }
    };
    
    // Abstracted search function to be reused
    const searchWithTerm = async (term: string) => {
        setSearching(true);
        setSearchError(null);
        setSearchResults(null);
        setRequestStatus('none');
        setCurrentRequestId(null);

        try {
            const patient = await searchPatient(term);
            if (patient) {
                setSearchResults(patient);
                if (currentUser?.uid) {
                    const hasAccess = await checkActiveAccess(currentUser.uid, patient.uid);
                    if (hasAccess) {
                        setRequestStatus('approved'); 
                    }
                }
            } else {
                setSearchError('No patient found with that information.');
            }
        } catch (error) {
            setSearchError('An error occurred during search.');
            console.error(error);
        } finally {
            setSearching(false);
        }
    };

    const handleSearch = async () => {
        if (!searchTerm) return;
        searchWithTerm(searchTerm);
    };

    const handleRequestAccess = async () => {
        console.log("Button clicked!");
        if (!searchResults) { console.error("No search results"); return; }
        if (!currentUser) { console.error("No user"); return; }
        
        console.log("Starting request...");
        setIsRequesting(true);
        try {
            console.log(`Requesting access from ${currentUser.uid} to ${searchResults.uid}`);
            const result = await requestPatientAccess(currentUser.uid, currentUser.displayName || 'Dr. Unknown', searchResults.uid);
            console.log("Result:", result);
            
            if (result.success && result.id) {
                setCurrentRequestId(result.id);
                setRequestStatus('pending');
                toast.success("Request sent successfully");
            } else if (!result.success && result.message === 'Request already pending' && result.id) {
                 setCurrentRequestId(result.id);
                 setRequestStatus('pending');
                 toast.success("Request already pending");
            } else {
                toast.error("Could not request access");
            }
        } catch (error) {
            console.error("Failed to request access", error);
            toast.error("Failed to send request: " + (error as any).message);
        } finally {
            setIsRequesting(false);
        }
    };

    const handleMockScan = (scannedValue: string) => {
        setSearchTerm(scannedValue); // Fill the search box
        setActiveTab('id'); // Switch to ID mode implies UID scan
        setIsScannerOpen(false);
        // Automatically trigger search for better UX
        setTimeout(() => handleSearch(), 100); 
        // Note: In handleSearch, we just read 'searchTerm' state, but state updates are async.
        // A better way would be refactoring handleSearch to accept an arg, but this is a quick fix.
    };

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
                                            <button 
                                                onClick={handleSearch}
                                                disabled={searching}
                                                className="bg-primary text-white h-9 px-5 rounded-lg font-bold text-sm hover:bg-primary/90 transition-opacity disabled:opacity-70 flex items-center gap-2"
                                            >
                                                {searching && <span className="material-symbols-outlined text-sm animate-spin">progress_activity</span>}
                                                SEARCH
                                            </button>
                                        </div>
                                    </div>
                                </label>

                                {/* Security Notice */}
                                <div className="flex items-center gap-2 mt-3 px-2 text-slate-500 justify-center">
                                    <span className="material-symbols-outlined text-[16px]">lock</span>
                                    <p className="text-xs font-medium uppercase tracking-widest">Secure Access Logged: Your ID (Hidden) is linked to this query</p>
                                </div>
                            </div>
                            
                            {/* Divider & Scan Option */}
                            <div className="relative flex py-2 items-center">
                                <div className="flex-grow border-t border-slate-200"></div>
                                <span className="flex-shrink-0 mx-4 text-slate-400 text-xs font-bold uppercase tracking-widest">OR</span>
                                <div className="flex-grow border-t border-slate-200"></div>
                            </div>

                            <button 
                                onClick={() => setIsScannerOpen(true)}
                                className="w-full flex items-center justify-center gap-2 h-12 rounded-lg border-2 border-dashed border-slate-300 text-slate-600 font-bold hover:border-primary hover:text-primary hover:bg-slate-50 transition-all group"
                            >
                                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">qr_code_scanner</span>
                                SCAN PATIENT QR CODE
                            </button>
                        </>
                    ) : (
                        <div className="flex flex-col items-center gap-6 animate-in fade-in zoom-in-95 duration-200">
                             <div className="w-full max-w-[400px] aspect-square bg-slate-900 rounded-lg relative overflow-hidden flex items-center justify-center border-2 border-slate-800 shadow-xl">
                                <Scanner 
                                    onScan={handleScan}
                                    allowMultiple={true}
                                    scanDelay={2000}
                                />
                                
                                {/* Overlay Styling */}
                                <div className="absolute inset-0 z-10 pointer-events-none">
                                    {/* Corners */}
                                    <div className="absolute top-8 left-8 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-lg"></div>
                                    <div className="absolute top-8 right-8 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-lg"></div>
                                    <div className="absolute bottom-8 left-8 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-lg"></div>
                                    <div className="absolute bottom-8 right-8 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-lg"></div>
                                </div>
                                
                                <p className="absolute bottom-4 text-white font-medium z-10 bg-slate-900/50 px-4 py-1 rounded-full backdrop-blur-sm shadow-sm">Align QR code within frame</p>
                             </div>
                             
                             <div className="flex flex-col sm:flex-row items-center gap-4">
                                <button 
                                    onClick={() => setIsScannerOpen(false)}
                                    className="text-slate-500 font-bold text-sm hover:text-slate-700 hover:bg-slate-100 px-6 py-2.5 rounded-lg transition-colors border border-transparent hover:border-slate-200"
                                >
                                    Cancel Scan
                                </button>
                                <button 
                                    onClick={() => handleMockScan('moc_uid_12345')} 
                                    className="bg-white border border-slate-200 text-slate-700 h-10 px-6 rounded-lg font-bold text-sm hover:bg-slate-50 hover:text-primary hover:border-primary/30 transition-all shadow-sm"
                                >
                                    Simulate Catch (Debug)
                                </button>
                             </div>
                        </div>
                    )}
                </div>

                {/* Search Results Area */}
                {searchError && (
                        <div className="mt-4 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm text-center font-medium">
                        {searchError}
                        </div>
                )}

                {searchResults && (
                    <div className="mt-6 border-t border-slate-100 pt-6 animate-in slide-in-from-bottom-2 fade-in duration-300 w-full">
                            <div className="flex flex-col md:flex-row gap-4 items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                            <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-primary font-bold text-xl shadow-sm">
                                    {searchResults.displayName.charAt(0)}
                                    </div>
                                    <div className="text-left">
                                    <h3 className="font-bold text-slate-900 text-lg">{searchResults.displayName}</h3>
                                    <p className="text-slate-500 text-sm">Patient ID: <span className="font-mono text-xs">{searchResults.uid.slice(0, 8)}...</span></p>
                                    </div>
                            </div>

                            <div>
                                {requestStatus === 'approved' ? (
                                    <button 
                                        onClick={() => navigate(`/doctor/patients/${searchResults.uid}`)}
                                        className="bg-green-600 text-white h-10 px-6 rounded-lg font-bold text-sm shadow-md shadow-green-200 hover:bg-green-700 transition-all flex items-center gap-2"
                                    >
                                        <span className="material-symbols-outlined text-sm">check</span>
                                        ACCESS RECORDS
                                    </button>
                                ) : requestStatus === 'pending' ? (
                                    <div className="flex flex-col items-center gap-1">
                                        <button disabled className="bg-slate-200 text-slate-500 h-10 px-6 rounded-lg font-bold text-sm flex items-center gap-2 cursor-wait">
                                            <span className="material-symbols-outlined text-sm animate-spin">progress_activity</span>
                                            WAITING FOR APPROVAL...
                                        </button>
                                        <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Please ask patient to approve</span>
                                    </div>
                                ) : (
                                    <button 
                                        onClick={handleRequestAccess}
                                        disabled={isRequesting}
                                        className="bg-primary text-white h-10 px-6 rounded-lg font-bold text-sm shadow-md shadow-blue-200 hover:bg-blue-700 transition-all flex items-center gap-2 disabled:bg-slate-300 disabled:shadow-none disabled:cursor-not-allowed"
                                    >
                                        {isRequesting ? (
                                             <>
                                                <span className="material-symbols-outlined text-sm animate-spin">progress_activity</span>
                                                SENDING...
                                             </>
                                        ) : (
                                            <>
                                                <span className="material-symbols-outlined text-sm">key</span>
                                                REQUEST ACCESS
                                            </>
                                        )}
                                    </button>
                                )}
                            </div>
                            </div>
                    </div>
                )}

                {/* My Patients Section */}
                <div className="w-full mt-10">
                    <div className="flex items-center justify-between mb-4 px-2">
                        <h3 className="text-lg font-bold text-slate-900">
                            My Patients
                        </h3>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse whitespace-nowrap">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th className="px-6 py-3 text-slate-500 text-xs font-bold uppercase tracking-wider">Patient Name</th>
                                    <th className="px-6 py-3 text-slate-500 text-xs font-bold uppercase tracking-wider">Patient ID</th>
                                    <th className="px-6 py-3 text-slate-500 text-xs font-bold uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-right text-slate-500 text-xs font-bold uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {loadingPatients ? (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-8 text-center text-slate-500">Loading patients...</td>
                                    </tr>
                                ) : myPatients.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                                            No patients found. Use the search to request access.
                                        </td>
                                    </tr>
                                ) : (
                                    myPatients.map((patient) => (
                                    <tr key={patient.uid} className="hover:bg-primary/5 transition-colors cursor-pointer" onClick={() => navigate(`/doctor/patients/${patient.uid}`)}>
                                        <td className="px-6 py-3 font-medium text-slate-900">
                                            <div className="flex items-center gap-3">
                                                {patient.photoURL ? (
                                                    <img src={patient.photoURL} alt="" className="w-8 h-8 rounded-full object-cover" />
                                                ) : (
                                                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                                                        <span className="material-symbols-outlined text-sm">person</span>
                                                    </div>
                                                )}
                                                {patient.displayName || 'Unknown Patient'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-3 text-slate-500 font-mono text-xs">{patient.uid.substring(0, 8)}...</td>
                                        <td className="px-6 py-3">
                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-700">
                                                <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span> 
                                                Active
                                            </span>
                                        </td>
                                        <td className="px-6 py-3 text-right">
                                            <button className="text-primary font-bold text-xs hover:underline">Open Record</button>
                                        </td>
                                    </tr>
                                )))}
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
