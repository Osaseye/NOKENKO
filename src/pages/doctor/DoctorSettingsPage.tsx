import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { db, auth } from '@/services/firebase';
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from 'firebase/auth';
import { toast } from 'sonner';

export const DoctorSettingsPage = () => {
    const { currentUser: user, loading } = useAuth();
    const [isSaving, setIsSaving] = useState(false);
    
    // Password Form State
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    
    // Form State
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        licenseNumber: '',
        specialty: 'General Practice',
        bio: '',
        phone: '',
        facilityName: '',
        facilityAddress: ''
    });

    // Load Data
    useEffect(() => {
        if (user) {
            const names = (user.displayName || '').split(' ');
            
            let facilityNameLocal = '';
            let facilityAddressLocal = '';
            if (typeof user.facility === 'string') {
                facilityNameLocal = user.facility;
            } else if (typeof user.facility === 'object' && user.facility !== null) {
                facilityNameLocal = user.facility.name || '';
                facilityAddressLocal = user.facility.address || '';
            }

            setFormData({
                firstName: names[0] || '',
                lastName: names.slice(1).join(' ') || '',
                licenseNumber: user.medicalLicenseNumber || '',
                specialty: user.professionalInfo?.specialty || 'General Practice',
                bio: user.professionalInfo?.bio || '',
                phone: user.phoneNumber || '',
                facilityName: facilityNameLocal,
                facilityAddress: facilityAddressLocal
            });

            // Fetch admin facility mapping if doctor lacks localized facility
            if (!facilityNameLocal && user.hospitalId) {
                getDoc(doc(db, 'users', user.hospitalId)).then(snap => {
                    if (snap.exists()) {
                        const adminData = snap.data();
                        let fName = '';
                        let fAddress = '';
                        if (typeof adminData.facility === 'string') {
                            fName = adminData.facility;
                        } else if (typeof adminData.facility === 'object' && adminData.facility !== null) {
                            fName = adminData.facility.name || '';
                            fAddress = adminData.facility.address || '';
                        }
                        setFormData(prev => ({
                            ...prev,
                            facilityName: prev.facilityName || fName,
                            facilityAddress: prev.facilityAddress || fAddress
                        }));
                    }
                }).catch(console.error);
            }
        }
    }, [user]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        if (!user?.uid) return;
        setIsSaving(true);
        try {
            const userRef = doc(db, 'users', user.uid);
            await updateDoc(userRef, {
                displayName: `${formData.firstName} ${formData.lastName}`.trim(),
                medicalLicenseNumber: formData.licenseNumber,
                'professionalInfo.specialty': formData.specialty,
                'professionalInfo.bio': formData.bio,
                phoneNumber: formData.phone,
                updatedAt: new Date()
            });
            toast.success("Profile updated successfully!");
        } catch (error) {
            console.error("Error updating profile:", error);
            toast.error("Failed to update profile.");
        } finally {
            setIsSaving(false);
        }
    };

    const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

    const handleChangePassword = async () => {
        if (!auth.currentUser || !currentPassword || !newPassword) {
            toast.error('Please enter both current and new passwords.');
            return;
        }
        if (newPassword.length < 6) {
            toast.error('New password must be at least 6 characters.');
            return;
        }
        setIsUpdatingPassword(true);
        try {
            const credential = EmailAuthProvider.credential(auth.currentUser.email!, currentPassword);
            await reauthenticateWithCredential(auth.currentUser, credential);
            await updatePassword(auth.currentUser, newPassword);
            toast.success('Password updated successfully');
            setCurrentPassword('');
            setNewPassword('');
        } catch (err: any) {
            console.error("Error updating password:", err);
            toast.error(err.message || 'Failed to update password');
        } finally {
            setIsUpdatingPassword(false);
        }
    };

    const handlePhotoUpload = () => {
        toast.success("Profile photo updated! (Mock)");
    };

    if (loading) return <div className="p-10">Loading settings...</div>;

    return (
        <div className="flex-1 overflow-y-auto bg-[#f6f7f8] font-display text-[#0e171b]">
            <div className="max-w-[1200px] mx-auto py-10 px-6 lg:px-12">
                {/* Profile Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex gap-6 items-center">
                        <div className="relative group">
                            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-32 border-4 border-white shadow-lg bg-slate-200 flex items-center justify-center overflow-hidden">
                                {user?.photoURL ? (
                                    <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-4xl font-bold text-slate-400">{formData.firstName?.[0]}{formData.lastName?.[0]}</span>
                                )}
                            </div>
                            <label className="absolute bottom-1 right-1 bg-primary text-white p-2 rounded-full shadow-md hover:bg-primary/90 transition-all cursor-pointer">
                                <span className="material-symbols-outlined text-sm">photo_camera</span>
                                <input type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
                            </label>
                        </div>
                        <div className="flex flex-col">
                            <h2 className="text-[#0e171b] text-3xl font-bold tracking-tight">
                                {formData.firstName || formData.lastName ? `Dr. ${formData.firstName} ${formData.lastName}` : 'Dr. User'}
                            </h2>
                            <p className="text-[#4e7f97] text-lg">Manage your professional identity and public information</p>
                            <div className="mt-2 flex items-center gap-2">
                                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-[#4e7f97] text-xs font-bold uppercase tracking-wider">
                                    ID: {user?.nokenkoId || user?.providerId || user?.uid?.substring(0, 8).toUpperCase() || 'PENDING'}
                                </span>
                            </div>
                        </div>
                    </div>
                    <button 
                        onClick={handleSave}
                        disabled={isSaving}
                        className="flex min-w-[140px] cursor-pointer items-center justify-center rounded-lg h-11 px-6 bg-primary text-white text-sm font-bold shadow-md hover:opacity-90 transition-opacity disabled:opacity-50"
                    >
                        {isSaving ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>

                {/* Personal Information Section */}
                <section className="mb-12">
                    <div className="flex items-center gap-2 px-4 pb-4">
                        <span className="material-symbols-outlined text-primary">badge</span>
                        <h2 className="text-[#0e171b] text-xl font-bold">Personal Information</h2>
                    </div>
                    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
                            <label className="flex flex-col gap-2">
                                <p className="text-[#0e171b] text-sm font-semibold">First Name</p>
                                <input 
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[#0e171b] focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
                                    type="text" 
                                />
                            </label>
                            <label className="flex flex-col gap-2">
                                <p className="text-[#0e171b] text-sm font-semibold">Last Name</p>
                                <input 
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[#0e171b] focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
                                    type="text" 
                                />
                            </label>
                            <label className="flex flex-col gap-2">
                                <p className="text-[#0e171b] text-sm font-semibold">Medical License Number</p>
                                <input 
                                    name="licenseNumber"
                                    value={formData.licenseNumber}
                                    onChange={handleChange}
                                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[#0e171b] focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
                                    type="text" 
                                />
                            </label>
                            <label className="flex flex-col gap-2">
                                <p className="text-[#0e171b] text-sm font-semibold">Specialty</p>
                                <select 
                                    name="specialty"
                                    value={formData.specialty}
                                    onChange={handleChange}
                                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[#0e171b] focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                >
                                    <option value="Cardiovascular Disease">Cardiovascular Disease</option>
                                    <option value="General Practice">General Practice</option>
                                    <option value="Internal Medicine">Internal Medicine</option>
                                    <option value="Neurology">Neurology</option>
                                    <option value="Pediatrics">Pediatrics</option>
                                    <option value="Surgery">Surgery</option>
                                    <option value="Dermatology">Dermatology</option>
                                </select>
                            </label>
                            <label className="flex flex-col gap-2 md:col-span-2">
                                <p className="text-[#0e171b] text-sm font-semibold">Professional Bio</p>
                                <textarea 
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[#0e171b] focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
                                    rows={3} 
                                    placeholder="Brief professional summary..."
                                />
                            </label>
                        </div>
                    </div>
                </section>

                {/* Facility Affiliations Section */}
                <section className="mb-12">
                    <div className="flex items-center justify-between px-4 pb-4">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">apartment</span>
                            <h2 className="text-[#0e171b] text-xl font-bold">Facility Affiliations</h2>
                        </div>
                    </div>
                    
                    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                        <div className="grid grid-cols-1 gap-6 p-4">
                             <div className="flex flex-col gap-2">
                                <p className="text-[#0e171b] text-sm font-semibold">Primary Facility Name</p>
                                <div className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-500 font-medium">
                                    {formData.facilityName || 'Not Assigned'}
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <p className="text-[#0e171b] text-sm font-semibold">Address / Location</p>
                                  <div className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-500 font-medium min-h-[46px]">
                                      {formData.facilityAddress || ''}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Security & Password Section */}
                <section className="mb-12">
                    <div className="flex items-center gap-2 px-4 pb-4">
                        <span className="material-symbols-outlined text-primary">security</span>
                        <h2 className="text-[#0e171b] text-xl font-bold">Account Security</h2>
                    </div>
                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="flex-1">
                                <h3 className="text-[#0e171b] font-semibold mb-4">Update Password</h3>
                                <div className="space-y-4">
                                    <label className="flex flex-col gap-1">
                                        <p className="text-slate-500 text-xs font-medium uppercase">Current Password</p>
                                        <input 
                                            className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 transition-all outline-none focus:ring-2 focus:ring-primary/20" 
                                            placeholder="••••••••" 
                                            type="password"
                                            value={currentPassword}
                                            onChange={(e) => setCurrentPassword(e.target.value)}
                                        />
                                    </label>
                                    <label className="flex flex-col gap-1">
                                        <p className="text-slate-500 text-xs font-medium uppercase">New Password</p>
                                        <input 
                                            className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 transition-all outline-none focus:ring-2 focus:ring-primary/20" 
                                            placeholder="••••••••" 
                                            type="password"
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                        />
                                    </label>
                                    <button 
                                        onClick={handleChangePassword}
                                        disabled={isUpdatingPassword}
                                        className="bg-slate-100 text-[#0e171b] px-4 py-2 rounded font-bold text-sm hover:bg-slate-200 transition-colors disabled:opacity-50"
                                    >
                                        {isUpdatingPassword ? 'Updating...' : 'Change Password'}
                                    </button>
                                </div>
                            </div>
                            <div className="flex-1 bg-slate-50 p-4 rounded-lg border border-slate-100">
                                <h3 className="text-[#0e171b] font-semibold mb-3 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">verified_user</span> Two-Factor Authentication
                                </h3>
                                <p className="text-sm text-slate-600 mb-4">Add an extra layer of security to your account by requiring more than just a password to log in.</p>
                                <div className="flex items-center gap-3">
                                    <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-slate-300">
                                        <span className="inline-block h-4 w-4 transform rounded-full bg-white transition translate-x-1"></span>
                                    </div>
                                    <span className="text-sm font-medium text-slate-500">Currently Disabled</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Legal/Compliance Section */}
                <section className="mb-12">
                    <div className="flex items-center gap-2 px-4 pb-4">
                        <span className="material-symbols-outlined text-primary">policy</span>
                        <h2 className="text-[#0e171b] text-xl font-bold">Legal &amp; Compliance</h2>
                    </div>
                    <div className="flex flex-col gap-3">
                        <div className="bg-white rounded-lg border border-slate-200 p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors group">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[#4e7f97]">description</span>
                                <span className="font-medium text-[#0e171b]">Nokenko Platform Terms of Service</span>
                            </div>
                            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">arrow_forward_ios</span>
                        </div>
                        <div className="bg-white rounded-lg border border-slate-200 p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors group">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[#4e7f97]">lock</span>
                                <span className="font-medium text-[#0e171b]">HIPAA Compliance &amp; Privacy Statement</span>
                            </div>
                            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">arrow_forward_ios</span>
                        </div>
                        <div className="bg-white rounded-lg border border-slate-200 p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors group">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[#4e7f97]">verified</span>
                                <span className="font-medium text-[#0e171b]">Data Processing Agreement</span>
                            </div>
                            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">arrow_forward_ios</span>
                        </div>
                    </div>
                </section>

                {/* Footer Actions */}
                <div className="flex items-center justify-end gap-4 mt-10 pb-20">
                    <button className="px-6 py-2.5 text-sm font-bold text-slate-500 hover:text-[#0e171b] transition-colors">Discard Changes</button>
                    <button 
                        onClick={handleSave} 
                        disabled={isSaving} 
                        className="px-10 py-2.5 bg-primary text-white rounded-lg font-bold shadow-lg hover:bg-opacity-90 transition-all disabled:opacity-50"
                    >
                        {isSaving ? 'Saving...' : 'Save All Settings'}
                    </button>
                </div>
            </div>
        </div>
    );
};
