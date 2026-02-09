import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { registerCitizen, updateProfilePhoto } from '@/services/api/authService';
import toast from 'react-hot-toast';

export const ConsentStep = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    // Retrieve full dataset from storage if nav state is lost
    const getFullProfile = () => {
        const stored = sessionStorage.getItem('onboarding_data');
        if (stored) return JSON.parse(stored);
        return location.state || {}; 
    };

    const fullProfile = getFullProfile();

    const [accepted, setAccepted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleAccept = async () => {
        if (!accepted) return;
        setLoading(true);
        setError(null);
        
        try {
            // Generate Random Nokenko ID
            const randomId = "NOK-" + Math.floor(1000 + Math.random() * 9000) + "-" + Math.floor(100 + Math.random() * 900);
            const profileWithId = { ...fullProfile, nokenkoId: randomId };

            // Register user and create twin
            const user = await registerCitizen(
                profileWithId.email, 
                profileWithId.password, 
                profileWithId
            );

            // Upload Profile Photo if exists
            if (fullProfile.photoDataUrl) {
                // Convert base64 to blob? Or just use updateProfilePhoto helper I will create
                // Since updateProfilePhoto usually takes a File object, we need to convert DataURL to Blob or use a different service method
                // Simple Helper inside here since FileReader was used in Step 1
                const res = await fetch(fullProfile.photoDataUrl);
                const blob = await res.blob();
                const file = new File([blob], "profile.jpg", { type: "image/jpeg" });
                await updateProfilePhoto(user.uid, file);
            }
            
            // Clear storage on success, BUT keep some for Success Page to display
            const successData = { 
                name: fullProfile.fullName, 
                id: randomId, 
                photo: fullProfile.photoDataUrl 
            };
            sessionStorage.removeItem('onboarding_data');
            
            toast.success("Account created successfully!");
            navigate('/onboarding/success', { state: successData });
        } catch (err: any) {
            console.error("Onboarding Error:", err);
            
            // Helpful error mapping for common config issues
            if (err.code === 'auth/configuration-not-found') {
                setError("Firebase Auth is not enabled in the console. Please enable Email/Password provider.");
            } else if (err.code === 'auth/email-already-in-use') {
                setError("This email is already registered. Try logging in.");
            } else {
                setError(err.message || "Failed to create account. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleDecline = () => {
        // Option to go back or show a warning
        navigate('/onboarding/vitals');
    };

    return (
        <div className="flex min-h-screen w-full flex-col bg-background-light text-slate-900 font-display transition-colors duration-200">
            {/* Top Navigation */}
            <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-slate-200 bg-white/90 backdrop-blur-md px-6 lg:px-10 py-3">
                <div className="flex items-center gap-4 text-slate-900">
                    <div className="flex items-center gap-1.5 lg:gap-2">
                        <img src="/icon.png" alt="Nokenko Logo" className="w-8 h-8 lg:w-10 lg:h-10 object-contain" />
                        <span className="text-xl lg:text-2xl font-black tracking-tighter text-slate-900 font-display">Nokenko</span>
                    </div>
                </div>
                <div className="flex gap-4 items-center">
                    <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-slate-500 font-medium text-xs uppercase tracking-wider">
                        <span className="material-symbols-outlined text-[16px]">how_to_reg</span>
                        Onboarding
                    </div>
                </div>
            </header>

            <main className="flex-1 flex justify-center py-8 px-4 sm:px-6">
                <div className="flex flex-col w-full max-w-[480px]">
                    {/* Progress Bar Section */}
                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-2 px-1">
                            <div>
                                <p className="text-primary text-xs font-bold uppercase tracking-wider mb-0.5">Step 4 of 4</p>
                                <h1 className="text-slate-900 text-xl font-bold leading-tight">Final Authorization</h1>
                            </div>
                            <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded">95%</span>
                        </div>
                        <div className="rounded-full bg-slate-200 h-2 overflow-hidden">
                            <div className="h-full rounded-full bg-primary transition-all duration-500 ease-out" style={{ width: '95%' }}></div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col mb-8">
                        <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-teal-400 to-lime-500"></div>
                        
                        <div className="p-6 sm:p-8 flex flex-col gap-6">
                            <div className="flex flex-col gap-2">
                                <p className="text-slate-500 text-sm font-medium leading-relaxed">
                                    Please review and authorize the creation of your Nokenko Digital Health Twin. This enables us to unify your records.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { icon: 'security', title: 'Secure' },
                                    { icon: 'monitor_heart', title: 'Digital Twin' },
                                    { icon: 'gavel', title: 'Rights' },
                                    { icon: 'share', title: 'Consent' }
                                ].map((item, i) => (
                                    <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-3">
                                        <span className="material-symbols-outlined text-teal-500 text-xl">{item.icon}</span>
                                        <span className="font-bold text-slate-900 text-xs uppercase tracking-tight">{item.title}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-slate-700 text-xs font-bold uppercase tracking-wider">Privacy Policy & NDPR</label>
                                <div className="h-40 overflow-y-auto bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs text-slate-600 leading-relaxed shadow-inner">
                                    <p className="mb-3"><strong>1. Data Collection:</strong> We collect personal identification, biometric data, and medical history to establish your Unified Health Record.</p>
                                    <p className="mb-3"><strong>2. Purpose:</strong> Your data is used exclusively for healthcare delivery and managing your Digital Health Twin.</p>
                                    <p className="mb-3"><strong>3. Consent:</strong> By proceeding, you explicitly consent to processing sensitive personal data as described.</p>
                                    <p><strong>4. Rights:</strong> You retain the right to access, rectify, or withdraw your consent at any time.</p>
                                </div>
                            </div>

                            <div 
                                className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-colors cursor-pointer group select-none
                                    ${accepted ? 'bg-primary/5 border-primary/20' : 'bg-white border-slate-200 hover:border-slate-300'}`}
                                onClick={() => !loading && setAccepted(!accepted)}
                            >
                                <div className="flex items-center h-5 mt-0.5">
                                    <input 
                                        id="consent" 
                                        type="checkbox" 
                                        checked={accepted}
                                        onChange={(e) => setAccepted(e.target.checked)}
                                        disabled={loading}
                                        className="w-5 h-5 border-slate-300 rounded text-primary focus:ring-primary cursor-pointer accent-primary disabled:opacity-50"
                                    />
                                </div>
                                <div className="flex flex-col gap-0.5 pointer-events-none">
                                    <label className="font-bold text-slate-800 text-sm">I agree to the Policy</label>
                                    <p className="text-slate-500 text-xs">I agree to Terms & NDPR Compliance.</p>
                                </div>
                            </div>

                            {error && (
                                <div className="p-3 bg-red-50 text-red-600 text-xs rounded-lg border border-red-100">
                                    {error}
                                </div>
                            )}
                            
                            <div className="pt-2 flex gap-4">
                                <button 
                                    onClick={handleDecline}
                                    className="flex-1 h-12 rounded-xl border-2 border-slate-100 font-bold text-slate-500 hover:border-slate-300 hover:text-slate-700 transition-colors"
                                    disabled={loading}
                                >
                                    Cancel
                                </button>
                                <button 
                                    onClick={handleAccept}
                                    disabled={!accepted || loading}
                                    className="flex-[2] bg-primary hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold h-12 rounded-xl shadow-lg hover:shadow-primary/30 transition-all flex items-center justify-center gap-2 group text-base"
                                >
                                    {loading ? (
                                        <>
                                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                            Creating...
                                        </>
                                    ) : (
                                        <>
                                            Create My Twin
                                            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">rocket_launch</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};
