import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const ConsentStep = () => {
    const navigate = useNavigate();
    const [accepted, setAccepted] = useState(false);

    const handleAccept = () => {
        if (!accepted) return;
        navigate('/onboarding/success');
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
                                onClick={() => setAccepted(!accepted)}
                            >
                                <div className="flex items-center h-5 mt-0.5">
                                    <input 
                                        id="consent" 
                                        type="checkbox" 
                                        checked={accepted}
                                        onChange={(e) => setAccepted(e.target.checked)}
                                        className="w-5 h-5 border-slate-300 rounded text-primary focus:ring-primary cursor-pointer accent-primary"
                                    />
                                </div>
                                <div className="flex flex-col gap-0.5 pointer-events-none">
                                    <label className="font-bold text-slate-800 text-sm">I agree to the Policy</label>
                                    <p className="text-slate-500 text-xs">I agree to Terms & NDPR Compliance.</p>
                                </div>
                            </div>
                            
                            <div className="pt-2 flex gap-4">
                                <button 
                                    onClick={handleDecline}
                                    className="flex-1 h-12 rounded-xl border-2 border-slate-100 font-bold text-slate-500 hover:border-slate-300 hover:text-slate-700 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button 
                                    onClick={handleAccept}
                                    disabled={!accepted}
                                    className="flex-[2] bg-primary hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold h-12 rounded-xl shadow-lg hover:shadow-primary/30 transition-all flex items-center justify-center gap-2 group text-base"
                                >
                                    Create My Twin
                                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">rocket_launch</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};
