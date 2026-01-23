import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const IdentityStep = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    dob: '',
    gender: '',
    nin: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/onboarding/health-profile');
  };

  return (
    <div className="flex h-screen w-full flex-col bg-background-light text-slate-900 font-display transition-colors duration-200 overflow-hidden">
      {/* Top Navigation */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 px-6 lg:px-10 py-3 bg-white z-50">
        <div className="flex items-center gap-4">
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

      {/* Main Content Area */}
      <main className="flex-1 flex justify-center py-6 px-4 overflow-y-auto no-scrollbar">
        <div className="flex flex-col w-full max-w-[420px]">
          {/* Progress Section */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-1.5 px-1">
              <p className="text-primary text-[11px] font-bold uppercase tracking-wider">Identity</p>
              <p className="text-slate-400 text-[11px] font-bold">Step 1 of 4</p>
            </div>
            <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-1/4 rounded-full"></div>
            </div>
          </div>

          {/* Header */}
          <div className="mb-6 text-center lg:text-left">
            <h1 className="text-slate-900 text-xl font-bold leading-tight mb-1">Personal Details</h1>
            <p className="text-slate-500 text-xs">Let’s set up your secure health profile.</p>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-6 mb-8">
            <form className="flex flex-col gap-4 text-sm" onSubmit={handleSubmit}>
              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-700 text-xs font-bold" htmlFor="fullName">Full Legal Name</label>
                <input 
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 h-10 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm" 
                  id="fullName" 
                  placeholder="e.g. John Doe" 
                  required 
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                />
              </div>

              {/* Date of Birth & Gender Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-700 text-xs font-bold" htmlFor="dob">Date of Birth</label>
                  <input 
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 h-10 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm" 
                    id="dob" 
                    required 
                    type="date"
                    value={formData.dob}
                    onChange={(e) => setFormData({...formData, dob: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-700 text-xs font-bold" htmlFor="gender">Gender</label>
                  <div className="relative">
                    <select 
                      className="w-full appearance-none rounded-lg border border-slate-200 bg-slate-50 h-10 px-3.5 pr-8 text-sm text-slate-900 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all cursor-pointer shadow-sm" 
                      id="gender"
                      required
                      value={formData.gender}
                      onChange={(e) => setFormData({...formData, gender: e.target.value})}
                    >
                      <option disabled value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[18px]">expand_more</span>
                  </div>
                </div>
              </div>

              {/* NIN Input */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-slate-700 text-xs font-bold" htmlFor="nin">NIN (11 Digits)</label>
                  <span className="text-[10px] text-slate-400 font-medium italic">Highly Recommended</span>
                </div>
                <div className="relative">
                  <input 
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 h-10 pl-10 pr-4 text-sm tracking-widest font-mono text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm" 
                    id="nin" 
                    maxLength={11} 
                    placeholder="00000000000" 
                    type="text"
                    value={formData.nin}
                    onChange={(e) => setFormData({...formData, nin: e.target.value})}
                  />
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <span className="material-symbols-outlined text-[18px]">badge</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <button className="mt-2 w-full h-11 bg-primary hover:bg-blue-900 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2" type="submit">
                <span>Continue to Health Profile</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </form>
          </div>

          {/* Footer Links */}
          <div className="text-center">
             <p className="text-slate-400 text-[11px]">Your data is encrypted and stored locally on your device.</p>
          </div>
        </div>
      </main>
    </div>
  );
};
