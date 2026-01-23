import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const VitalsStep = () => {
    const navigate = useNavigate();
    const [genotype, setGenotype] = useState('');
  
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      navigate('/onboarding/consent');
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
                  <p className="text-primary font-bold text-[11px] uppercase tracking-wider mb-1">Step 3 of 4</p>
                  <h1 className="text-slate-900 text-xl font-bold leading-tight">Vitals & Contact</h1>
                </div>
                <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded">75% Completed</span>
              </div>
              <div className="rounded-full bg-slate-200 h-1.5 overflow-hidden">
                <div className="h-full rounded-full bg-primary transition-all duration-500 ease-out" style={{ width: '75%' }}></div>
              </div>
            </div>
  
            {/* Form Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-6 flex flex-col gap-5">
              
              {/* Vitals Grid */}
              <div className="grid grid-cols-2 gap-4">
                 {/* Height */}
                 <div className="flex flex-col gap-1.5">
                    <label className="text-slate-700 text-[11px] font-bold uppercase tracking-wide">Height</label>
                    <div className="relative">
                        <input className="w-full rounded-lg border border-slate-200 bg-slate-50 h-10 px-3.5 text-sm text-slate-900 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm" placeholder="175" type="number" />
                        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[11px] font-bold uppercase tracking-tighter">cm</span>
                    </div>
                 </div>
                 
                 {/* Weight */}
                 <div className="flex flex-col gap-1.5">
                    <label className="text-slate-700 text-[11px] font-bold uppercase tracking-wide">Weight</label>
                    <div className="relative">
                        <input className="w-full rounded-lg border border-slate-200 bg-slate-50 h-10 px-3.5 text-sm text-slate-900 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm" placeholder="70" type="number" />
                        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[11px] font-bold uppercase tracking-tighter">kg</span>
                    </div>
                 </div>
              </div>

               {/* Genotype Select */}
               <div className="flex flex-col gap-1.5">
                <label className="text-slate-700 text-[11px] font-bold uppercase tracking-wide">Genotype</label>
                <div className="relative group">
                  <select 
                    className="appearance-none w-full bg-slate-50 border border-slate-200 rounded-lg text-slate-900 h-10 px-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all cursor-pointer shadow-sm" 
                    value={genotype}
                    onChange={(e) => setGenotype(e.target.value)}
                  >
                    <option disabled value="">Select Genotype</option>
                    <option value="AA">AA (Normal)</option>
                    <option value="AS">AS (Carrier)</option>
                    <option value="SS">SS (Sickle Cell)</option>
                    <option value="SC">SC</option>
                    <option value="Unknown">I don't know</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-slate-400">
                    <span className="material-symbols-outlined text-[18px]">expand_more</span>
                  </div>
                </div>
              </div>

               <div className="pt-2 border-t border-slate-100">
                  <h3 className="text-slate-900 text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                    <span className="material-symbols-outlined text-red-500 text-[18px]">emergency</span>
                    Emergency Contact
                  </h3>
                  
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Full Name</label>
                        <input className="w-full rounded-lg border border-slate-200 bg-slate-50 h-10 px-3.5 text-sm text-slate-900 focus:border-primary focus:ring-1 focus:ring-primary outline-none shadow-sm" placeholder="Next of Kin Name" type="text" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Phone Number</label>
                        <input className="w-full rounded-lg border border-slate-200 bg-slate-50 h-10 px-3.5 text-sm text-slate-900 focus:border-primary focus:ring-1 focus:ring-primary outline-none shadow-sm" placeholder="+234..." type="tel" />
                    </div>
                  </div>
               </div>
  
            </div>
  
            {/* Navigation Footer */}
            <div className="flex items-center justify-between pt-2">
              <button 
                type="button"
                onClick={() => navigate('/onboarding/health-profile')}
                className="flex items-center gap-1.5 text-slate-400 font-bold hover:text-slate-600 transition-colors px-4 py-2 text-xs uppercase tracking-wider"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                Back
              </button>
              <button 
                onClick={handleSubmit}
                className="flex items-center justify-center gap-2 bg-primary hover:bg-blue-900 text-white font-bold rounded-xl px-6 py-3 shadow-md shadow-primary/20 transition-all transform active:scale-95 text-sm"
              >
                Continue
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  };
