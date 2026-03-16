import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'; // Using standard updateProfile
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/services/firebase';
import { toast } from 'sonner';
import type { UserProfile } from '@/types/schema';

export const AdminRegisterPage = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        fullName: '',
        hospitalName: ''
    });

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!formData.email || !formData.password || !formData.fullName || !formData.hospitalName) {
            toast.error("All fields are required");
            return;
        }

        setIsLoading(true);
        const loadToast = toast.loading("Creating admin account...");

        try {
            // 1. Create User in Auth
            const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
            const user = userCredential.user;

            // 2. Setup Profile Object
            const newAdminProfile: UserProfile = {
                uid: user.uid,
                email: user.email!,
                displayName: formData.fullName,
                role: 'hospital_admin',
                createdAt: serverTimestamp() as any,
                updatedAt: serverTimestamp() as any,
                facility: formData.hospitalName,
                nokenkoId: `ADMIN-${Date.now().toString().slice(-4)}`, // Simple ID generation
                onboardingStatus: 'completed'
            };

            // 3. Save to Firestore
            await setDoc(doc(db, "users", user.uid), newAdminProfile);

            // 4. Update Auth Profile (Display Name)
            await updateProfile(user, {
                displayName: formData.fullName
            });

            toast.success("Admin Account Created Successfully!", { id: loadToast });
            navigate('/admin/dashboard');

        } catch (error: any) {
            console.error("Registration Error: ", error);
            toast.error(error.message || "Failed to create account", { id: loadToast });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4 font-display">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-slate-900">Admin Setup</h1>
                    <p className="text-sm text-slate-500 mt-2">Create a root Hospital Administrator account</p>
                </div>

                <form onSubmit={handleRegister} className="flex flex-col gap-4">
                    <div>
                        <label className="text-sm font-semibold text-slate-700 mb-1 block">Full Name</label>
                        <input 
                            type="text"
                            placeholder="e.g. Dr. John Doe (Admin)"
                            className="w-full h-11 px-4 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            value={formData.fullName}
                            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        />
                    </div>

                    <div>
                        <label className="text-sm font-semibold text-slate-700 mb-1 block">Hospital Name</label>
                        <input 
                            type="text"
                            placeholder="e.g. Lagos General Hospital"
                            className="w-full h-11 px-4 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            value={formData.hospitalName}
                            onChange={(e) => setFormData({...formData, hospitalName: e.target.value})}
                        />
                    </div>

                    <div>
                        <label className="text-sm font-semibold text-slate-700 mb-1 block">Admin Email</label>
                        <input 
                            type="email"
                            placeholder="admin@hospital.com"
                            className="w-full h-11 px-4 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                    </div>

                    <div>
                        <label className="text-sm font-semibold text-slate-700 mb-1 block">Password</label>
                        <input 
                            type="password"
                            placeholder="••••••••"
                            className="w-full h-11 px-4 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            value={formData.password}
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                        />
                    </div>

                    <button 
                        type="submit"
                        disabled={isLoading}
                        className="mt-4 w-full h-11 bg-primary text-white font-bold rounded-lg hover:bg-blue-800 transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
                    >
                        {isLoading && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                        Create Admin Account
                    </button>
                    
                    <p className="text-xs text-center text-slate-400 mt-4">
                        This is a restricted setup page. Please remove or secure this route after initial setup.
                    </p>
                </form>
            </div>
        </div>
    );
};