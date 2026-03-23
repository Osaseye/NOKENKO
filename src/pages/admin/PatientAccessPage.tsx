import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getHospitalRequests, delegatePatientAccess, type AccessRequest } from '@/services/db/doctorService';
import { getHospitalDoctors } from '@/services/api/adminService';
import { searchPatient, requestPatientAccess } from '@/services/db/doctorService';
import type { UserProfile } from '@/types/schema';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { 
    User, 
    ShieldCheck, 
    Search, 
    Plus, 
    Loader2, 
    ArrowRight 
} from 'lucide-react';
import { toast } from 'sonner';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/services/firebase';

interface AccessRequestWithPatient extends AccessRequest {
    patient?: UserProfile;
}

export const PatientAccessPage = () => {
    const { currentUser } = useAuth();
    const [requests, setRequests] = useState<AccessRequestWithPatient[]>([]);
    const [doctors, setDoctors] = useState<UserProfile[]>([]);
    const [loading, setLoading] = useState(true);
    const [showSearchModal, setShowSearchModal] = useState(false);

    // Search Logic
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResult, setSearchResult] = useState<UserProfile | null>(null);
    const [searching, setSearching] = useState(false);
    const [alreadyHasAccess, setAlreadyHasAccess] = useState(false);

    useEffect(() => {
        if (currentUser?.uid) {
            loadData();
        }
    }, [currentUser]);

    // Live Debounced Search
    useEffect(() => {
        if (!searchTerm) {
            setSearchResult(null);
            setAlreadyHasAccess(false);
            setSearching(false);
            return;
        }

        const delayDebounceFn = setTimeout(async () => {
            setSearching(true);
            try {
                const result = await searchPatient(searchTerm);
                setSearchResult(result);

                if (result) {
                    // Check if request already exists (pending, approved, or active)
                    const exists = requests.some(req => 
                        req.patientId === result.uid && 
                        (req.status === 'pending' || req.status === 'approved')
                    );
                    setAlreadyHasAccess(exists);
                } else {
                     setAlreadyHasAccess(false);
                }
            } catch (error) {
                console.error("Search error", error);
            } finally {
                setSearching(false);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm, requests]);

    const loadData = async () => {
        if (!currentUser?.uid) return;
        setLoading(true);
        try {
            const [reqs, docs] = await Promise.all([
                getHospitalRequests(currentUser.uid),
                getHospitalDoctors(currentUser.uid)
            ]);

            // Hydrate requests with patient data
            const hydratedRequests = await Promise.all((reqs.requests || []).map(async (req: AccessRequest) => {
                try {
                    const snap = await getDoc(doc(db, 'users', req.patientId));
                    return { ...req, patient: snap.exists() ? snap.data() as UserProfile : undefined };
                } catch (e) {
                    return req;
                }
            }));

            setRequests(hydratedRequests);
            setDoctors(docs.doctors || []);
        } catch (error) {
            console.error(error);
            toast.error("Failed to load access data");
        } finally {
            setLoading(false);
        }
    };

    const handleRequestAccess = async () => {
        if (!searchResult || !currentUser || alreadyHasAccess) return;
        
        // Determine the display name for the request (Hospital Name)
        let finalRequesterName = currentUser.displayName || 'Hospital Admin';
        const userWithFacility = currentUser as UserProfile; // Cast to ensure TS knows about facility

        // If Hospital Admin, try to get the Facility Name
        if ((currentUser.role === 'hospital_admin' || (currentUser as any).role === 'admin')) {
             if (userWithFacility.facility) {
                 if (typeof userWithFacility.facility === 'string') {
                     finalRequesterName = userWithFacility.facility;
                 } else if (typeof userWithFacility.facility === 'object' && userWithFacility.facility.name) {
                     finalRequesterName = userWithFacility.facility.name;
                 }
             } else if (userWithFacility.hospitalId) {
                 // Fallback: If facility name isn't in profile, maybe we have hospitalId? 
                 // We could fetch it, but for now let's use a generic fallback if facility is missing
                 // or maybe the displayName IS the hospital name for some admins?
             }
        }

        try {
            await requestPatientAccess(
                currentUser.uid, 
                finalRequesterName,
                'hospital_admin', 
                searchResult.uid
            );
            toast.success(`Access requested for ${searchResult.displayName}`);
            setShowSearchModal(false);
            setSearchResult(null);
            setSearchTerm('');
            loadData(); // Refresh list to show pending
        } catch (error: any) {
            toast.error(error.message || "Failed to request access");
        }
    };

    const handleDelegate = async (requestId: string, doctorId: string) => {
        try {
            if (!requestId) {
                toast.error("Invalid Request ID");
                return;
            }
            if (!doctorId) {
                toast.error("Invalid Doctor ID");
                return;
            }
            
            await delegatePatientAccess(requestId, doctorId);
            toast.success("Access delegated successfully");
            loadData(); // Refresh to update UI state
        } catch (error: any) {
            console.error(error);
            toast.error(error.message || "Failed to delegate access");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Patient Access</h1>
                    <p className="text-slate-500">Manage hospital-wide access and doctor delegates</p>
                </div>
                <Button onClick={() => { setShowSearchModal(true); setSearchResult(null); setSearchTerm(''); }} className="flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Request New Access
                </Button>
            </div>

            {loading ? (
                <div className="flex justify-center p-12">
                     <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
                </div>
            ) : requests.length === 0 ? (
                 <Card className="p-12 text-center text-slate-500 flex flex-col items-center">
                    <ShieldCheck className="w-12 h-12 text-slate-300 mb-4" />
                    <h3 className="text-lg font-medium text-slate-900">No Access Records</h3>
                    <p>You haven't requested access to any patients yet.</p>
                 </Card>
            ) : (
                <div className="grid gap-4">
                    {requests.map((req) => (
                        <Card key={req.id} className="p-6">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                {/* Patient Info */}
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold shrink-0">
                                        <User className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900">{req.patient?.displayName || 'Unknown Patient'}</h3>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${
                                                req.status === 'approved' 
                                                ? 'bg-emerald-50 text-emerald-600 border-emerald-200' 
                                                : req.status === 'pending'
                                                ? 'bg-amber-50 text-amber-600 border-amber-200'
                                                : 'bg-slate-100 text-slate-500 border-slate-200'
                                            }`}>
                                                {req.status.toUpperCase()}
                                            </span>
                                            <span className="text-xs text-slate-400 font-mono">
                                                {req.patient?.nokenkoId || req.patientId.slice(0, 8)}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Delegation Control */}
                                {req.status === 'approved' && (
                                    <div className="flex-1 max-w-md border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6">
                                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 block">
                                            Delegated Doctors
                                        </label>
                                        <div className="space-y-2">
                                            <div className="flex flex-wrap gap-2 mb-3">
                                                {req.delegatedDoctorIds && req.delegatedDoctorIds.length > 0 ? (
                                                    req.delegatedDoctorIds.map(docId => {
                                                        const doc = doctors.find(d => d.uid === docId);
                                                        return (
                                                            <span key={docId} className="inline-flex items-center px-2 py-1 rounded bg-blue-50 text-blue-700 text-xs border border-blue-100">
                                                                {doc?.displayName || 'Unknown Dr.'}
                                                            </span>
                                                        );
                                                    })
                                                ) : (
                                                    <span className="text-xs text-slate-400 italic">No doctors assigned</span>
                                                )}
                                            </div>
                                            
                                            <div className="relative">
                                                <select 
                                                    className="w-full text-sm border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500/20 outline-none py-2 pl-3 pr-8 appearance-none bg-slate-50 hover:bg-white transition-colors cursor-pointer"
                                                    onChange={(e) => {
                                                        const val = e.target.value;
                                                        if(val) {
                                                            handleDelegate(req.id!, val);
                                                            e.target.value = "";
                                                        }
                                                    }}
                                                    defaultValue=""
                                                >
                                                    <option value="" disabled>+ Assign Doctor</option>
                                                    {doctors
                                                        .filter(d => !req.delegatedDoctorIds?.includes(d.uid))
                                                        .map(doc => (
                                                            <option key={doc.uid} value={doc.uid}>
                                                                {doc.displayName} ({doc.professionalInfo?.specialty})
                                                            </option>
                                                        ))
                                                    }
                                                </select>
                                                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                                                    <ArrowRight className="w-3 h-3 rotate-90" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            {/* Request Modal */}
            {showSearchModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl p-6">
                        <h2 className="text-xl font-bold mb-4">Request Patient Access</h2>
                        
                        <div className="mb-6 relative">
                             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                             <input 
                                type="text" 
                                placeholder="Search by ID, Email, or Name..." 
                                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500/20 outline-none"
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                autoFocus
                            />
                            {searching && (
                                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                                    <Loader2 className="w-4 h-4 animate-spin text-emerald-500" />
                                </div>
                            )}
                        </div>

                        {searchResult ? (
                            <div className={`p-4 rounded-xl border mb-6 flex items-center justify-between transition-colors ${
                                alreadyHasAccess ? 'bg-amber-50 border-amber-200' : 'bg-slate-50 border-slate-100'
                            }`}>
                                <div>
                                    <h4 className="font-bold text-slate-900">{searchResult.displayName}</h4>
                                    <p className="text-sm text-slate-500">{searchResult.email}</p>
                                    {alreadyHasAccess && (
                                        <div className="flex items-center gap-1 text-amber-600 mt-1">
                                            <ShieldCheck className="w-3 h-3" />
                                            <span className="text-xs font-bold">Access Already Requested</span>
                                        </div>
                                    )}
                                </div>
                                <Button 
                                    onClick={handleRequestAccess}
                                    disabled={alreadyHasAccess}
                                    className={alreadyHasAccess ? 'opacity-50 cursor-not-allowed' : ''}
                                >
                                    {alreadyHasAccess ? 'Requested' : 'Send Request'}
                                </Button>
                            </div>
                        ) : searchTerm && !searching && (
                             <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-6 text-center text-slate-500">
                                No patient found matching "{searchTerm}"
                             </div>
                        )}
                        
                        <div className="flex justify-end">
                            <Button variant="ghost" onClick={() => { setShowSearchModal(false); setSearchResult(null); setSearchTerm(''); }}>
                                Close
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};