import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useTwin } from '@/hooks/useTwin';
import { getUserProfile } from '@/services/db/userService';
import type { UserProfile } from '@/types/schema';
import toast from 'react-hot-toast';

export const SettingsPage = () => {
    const navigate = useNavigate();
    const { currentUser, logout, deleteAccount } = useAuth();
    const { twin } = useTwin();
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        if (currentUser?.uid) {
            getUserProfile(currentUser.uid).then(setProfile);
        }
    }, [currentUser]);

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
                        <button className="text-primary text-sm font-medium hover:underline">Edit details</button>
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
                                    onClick={() => navigate('/emergency-profile')}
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
                                onClick={() => navigate('/emergency-profile')}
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
                    <div className="divide-y divide-slate-100">
                        <div className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                            <div className="flex items-start gap-4">
                                <div className="size-12 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600">
                                    <span className="material-symbols-outlined text-2xl">cardiology</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-900">Dr. Amina Bello (Cardiology Clinic)</h4>
                                    <p className="text-sm text-slate-500 mt-0.5">Specialist Records Only</p>
                                    <div className="flex items-center gap-1 mt-2 text-xs text-slate-400">
                                        <span className="material-symbols-outlined text-[14px]">calendar_month</span>
                                        Granted: Mar 05, 2025
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 md:justify-end">
                                <span className="text-sm font-medium text-slate-900 mr-2">Access Granted</span>
                                <div className="relative inline-block w-12 h-6 align-middle select-none transition duration-200 ease-in">
                                    <input defaultChecked className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 border-slate-300 appearance-none cursor-pointer transition-all duration-300 left-0" id="toggle2" name="toggle2" type="checkbox"/>
                                    <label className="toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 cursor-pointer transition-colors duration-300" htmlFor="toggle2"></label>
                                </div>
                            </div>
                        </div>
                        {/* Provider Item 3 (Revoked) */}
                        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 transition-colors opacity-75">
                            <div className="flex items-start gap-4">
                                <div className="size-12 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                                    <span className="material-symbols-outlined text-2xl">dentistry</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-900">Smile 360 Dental Specialists</h4>
                                    <p className="text-sm text-slate-500 mt-0.5">Dental Records</p>
                                    <div className="flex items-center gap-1 mt-2 text-xs text-slate-400">
                                        <span className="material-symbols-outlined text-[14px]">history</span>
                                        Revoked: Jan 10, 2026
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 md:justify-end">
                                <span className="text-sm font-medium text-slate-500 mr-2">Access Revoked</span>
                                <div className="relative inline-block w-12 h-6 align-middle select-none transition duration-200 ease-in">
                                    <input className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 border-slate-300 appearance-none cursor-pointer transition-all duration-300 left-0" id="toggle3" name="toggle3" type="checkbox"/>
                                    <label className="toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 cursor-pointer transition-colors duration-300" htmlFor="toggle3"></label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-center">
                        <button className="text-primary text-sm font-medium flex items-center gap-2 hover:underline">
                            <span className="material-symbols-outlined text-[18px]">add_circle</span>
                            Grant Access to New Provider
                        </button>
                    </div>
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