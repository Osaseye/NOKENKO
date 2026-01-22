import React from 'react';
import { Link } from 'react-router-dom';

export const ProviderLoginPage = () => {
  return (
    <div className="flex min-h-screen w-full flex-row overflow-hidden bg-background-light text-slate-900 font-display transition-colors duration-200">
      {/* Left Column: Visuals & Context (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-5/12 relative flex-col justify-between bg-primary overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            className="h-full w-full object-cover opacity-20 mix-blend-overlay grayscale" 
            alt="Abstract medical technology background with digital data visualization" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsu1NGJacQXi064QjYkTLy7B1shXC_pWxnrk7pyKJrWaCmYsMefYsfCtDqcz7yFMqd1SF3-NcBpmsesycLj2_4yGKvBeoHVK4Ko_N4O142WWD2Tbh7C5arDq-fBlMcQBnlsmlZVIwsxsbizr4xx7S6gF0_PeBBEU6Kjbpb5wPNl2sJ7FTlzlvCsMyxsKiOU3yIvFd2HzqjQU64KOh3-xLQCcDz-3kgX2wlyPFp9TuvHiN2hyxt7bAD-TpgyELpnAAJUo9RuNlZOncD"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/90 to-blue-900/90 mix-blend-multiply"></div>
        </div>
        
        {/* Top Brand Area */}
        <div className="relative z-10 p-12">
          <div className="flex items-center gap-3 text-white">
            <div className="flex items-center justify-center rounded-lg bg-white/20 p-2 backdrop-blur-md">
              <span className="material-symbols-outlined text-3xl">health_and_safety</span>
            </div>
            <div>
              <h1 className="text-xl font-bold leading-none tracking-tight">Unified Health Record</h1>
              <p className="text-xs font-medium text-blue-100 opacity-80 mt-1">Federal Ministry of Health Nigeria</p>
            </div>
          </div>
        </div>
        
        {/* Middle Quote/Context */}
        <div className="relative z-10 px-12 py-6">
          <h2 className="text-4xl font-bold text-white leading-tight mb-6">Advancing Healthcare <br/>Through Digital Unity.</h2>
          <div className="w-16 h-1 bg-blue-300 rounded mb-6"></div>
          <p className="text-blue-100 text-lg leading-relaxed max-w-md">
            The Portable Digital Health Twin platform ensures continuity of care across all Nigerian facilities. Secure, reliable, and instant access for licensed practitioners.
          </p>
        </div>
        
        {/* Bottom Stats */}
        <div className="relative z-10 p-12 bg-black/10 backdrop-blur-sm border-t border-white/10 flex justify-between">
          <div>
            <p className="text-2xl font-bold text-white">2.4M+</p>
            <p className="text-sm text-blue-200">Patient Records</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">99.9%</p>
            <p className="text-sm text-blue-200">Uptime</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">256-bit</p>
            <p className="text-sm text-blue-200">AES Encryption</p>
          </div>
        </div>
      </div>

      {/* Right Column: Login Form */}
      <div className="w-full lg:w-7/12 flex flex-col relative bg-white overflow-y-auto">
        {/* Mobile Header */}
        <div className="lg:hidden p-6 border-b border-slate-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3 text-primary">
            <span className="material-symbols-outlined text-3xl">health_and_safety</span>
            <span className="font-bold text-lg text-slate-900">UHR Nigeria</span>
          </div>
        </div>
        
        {/* Top Utility Bar */}
        <div className="w-full flex justify-end px-8 py-6 gap-6">
          <a className="text-sm font-medium text-slate-600 hover:text-primary transition-colors" href="#">Help Center</a>
          <a className="text-sm font-medium text-slate-600 hover:text-primary transition-colors" href="#">Verify License</a>
        </div>
        
        {/* Center Content */}
        <div className="flex-1 flex items-center justify-center p-6 md:p-12">
          <div className="w-full max-w-lg space-y-8">
            {/* Headings & Chips */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1">
                <span className="material-symbols-outlined text-primary text-[18px]">verified_user</span>
                <span className="text-xs font-semibold text-primary uppercase tracking-wide">HCP Portal Access</span>
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Doctor Secure Portal</h2>
                <p className="text-slate-500 text-base">Please enter your credentials to access the Unified Health Record system.</p>
              </div>
            </div>
            
            {/* Main Form */}
            <form className="space-y-6 mt-8" onSubmit={(e) => e.preventDefault()}>
              {/* License ID Field */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">Professional ID / License Number</label>
                <div className="relative flex items-center">
                  <input 
                    className="block w-full rounded-lg border-slate-200 bg-white text-slate-900 shadow-sm focus:border-primary focus:ring-primary sm:text-base py-3 pl-4 pr-12 h-14 placeholder:text-slate-400" 
                    placeholder="MDCN License Number (e.g. 123456)" 
                    type="text"
                  />
                  <div className="absolute right-0 top-0 bottom-0 flex items-center justify-center px-4 bg-slate-50 border-l border-slate-200 rounded-r-lg">
                    <span className="material-symbols-outlined text-slate-400">id_card</span>
                  </div>
                </div>
              </div>
              
              {/* Facility Select */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">Select Facility</label>
                <div className="relative">
                  <select 
                    className="block w-full appearance-none rounded-lg border-slate-200 bg-white text-slate-900 shadow-sm focus:border-primary focus:ring-primary sm:text-base py-3 pl-4 pr-12 h-14"
                    defaultValue=""
                  >
                    <option disabled value="">Search for hospital or clinic...</option>
                    <option value="LUTH">Lagos University Teaching Hospital</option>
                    <option value="UCH">University College Hospital, Ibadan</option>
                    <option value="NHA">National Hospital Abuja</option>
                    <option value="FMC">Federal Medical Centre, Ebute Metta</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                    <span className="material-symbols-outlined">domain</span>
                  </div>
                </div>
              </div>
              
              {/* Password Field */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-medium text-slate-700">Password</label>
                  <a className="text-sm font-medium text-primary hover:text-blue-700" href="#">Forgot password?</a>
                </div>
                <div className="relative flex items-center">
                  <input 
                    className="block w-full rounded-lg border-slate-200 bg-white text-slate-900 shadow-sm focus:border-primary focus:ring-primary sm:text-base py-3 pl-4 pr-12 h-14 placeholder:text-slate-400" 
                    placeholder="Enter your secure password" 
                    type="password"
                  />
                  <div className="absolute right-0 top-0 bottom-0 flex items-center justify-center px-4 bg-slate-50 border-l border-slate-200 rounded-r-lg cursor-pointer hover:bg-slate-100">
                    <span className="material-symbols-outlined text-slate-400">visibility</span>
                  </div>
                </div>
              </div>
              
              {/* Submit Button */}
              <button 
                className="group relative flex w-full justify-center rounded-lg bg-primary px-4 py-4 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all shadow-lg shadow-blue-500/30" 
                type="submit"
              >
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <span className="material-symbols-outlined group-hover:text-blue-200">lock_open</span>
                </span>
                Secure Login
              </button>
            </form>
            
            {/* Security Badge */}
            <div className="pt-6 border-t border-slate-200">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-100">
                <div className="shrink-0 text-slate-500 mt-0.5">
                  <span className="material-symbols-outlined text-[20px]">encrypted</span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900">Secure Medical Access - 256-bit Encryption</p>
                  <p className="text-xs text-slate-500 mt-1">
                    All activities are logged and monitored. Unauthorized access is a punishable offense under the National Health Act.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Register Link */}
            <div className="text-center">
              <p className="text-sm text-slate-600">
                Not registered on the Unified Platform? 
                <a className="font-medium text-primary hover:text-blue-700 ml-1" href="#">Register New Practitioner</a>
              </p>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="w-full py-6 px-8 border-t border-slate-200 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 bg-white">
          <p className="text-xs text-slate-500">
            © 2024 Federal Ministry of Health Nigeria. Authorized Personnel Only.
          </p>
          <div className="flex gap-4">
            <span className="text-xs text-slate-400">v2.4.1 (Stable)</span>
            <span className="flex items-center gap-1 text-xs text-green-600">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              System Operational
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
