import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchPatient, checkActiveAccess, getMyPatients } from '@/services/db/doctorService';
import { useAuth } from '@/context/AuthContext';
import type { UserProfile } from '@/types/schema';
import { toast } from 'sonner';

export const PatientListPage = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState<'id' | 'phone'>('id');
    
    // State for search results and request flow
    const [searchResults, setSearchResults] = useState<UserProfile | null>(null);
    const [searchError, setSearchError] = useState<string | null>(null);
    const [hasAccess, setHasAccess] = useState<boolean>(false);
    
    const [searching, setSearching] = useState(false);
    
    const [myPatients, setMyPatients] = useState<UserProfile[]>([]);
    const [loadingPatients, setLoadingPatients] = useState(true);

    useEffect(() => {
        const fetchPatients = async () => {
            if (currentUser?.uid) {
                setLoadingPatients(true);
                try {
                    const patients = await getMyPatients(currentUser.uid);
                    setMyPatients(patients.patients);
                } catch (error) {
                    console.error("Error loading patients", error);
                } finally {
                    setLoadingPatients(false);
                }
            }
        };
        fetchPatients();
    }, [currentUser]);

    // Abstracted search function to be reused
    const searchWithTerm = async (term: string) => {
        setSearching(true);
        setSearchError(null);
        setSearchResults(null);
        setHasAccess(false);

        try {
            const patient = await searchPatient(term);
            if (patient) {
                setSearchResults(patient);
                if (currentUser?.uid) {
                    const active = await checkActiveAccess(currentUser.uid, patient.uid);
                    setHasAccess(active);
                    if (!active) {
                        toast.error('You do not have access to this patient. Please contact a Hospital Admin to delegate access.');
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

    return (
        <div className="flex-1 min-h-full flex flex-col items-center p-4 md:p-6 pb-24 md:pb-6">
            <div className="w-full max-w-5xl flex flex-col items-center">
                {/* Headline */}
                <h1 className="text-slate-900 tracking-tight text-3xl font-bold leading-tight text-center pb-2 pt-6">
                    Patient Search & Access
                </h1>
                <p className="text-slate-500 text-center text-base mb-8">Securely access digital twin records for your delegated patients</p>
                
                {/* Search Container */}
                <div className="w-full bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col gap-6 transition-all duration-300">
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
                        </>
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
                                {hasAccess ? (
                                    <button 
                                        onClick={() => navigate(`/doctor/patients/${searchResults.uid}`)}
                                        className="bg-green-600 text-white h-10 px-6 rounded-lg font-bold text-sm shadow-md shadow-green-200 hover:bg-green-700 transition-all flex items-center gap-2"
                                    >
                                        <span className="material-symbols-outlined text-sm">check</span>
                                        ACCESS RECORDS
                                    </button>
                                ) : (
                                    <div className="flex flex-col items-end gap-1">
                                        <span className="text-xs text-red-500 font-semibold max-w-[250px] text-right">
                                            No delegated access. Contact a Hospital Admin.
                                        </span>
                                    </div>
                                )}
                            </div>
                            </div>
                    </div>
                )}

                {/* My Patients Section */}
                <div className="w-full max-w-5xl mt-8">
                    <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">groups</span>
                        My Patients
                        <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full ml-auto md:ml-2 border border-slate-200">
                            {myPatients.length} Total
                        </span>
                    </h2>

                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-500">
                            <thead className="bg-slate-50 text-xs uppercase text-slate-400 font-bold border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-4">Patient Name</th>
                                    <th className="px-6 py-4">ID</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {loadingPatients ? (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-12 text-center">
                                            <div className="flex flex-col items-center gap-2">
                                                <span className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin"></span>
                                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Loading Patients...</span>
                                            </div>
                                        </td>
                                    </tr>
                                ) : myPatients.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                                            <div className="flex flex-col items-center gap-3">
                                                <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
                                                    <span className="material-symbols-outlined text-2xl">person_off</span>
                                                </div>
                                                <p>No patients assigned yet. Use the search to request access.</p>
                                            </div>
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
