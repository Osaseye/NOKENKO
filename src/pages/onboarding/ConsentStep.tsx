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
        <div className="flex h-screen w-full flex-col bg-background-light text-slate-900 font-display transition-colors duration-200 overflow-hidden">
            {/* Top Navigation */}
            <header className="flex items-center justify-between whitespace-nowrap border-b border-slate-200 bg-white/80 backdrop-blur-md px-6 lg:px-10 py-3 z-50">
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

            <main className="flex-grow flex flex-col items-center justify-center p-4 sm:p-6 lg:p-10 overflow-y-auto no-scrollbar">
                <div className="w-full max-w-[420px] flex flex-col gap-6">
                    {/* Progress Bar Section */}
                    <div className="flex flex-col gap-3">
                        <div className="flex gap-6 justify-between items-end">
                            <div>
                                <p className="text-primary font-bold text-[11px] uppercase tracking-wider mb-1">Step 4 of 4</p>
                                <h1 className="text-slate-900 text-xl font-bold leading-tight">Final Authorization</h1>
                            </div>
                            <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded">95% Completed</span>
                        </div>
                        <div className="rounded-full bg-slate-200 h-1.5 overflow-hidden">
                            <div className="h-full rounded-full bg-primary transition-all duration-500 ease-out" style={{ width: '95%' }}></div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                        <div className="h-1 w-full bg-gradient-to-r from-blue-600 via-teal-400 to-lime-500"></div>
                        
                        <div className="p-5 sm:p-6 flex flex-col gap-5">
                            <div className="flex flex-col gap-1">
                                <p className="text-slate-500 text-xs font-medium leading-relaxed">
                                    Please review and authorize the creation of your Nokenko Digital Health Twin.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    { icon: 'security', title: 'Secure' },
                                    { icon: 'monitor_heart', title: 'Digital Twin' },
                                    { icon: 'gavel', title: 'Rights' },
                                    { icon: 'share', title: 'Consent' }
                                ].map((item, i) => (
                                    <div key={i} className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-teal-500 text-[18px]">{item.icon}</span>
                                        <span className="font-bold text-slate-900 text-[10px] uppercase tracking-tight">{item.title}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-slate-700 text-[10px] font-bold uppercase tracking-wider">Privacy Policy & NDPR</label>
                                <div className="h-32 overflow-y-auto bg-slate-50 border border-slate-200 rounded-lg p-3 text-[11px] text-slate-600 leading-relaxed shadow-inner no-scrollbar">
                                    <p className="mb-2"><strong>1. Data Collection:</strong> We collect personal identification, biometric data, and medical history to establish your Unified Health Record.</p>
                                    <p className="mb-2"><strong>2. Purpose:</strong> Your data is used exclusively for healthcare delivery and managing your Digital Health Twin.</p>
                                    <p className="mb-2"><strong>3. Consent:</strong> By proceeding, you explicitly consent to processing sensitive personal data as described.</p>
                                    <p><strong>4. Rights:</strong> You retain the right to access, rectify, or withdraw your consent at any time.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-3 rounded-lg bg-primary/[0.02] border border-primary/10 group cursor-pointer" onClick={() => setAccepted(!accepted)}>
                                <div className="flex items-center h-5">
                                    <input 
                                        id="consent" 
                                        type="checkbox" 
                                        checked={accepted}
                                        onChange={(e) => setAccepted(e.target.checked)}
                                        className="w-4 h-4 border-slate-300 rounded text-primary focus:ring-primary cursor-pointer"
                                    />
                                </div>
                                <div className="flex flex-col gap-0.5 pointer-events-none">
                                    <label className="font-bold text-slate-800 text-xs select-none">I agree to the Policy</label>
                                    <p className="text-slate-500 text-[10px]">Agree to Terms & NDPR Compliance.</p>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3">
                                <button 
                                    onClick={handleAccept}
                                    disabled={!accepted}
                                    className={`w-full py-3 rounded-xl font-bold shadow-md transition-all transform flex items-center justify-center gap-2 text-sm ${
                                        accepted 
                                        ? 'bg-primary text-white shadow-primary/20 active:scale-95' 
                                        : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
                                    }`}
                                >
                                    <span className="material-symbols-outlined text-[18px]">verified_user</span>
                                    Authorize & Complete
                                </button>
                                <button 
                                    onClick={handleDecline}
                                    className="w-full py-2 text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-widest transition-colors"
                                >
                                    Cancel Onboarding
                                </button>
                            </div>
                        </div>
                    </div>
                </div>  
            </main>
        </div>
    );
};
