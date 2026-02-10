import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { updateProfile } from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage, auth } from '@/services/firebase';
import { getUserProfile } from '@/services/db/userService';
import toast from 'react-hot-toast';

export const EditProfilePage = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuth(); // This is the simplified profile object from Context
    
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        displayName: '',
        phone: '',
        nationality: 'Nigeria',
        nin: '',
        dob: '',
        bloodType: '',
        genotype: ''
    });
    const [photoFile, setPhotoFile] = useState<File | null>(null);
    const [photoPreview, setPhotoPreview] = useState<string | null>(null);

    useEffect(() => {
        if (currentUser?.uid) {
            // Load existing profile from DB to pre-fill
            getUserProfile(currentUser.uid).then(profile => {
                if (profile) {
                    setFormData({
                        displayName: profile.displayName || '',
                        phone: profile.emergencyContact?.phone || '', 
                        nationality: profile.nationality || 'Nigeria',
                        nin: profile.nin || '',
                        dob: profile.dob || '',
                        bloodType: profile.bloodType || '',
                        genotype: profile.genotype || ''
                    });
                    if (profile.photoURL) {
                        setPhotoPreview(profile.photoURL);
                    }
                } else if (currentUser.displayName) {
                    setFormData(prev => ({ ...prev, displayName: currentUser.displayName || '' }));
                }
            });
        }
    }, [currentUser]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setPhotoFile(file);
            setPhotoPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const firebaseUser = auth.currentUser;
        if (!firebaseUser) {
            toast.error("You must be logged in to update profile");
            return;
        }

        setIsLoading(true);
        try {
            let photoURL = firebaseUser.photoURL;

            // 1. Upload new photo if selected
            if (photoFile) {
                const storageRef = ref(storage, `users/${firebaseUser.uid}/profile_${Date.now()}`);
                const snapshot = await uploadBytes(storageRef, photoFile);
                photoURL = await getDownloadURL(snapshot.ref);
            }

            // 2. Update Auth Profile
            await updateProfile(firebaseUser, {
                displayName: formData.displayName,
                photoURL: photoURL
            });

            // 3. Update Firestore Document
            const userRef = doc(db, 'users', firebaseUser.uid);
            await updateDoc(userRef, {
                displayName: formData.displayName,
                photoURL: photoURL,
                nationality: formData.nationality,
                nin: formData.nin,
                dob: formData.dob,
                bloodType: formData.bloodType,
                genotype: formData.genotype,
                updatedAt: new Date()
            });

            toast.success('Profile updated successfully');
            navigate('/settings');
        } catch (error) {
            console.error('Error updating profile:', error);
            toast.error('Failed to update profile');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex-1 overflow-y-auto bg-slate-50 text-slate-900 font-display min-h-screen relative p-6 md:p-10">
            <div className="max-w-2xl mx-auto">
                <button onClick={() => navigate('/settings')} className="text-slate-500 hover:text-primary mb-6 flex items-center gap-2 text-sm font-medium">
                    <span className="material-symbols-outlined text-lg">arrow_back</span>
                    Back to Settings
                </button>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                        <h1 className="text-xl font-bold text-slate-900">Edit Profile</h1>
                        <p className="text-sm text-slate-500">Update your personal information and public profile.</p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="p-6 space-y-6">
                        {/* Photo Upload */}
                        <div className="flex flex-col items-center gap-4 py-4">
                            <div className="relative group cursor-pointer">
                                <div className="w-32 h-32 rounded-full ring-4 ring-slate-50 bg-slate-100 flex items-center justify-center overflow-hidden bg-cover bg-center"
                                     style={{ backgroundImage: photoPreview ? `url(${photoPreview})` : undefined }}
                                >
                                    {!photoPreview && <span className="material-symbols-outlined text-5xl text-slate-300">person</span>}
                                </div>
                                <label className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                    <span className="material-symbols-outlined text-white text-3xl">add_a_photo</span>
                                    <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                                </label>
                            </div>
                            <span className="text-sm text-slate-500">Click to upload new picture</span>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
                                <input 
                                    type="text" 
                                    required
                                    value={formData.displayName}
                                    onChange={e => setFormData({...formData, displayName: e.target.value})}
                                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">National Identity Number (NIN)</label>
                                    <input 
                                        type="text" 
                                        value={formData.nin}
                                        onChange={e => setFormData({...formData, nin: e.target.value})}
                                        className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                        placeholder="11-digit NIN"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Date of Birth</label>
                                    <input 
                                        type="date" 
                                        value={formData.dob}
                                        onChange={e => setFormData({...formData, dob: e.target.value})}
                                        className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Blood Group</label>
                                    <select 
                                        value={formData.bloodType}
                                        onChange={e => setFormData({...formData, bloodType: e.target.value})}
                                        className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                    >
                                        <option value="">Select Blood Group</option>
                                        <option value="A+">A+</option>
                                        <option value="A-">A-</option>
                                        <option value="B+">B+</option>
                                        <option value="B-">B-</option>
                                        <option value="AB+">AB+</option>
                                        <option value="AB-">AB-</option>
                                        <option value="O+">O+</option>
                                        <option value="O-">O-</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Genotype</label>
                                    <select 
                                        value={formData.genotype}
                                        onChange={e => setFormData({...formData, genotype: e.target.value})}
                                        className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                    >
                                        <option value="">Select Genotype</option>
                                        <option value="AA">AA</option>
                                        <option value="AS">AS</option>
                                        <option value="SS">SS</option>
                                        <option value="AC">AC</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Nationality</label>
                                <select 
                                    value={formData.nationality}
                                    onChange={e => setFormData({...formData, nationality: e.target.value})}
                                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                >
                                    <option value="Nigeria">Nigeria</option>
                                    <option value="Ghana">Ghana</option>
                                    <option value="Kenya">Kenya</option>
                                    <option value="South Africa">South Africa</option>
                                    <option value="United States">United States</option>
                                    <option value="United Kingdom">United Kingdom</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            
                            {/* Note: Phone update might require Auth credential re-verification if changing Auth phone, 
                                but here we assume it's just profile data */}
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                            <button 
                                type="button"
                                onClick={() => navigate('/settings')}
                                className="px-5 py-2.5 bg-white border border-slate-300 text-slate-700 font-bold rounded-lg hover:bg-slate-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                type="submit"
                                disabled={isLoading}
                                className="px-5 py-2.5 bg-primary text-white font-bold rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                            >
                                {isLoading && <span className="material-symbols-outlined animate-spin text-lg">sync</span>}
                                {isLoading ? 'Saving...' : 'Save Changes'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};
