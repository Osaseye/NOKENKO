import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useTwin } from '@/hooks/useTwin';
import { getUserProfile } from '@/services/db/userService';
import type { UserProfile } from '@/types/schema';
import { toast } from 'sonner';
import { collection, query, where, onSnapshot, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/services/firebase';

interface AccessRequest {
    id: string;
    requesterId: string;
    requesterName: string;
    patientId: string;
    status: 'pending' | 'approved' | 'rejected';
    createdAt: any;
}


export const SettingsPage = () => {
    const navigate = useNavigate();
    const { currentUser, logout, deleteAccount } = useAuth();
    const { twin } = useTwin();
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [accessRequests, setAccessRequests] = useState<AccessRequest[]>([]);

    useEffect(() => {
        if (currentUser?.uid) {
            getUserProfile(currentUser.uid).then(setProfile);

            // Listen for access requests
            const q = query(
                collection(db, 'access_requests'),
                where('patientId', '==', currentUser.uid)
            );

            const unsubscribe = onSnapshot(q, (snapshot) => {
                const requests = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                })) as AccessRequest[];
                setAccessRequests(requests);
            });

            return () => unsubscribe();
        }
    }, [currentUser]);

    const handleAccessAction = async (requestId: string, action: 'approved' | 'rejected') => {
        try {
            await updateDoc(doc(db, 'access_requests', requestId), {
                status: action,
                updatedAt: serverTimestamp()
            });
            toast.success(`Access ${action}`);
        } catch (error) {
            console.error("Error updating access", error);
            toast.error("Failed to update access");
        }
    };

    const handleDeleteAccount = async () => {
        if (!confirm("Are you sure you want to delete your account? This action cannot be undone.")) return;
        
        setIsDeleting(true);
        try {
            await deleteAccount();
            navigate('/');
        } catch (error) {
            console.error("Delete failed", error);
            toast.error("Failed to delete account. You may need to re-login first.");
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="flex-1 overflow-y-auto bg-slate-50 text-slate-900 font-display min-h-screen relative p-6 md:p-10">
            <div className="max-w-[1000px] mx-auto flex flex-col gap-8 pb-12">
                {/* Breadcrumbs & Heading */}
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 text-sm">
                        <button onClick={() => navigate('/dashboard')} className="text-slate-500 hover:text-primary transition-colors">Home</button>
                        <span className="text-slate-300">/</span>
                        <span className="text-slate-900 font-medium">Settings & Privacy</span>
                    </div>
                    <div className="flex flex-wrap justify-between items-end gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Settings & Privacy</h1>
                            <p className="text-slate-500 mt-2">Manage your unified identity, health data permissions, and security.</p>
                        </div>
                        <div className="flex gap-3">
                            <button 
                                onClick={() => navigate('/audit-logs')}
                                className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-all shadow-sm"
                            >
                                <span className="material-symbols-outlined text-[20px]">history_edu</span>
                                View Audit Trail
                            </button>
                            <button className="bg-primary hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-all shadow-sm">
                                <span className="material-symbols-outlined text-[20px]">download</span>
                                Export All My Data
                            </button>
                        </div>
                    </div>
                </div>

                {/* Profile Information Card */}
                <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                        <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">badge</span>
                            Profile Identity
                        </h3>
                        <button 
                            onClick={() => navigate('/settings/profile')}
                            className="text-primary text-sm font-medium hover:underline"
                        >
                            Edit details
                        </button>
                    </div>
                    <div className="p-6">
                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            <div className="relative group cursor-pointer flex-shrink-0">
                                <div className="size-24 rounded-full bg-cover bg-center ring-4 ring-slate-50 bg-slate-200 flex items-center justify-center overflow-hidden" 
                                    style={{ backgroundImage: profile?.photoURL ? `url(${profile.photoURL})` : undefined }}
                                >
                                    {!profile?.photoURL && <span className="material-symbols-outlined text-4xl text-slate-400">person</span>}
                                </div>
                                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="material-symbols-outlined text-white">edit</span>
                                </div>
                            </div>
                            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Full Name</span>
                                    <p className="text-slate-900 font-medium text-lg">{profile?.displayName || '--'}</p>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1">
                                        NIN 
                                        <span className="material-symbols-outlined text-[14px] text-green-600" title="Verified">verified_user</span>
                                    </span>
                                    <p className="text-slate-900 font-mono font-medium text-lg tracking-wide">{profile?.nin || '--'}</p>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Date of Birth</span>
                                    <p className="text-slate-900 font-medium text-lg">{profile?.dob || '--'}</p>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Blood Group</span>
                                    <div className="flex items-center gap-2">
                                        <span className="bg-slate-50 text-slate-900 px-2 py-0.5 rounded text-lg font-medium border-0">
                                            {profile?.bloodType || twin?.attributes?.bloodType || '--'}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Genotype</span>
                                    <p className="text-slate-900 font-medium text-lg">{profile?.genotype || '--'}</p>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Nationality</span>
                                    <div className="flex items-center gap-2">
                                        {/* Placeholder for Flag */}
                                        <div className="text-lg">🇳🇬</div>
                                        <p className="text-slate-900 font-medium text-lg">{profile?.nationality || 'Nigeria'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Emergency ICE Profile Card */}
                <section className="bg-white rounded-xl shadow-sm border border-red-100 overflow-hidden">
                     <div className="px-6 py-4 border-b border-red-50 bg-red-50/30 flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                                <span className="material-symbols-outlined text-red-600">emergency_home</span>
                                Emergency ICE Profile
                            </h3>
                            {/* Status based on data presence */}
                            <span className={`text-xs font-bold px-2 py-1 rounded border ${
                                profile?.emergencyContact ? 'bg-green-100 text-green-700 border-green-200' : 'bg-slate-100 text-slate-500 border-slate-200'
                            }`}>
                                {profile?.emergencyContact ? 'ACTIVE' : 'INACTIVE'}
                            </span>
                        </div>
                        <button 
                            onClick={() => navigate('/settings/ice-setup')}
                            className="text-red-600 text-sm font-medium hover:underline flex items-center gap-1"
                        >
                            <span className="material-symbols-outlined text-[18px]">edit</span>
                            Configure ICE Profile
                        </button>
                    </div>
                    
                    {profile?.emergencyContact ? (
                        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-1">
                                <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Contact Name</span>
                                <p className="text-slate-900 font-medium text-lg">{profile.emergencyContact.name}</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Phone Number</span>
                                <p className="text-slate-900 font-medium text-lg font-mono">{profile.emergencyContact.phone}</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Relationship</span>
                                <p className="text-slate-900 font-medium text-lg capitalize">{profile.emergencyContact.relation || 'Family'}</p>
                            </div>
                             <div className="flex items-end">
                                <button 
                                    onClick={() => navigate('/settings/ice-setup')}
                                    className="text-primary font-bold text-sm hover:underline"
                                >
                                    Update Contact
                                </button>
                             </div>
                        </div>
                    ) : (
                        <div className="p-6 flex flex-col items-center justify-center text-center py-12 text-slate-400 gap-4">
                            <span className="material-symbols-outlined text-4xl">emergency_home</span>
                            <p className="text-sm font-medium">Emergency profile not configured.</p>
                            <button 
                                onClick={() => navigate('/settings/ice-setup')}
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-lg hover:bg-slate-200 transition-all"
                            >
                                Configure ICE Profile
                            </button>
                        </div>
                    )}
                </section>

                {/* Data Access Permissions */}
                <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                        <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">admin_panel_settings</span>
                            Data Access Permissions
                        </h3>
                        <p className="text-sm text-slate-500 mt-1">Manage which healthcare providers have access to your Unified Health Record.</p>
                    </div>
                    {accessRequests.length > 0 ? (
                        <div className="divide-y divide-slate-100">
                             {accessRequests.map(req => (
                                 <div key={req.id} className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                                     <div className="flex items-center gap-4 w-full sm:w-auto">
                                         <div className="size-12 rounded-full bg-blue-100 flex items-center justify-center text-primary font-bold">
                                               {req.requesterName ? req.requesterName[0] : 'H'}
                                           </div>
                                           <div>
                                               <h4 className="font-bold text-slate-900">{req.requesterName}</h4>
                                             <p className="text-xs text-slate-500 font-medium">Status: 
                                                <span className={`ml-1 capitalize ${
                                                    req.status === 'approved' ? 'text-green-600' : 
                                                    req.status === 'rejected' ? 'text-red-500' : 'text-amber-500'
                                                }`}>{req.status}</span>
                                             </p>
                                         </div>
                                     </div>
                                     
                                     {req.status === 'pending' ? (
                                         <div className="flex items-center gap-2 w-full sm:w-auto">
                                             <button 
                                                onClick={() => handleAccessAction(req.id, 'rejected')}
                                                className="flex-1 sm:flex-none px-4 py-2 rounded-lg border border-slate-200 text-slate-600 text-sm font-bold hover:bg-slate-50 transition-colors"
                                             >
                                                 Deny
                                             </button>
                                             <button 
                                                onClick={() => handleAccessAction(req.id, 'approved')}
                                                className="flex-1 sm:flex-none px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200"
                                             >
                                                 Approve
                                             </button>
                                         </div>
                                     ) : (
                                         <div className="flex items-center gap-2">
                                             {req.status === 'approved' && (
                                                 <button 
                                                    onClick={() => handleAccessAction(req.id, 'rejected')}
                                                    className="text-red-600 text-xs font-bold hover:underline"
                                                 >
                                                     Revoke Access
                                                 </button>
                                             )}
                                              {req.status === 'rejected' && (
                                                 <button 
                                                    onClick={() => handleAccessAction(req.id, 'approved')}
                                                    className="text-primary text-xs font-bold hover:underline"
                                                 >
                                                     Re-Approve
                                                 </button>
                                             )}
                                         </div>
                                     )}
                                 </div>
                             ))}
                        </div>
                    ) : (
                        <div className="p-12 flex flex-col items-center justify-center text-center">
                            <div className="size-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
                                <span className="material-symbols-outlined text-3xl">admin_panel_settings</span>
                            </div>
                            <h4 className="text-lg font-bold text-slate-900 mb-2">No Active Permissions</h4>
                            <p className="text-slate-500 max-w-sm mb-6">You haven't granted access to any healthcare providers yet. When you scan a QR code at a clinic, it will appear here.</p>
                        </div>
                    )}
                </section>

                {/* Help & Support Card (Added for Visibility) */}
                <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                        <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">help</span>
                            Help & Support
                        </h3>
                    </div>
                    <div className="p-6 flex flex-col sm:flex-row gap-4 justify-between items-center text-center sm:text-left">
                        <div>
                             <h4 className="font-bold text-slate-900">Need Guidance?</h4>
                             <p className="text-sm text-slate-500 mt-1">Visit our support center for FAQs and contact options.</p>
                        </div>
                        <button 
                            onClick={() => navigate('/support')}
                            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 px-6 rounded-lg transition-colors w-full sm:w-auto"
                        >
                            Visit Support Center
                        </button>
                    </div>
                </section>


                {/* Active Sessions */}
                <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                        <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">devices</span>
                            Active Sessions
                        </h3>
                    </div>
                    <div className="divide-y divide-slate-100">
                        <div className="p-6 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <span className="material-symbols-outlined text-3xl text-slate-400">laptop_windows</span>
                                <div>
                                    <h4 className="font-semibold text-slate-900">Windows PC - Chrome</h4>
                                    <p className="text-sm text-green-600 font-medium mt-0.5">Active Now • Lagos, NG</p>
                                </div>
                            </div>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">This Device</span>
                        </div>
                    </div>
                </section>

                {/* Account Actions */}
                <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-6">
                        <h3 className="text-base font-bold text-slate-900 mb-6">Danger Zone</h3>
                        <div className="flex flex-col gap-4">
                           <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg bg-slate-50">
                                <div>
                                    <h4 className="font-bold text-slate-900 text-sm">Sign Out</h4>
                                    <p className="text-xs text-slate-500 mt-0.5">Securely log out of this session.</p>
                                </div>
                                <button 
                                    onClick={() => { logout(); navigate('/login'); }}
                                    className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-100 transition-colors"
                                >
                                    Sign Out
                                </button>
                           </div>

                           <div className="flex items-center justify-between p-4 border border-red-200 rounded-lg bg-red-50">
                                <div>
                                    <h4 className="font-bold text-red-900 text-sm">Delete Account</h4>
                                    <p className="text-xs text-red-700 mt-0.5">Permanently delete your data and digital twin.</p>
                                </div>
                                <button 
                                    onClick={handleDeleteAccount}
                                    disabled={isDeleting}
                                    className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-bold hover:bg-red-700 transition-colors"
                                >
                                    {isDeleting ? 'Deleting...' : 'Delete Account'}
                                </button>
                           </div>
                        </div>
                    </div>
                </section>
            </div>
            <style>{`
                .toggle-checkbox:checked {
                    right: 0;
                    left: auto;
                    border-color: #1349ec;
                }
                .toggle-checkbox:checked + .toggle-label {
                    background-color: #1349ec;
                }
            `}</style>
        </div>
    );
};