import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const IdentityStep = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    dob: '',
    gender: '',
    nin: '',
    photoDataUrl: '' // Added for PFP
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 500 * 1024) { // 500KB limit
        alert("Image must be smaller than 500KB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photoDataUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Load saved data on mount
  useEffect(() => {
    const saved = sessionStorage.getItem('onboarding_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Only merge available fields to avoid overwriting state with older structure
        setFormData(prev => ({ ...prev, ...parsed }));
      } catch (e) {
        console.error("Failed to parse saved onboarding data", e);
      }
    }
  }, []);

  // Save to storage on change
  useEffect(() => {
    if (formData.email || formData.fullName) {
        // Merge with existing session storage to keep other steps' data
        const currentStored = sessionStorage.getItem('onboarding_data');
        const parsedStored = currentStored ? JSON.parse(currentStored) : {};
        
        sessionStorage.setItem('onboarding_data', JSON.stringify({
            ...parsedStored,
            ...formData
        }));
    }
  }, [formData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/onboarding/health-profile', { state: formData });
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background-light text-slate-900 font-display transition-colors duration-200">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 px-6 lg:px-10 py-3 bg-white/90 backdrop-blur-md">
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
      <main className="flex-1 flex justify-center py-8 px-4 sm:px-6">
        <div className="flex flex-col w-full max-w-[480px]">
          {/* Progress Section */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2 px-1">
              <p className="text-primary text-xs font-bold uppercase tracking-wider">Identity</p>
              <p className="text-slate-400 text-xs font-bold">Step 1 of 4</p>
            </div>
            <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-1/4 rounded-full"></div>
            </div>
          </div>

          {/* Header */}
          <div className="mb-8 text-center lg:text-left">
            <h1 className="text-slate-900 text-2xl font-bold leading-tight mb-2">Personal Details</h1>
            <p className="text-slate-500 text-sm">Let’s set up your secure health profile. We'll verify this against your NIN.</p>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 mb-8">
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              
               {/* PFP Upload */}
               <div className="flex flex-col items-center gap-3">
                  <div className="relative w-24 h-24 rounded-full bg-slate-100 border-2 border-slate-200 flex items-center justify-center overflow-hidden group cursor-pointer hover:border-primary transition-colors">
                     {formData.photoDataUrl ? (
                        <img src={formData.photoDataUrl} alt="Preview" className="w-full h-full object-cover" />
                     ) : (
                        <span className="material-symbols-outlined text-4xl text-slate-300">add_a_photo</span>
                     )}
                     <input 
                        type="file" 
                        accept="image/*" 
                        className="absolute inset-0 opacity-0 cursor-pointer" 
                        onChange={handleFileChange}
                     />
                  </div>
                  <span className="text-xs text-slate-500 font-bold uppercase tracking-wide">Upload Photo</span>
               </div>

              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-700 text-sm font-bold" htmlFor="fullName">Full Legal Name</label>
                <input 
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 h-12 px-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm" 
                  id="fullName" 
                  placeholder="e.g. John Doe" 
                  required 
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-700 text-sm font-bold" htmlFor="email">Email Address</label>
                <input 
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 h-12 px-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm" 
                  id="email" 
                  placeholder="john@example.com" 
                  required 
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-700 text-sm font-bold" htmlFor="password">Create Password</label>
                <input 
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 h-12 px-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm" 
                  id="password" 
                  placeholder="••••••••" 
                  required 
                  type="password"
                  minLength={6}
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>

              {/* Date of Birth & Gender Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-700 text-sm font-bold" htmlFor="dob">Date of Birth</label>
                  <input 
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 h-12 px-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm" 
                    id="dob" 
                    required 
                    type="date"
                    value={formData.dob}
                    onChange={(e) => setFormData({...formData, dob: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-700 text-sm font-bold" htmlFor="gender">Gender</label>
                  <div className="relative">
                    <select 
                      className="w-full appearance-none rounded-lg border border-slate-200 bg-slate-50 h-12 px-4 pr-10 text-base text-slate-900 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all cursor-pointer shadow-sm" 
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
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none material-symbols-outlined text-lg">expand_more</span>
                  </div>
                </div>
              </div>

              {/* NIN Verification */}
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-700 text-sm font-bold flex items-center gap-2" htmlFor="nin">
                  National Identity Number (NIN)
                  <span className="material-symbols-outlined text-sm text-slate-400 cursor-help" title="Used for identity verification">help</span>
                </label>
                <div className="relative">
                   <input 
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 h-12 px-4 pl-12 text-base text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all letter-spacing-wide font-mono shadow-sm" 
                    id="nin" 
                    placeholder="2340 0000 0000" 
                    required 
                    type="text"
                    maxLength={14}
                    value={formData.nin}
                    onChange={(e) => setFormData({...formData, nin: e.target.value})}
                  />
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400">badge</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">We don't share this with third parties.</p>
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  className="w-full bg-primary hover:bg-blue-700 text-white font-bold h-12 rounded-xl shadow-lg hover:shadow-primary/30 transition-all flex items-center justify-center gap-2 group text-base"
                >
                  Continue
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </div>
            </form>
          </div>
          
          <div className="text-center">
            <p className="text-slate-500 text-xs">
              Already have an account? <button onClick={() => navigate('/auth/role-selection')} className="text-primary font-bold hover:underline">Log in</button>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};
