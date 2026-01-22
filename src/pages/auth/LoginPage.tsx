import React, { useState, useEffect } from 'react';
import { Logo } from '@/components/common/Logo';
import { Link, useLocation } from 'react-router-dom';

export const LoginPage = () => {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const role = searchParams.get('role');
  const displayRole = role ? role.charAt(0).toUpperCase() + role.slice(1) : '';

  useEffect(() => {
    if (location.pathname.includes('join') || location.pathname.includes('register')) {
      setAuthMode('register');
    } else {
      setAuthMode('login');
    }
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen w-full flex flex-col lg:flex-row overflow-hidden font-display bg-background-light text-slate-900 antialiased selection:bg-primary selection:text-white">
      {/* Left Split: Branding Panel */}
      <div className="relative w-full lg:w-5/12 xl:w-1/2 bg-primary flex flex-col justify-between p-8 lg:p-12 xl:p-16 text-white overflow-hidden shrink-0 order-first">
        {/* Abstract Background Image */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center opacity-30 mix-blend-overlay" 
          aria-hidden="true"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAYT30EoH_niSOT2l2wehyoB04L4qgvYLsyWpxJma3ZkqnGFKUoZ_8NuqyxoaxffGceXmGBIKsTUOb_CPo_n1ll5JTLqWnaKa3GWB1f5e_TgJVKT9Cf1IjNTh5LJ27V3iV81NlSKfFe7seGbSCd_EX50FWpxbFutY7kdHGVL49Z7wl13N3J7c-xbgUdSV8BdD0MIpq-JoLUvj_tkmnuqc0eMLURS-a9Ep2xMsOKGHjjtHztGjnEjCmtguNxe9T7n8DX85k8qnQN-Z4j')" }}
        >
        </div>
        
        {/* Gradient Overlay for Readability */}
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-primary/90 via-primary/80 to-primary"></div>
        
        {/* Floating Decorative Elements (Abstract Shapes) */}
        <div className="absolute top-1/4 right-0 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        
        {/* Header / Logo Area */}
        <header className="relative z-10 flex items-center gap-3">
          <div className="flex items-center justify-center size-10 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white p-1">
             {/* Using the image from public folder as requested */}
            <img src="/icon.png" alt="Nokenko Icon" className="w-full h-full object-contain" />
          </div>
          <span className="font-display font-bold text-2xl tracking-tight text-white">
             Nokenko
          </span>
        </header>
        
        {/* Hero Content */}
        <div className="relative z-10 mt-auto mb-8 max-w-xl">
          <h2 className="text-4xl lg:text-5xl font-black leading-tight tracking-tight mb-6">
            Your Unified Health Record &amp; <br className="hidden xl:block"/>Digital Twin
          </h2>
          <p className="text-lg text-blue-100/90 font-medium leading-relaxed max-w-md">
            Secure, portable, and comprehensive healthcare data management for Nigeria. Access your medical history anywhere, anytime.
          </p>
        </div>
        
        {/* Trust Indicators */}
        <div className="relative z-10 flex flex-wrap gap-6 text-sm font-medium text-blue-100/80 border-t border-white/10 pt-8">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">verified_user</span>
            <span>NDPR Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">lock</span>
            <span>AES-256 Encryption</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">monitor_heart</span>
            <span>Real-time Sync</span>
          </div>
        </div>
      </div>
      
      {/* Right Split: Auth Form */}
      <div className="relative flex-1 flex flex-col justify-center items-center p-6 sm:p-12 lg:p-16 bg-white overflow-y-auto">
        {/* Top Right: Contact Link */}
        <div className="absolute top-6 right-6 lg:top-10 lg:right-10 hidden sm:block">
          <a className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors flex items-center gap-2" href="#">
            <span className="material-symbols-outlined text-[18px]">support_agent</span>
            Contact Support
          </a>
        </div>
        
        <div className="w-full max-w-[440px] flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {/* Welcome Headers */}
          <div className="text-center lg:text-left space-y-2">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              {authMode === 'login' 
                ? 'Welcome Back' 
                : (displayRole ? `Create ${displayRole} Account` : 'Get Started')
              }
            </h2>
            <p className="text-slate-500 text-base">
              {authMode === 'login' 
                ? 'Please enter your details to access your dashboard.' 
                : (role === 'provider' 
                    ? 'Join the network of healthcare professionals.' 
                    : 'Create your secure health identity in minutes.')
              }
            </p>
          </div>
          
          {/* Segmented Control (Toggle) */}
          <div className="bg-slate-100 p-1.5 rounded-xl flex relative">
            <div 
              className={`w-1/2 h-full absolute top-0 left-0 p-1.5 pointer-events-none transition-all duration-300 ${authMode === 'register' ? 'translate-x-full' : 'translate-x-0'}`}
            >
              {/* Animated background surface */}
              <div className="w-full h-full bg-white shadow-sm rounded-lg"></div>
            </div>
            
            <button 
              onClick={() => setAuthMode('login')}
              className={`flex-1 relative py-2.5 rounded-lg text-sm font-semibold text-center transition-all duration-200 z-10 ${authMode === 'login' ? 'text-primary' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Sign In
            </button>
            <button 
              onClick={() => setAuthMode('register')}
              className={`flex-1 relative py-2.5 rounded-lg text-sm font-semibold text-center transition-all duration-200 z-10 ${authMode === 'register' ? 'text-primary' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Create Account
            </button>
          </div>
          
          {/* Form */}
          <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
            {/* Name Input (Register Only) */}
            {authMode === 'register' && (
              <div className="space-y-1.5 animate-in slide-in-from-top-2 fade-in duration-300">
                <label className="text-sm font-semibold text-slate-700 ml-1" htmlFor="fullname">
                    Full Name
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors text-[20px]">person</span>
                  </div>
                  <input 
                    id="fullname" 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                  />
                </div>
              </div>
            )}

            {/* Email / Phone Input */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700 ml-1" htmlFor="email">
                Email or Phone Number
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors text-[20px]">mail</span>
                </div>
                <input 
                  id="email" 
                  type="text" 
                  placeholder="e.g. +234 800 000 0000"
                  className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                />
              </div>
            </div>
            
            {/* Password Input */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-semibold text-slate-700" htmlFor="password">
                  Password
                </label>
                {authMode === 'login' && (
                  <a className="text-xs font-semibold text-primary hover:text-blue-700 transition-colors" href="#">
                    Forgot password?
                  </a>
                )}
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors text-[20px]">lock</span>
                </div>
                <input 
                  id="password" 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••"
                  className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 pl-11 pr-11 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? 'visibility' : 'visibility_off'}
                  </span>
                </button>
              </div>
            </div>
            
            {/* Submit Button */}
            <button className="w-full h-12 mt-2 bg-primary hover:bg-blue-800 text-white font-bold rounded-xl shadow-lg shadow-primary/25 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 group">
              <span>{authMode === 'login' ? 'Secure Login' : 'Create Account'}</span>
              <span className="material-symbols-outlined text-[18px] group-hover:translate-x-0.5 transition-transform">arrow_forward</span>
            </button>
          </form>
          
          {/* Divider */}
          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="flex-shrink-0 mx-4 text-slate-400 text-xs font-medium uppercase tracking-wider">Or</span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>
          
          {/* Social Auth */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2.5 h-11 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.766 12.2764C23.766 11.4607 23.6999 10.6406 23.5588 9.83807H12.24V14.4591H18.7217C18.4528 15.9494 17.5885 17.2678 16.323 18.1056V21.1039H20.19C22.4608 19.0139 23.766 15.9274 23.766 12.2764Z" fill="#4285F4"></path>
                <path d="M12.24 24.0008C15.4765 24.0008 18.2059 22.9382 20.1945 21.1039L16.3275 18.1055C15.2517 18.8375 13.8627 19.252 12.2445 19.252C9.11388 19.252 6.45946 17.1399 5.50705 14.3003H1.5166V17.3912C3.55371 21.4434 7.7029 24.0008 12.24 24.0008Z" fill="#34A853"></path>
                <path d="M5.50253 14.3003C5.00236 12.8099 5.00236 11.1961 5.50253 9.70575V6.61481H1.51649C-0.18551 10.0056 -0.18551 14.0004 1.51649 17.3912L5.50253 14.3003Z" fill="#FBBC05"></path>
                <path d="M12.24 4.74966C13.9509 4.7232 15.6044 5.36697 16.8434 6.54867L20.2695 3.12262C18.1001 1.0855 15.2208 -0.034466 12.24 0.000808666C7.7029 0.000808666 3.55371 2.55822 1.5166 6.61481L5.50264 9.70575C6.45064 6.86173 9.10947 4.74966 12.24 4.74966Z" fill="#EA4335"></path>
              </svg>
              <span>Google</span>
            </button>
            <button className="flex items-center justify-center gap-2.5 h-11 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700">
              <span className="material-symbols-outlined text-green-600 text-[22px]">badge</span>
              <span>NIMC ID</span>
            </button>
          </div>
          
          {/* Footer Legal */}
          <div className="text-center pt-2">
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
              By continuing, you acknowledge that you have read and understood our 
              <a className="text-primary hover:underline font-medium ml-1" href="#">Terms of Service</a> and 
              <a className="text-primary hover:underline font-medium ml-1" href="#">NDPR Privacy Policy</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
