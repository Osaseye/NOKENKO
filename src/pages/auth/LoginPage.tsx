import { useState, useEffect, useRef } from 'react';
// import { Logo } from '@/components/common/Logo';
import { useLocation, useNavigate } from 'react-router-dom';
import { loginUser } from '@/services/api/authService';

export const LoginPage = () => {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fullname, setFullname] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const role = searchParams.get('role');
  const displayRole = role ? role.charAt(0).toUpperCase() + role.slice(1) : '';
  const rightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (location.pathname.includes('join') || location.pathname.includes('register')) {
      setAuthMode('register');
    } else {
      setAuthMode('login');
    }
  }, [location.pathname]);

  // When auth mode changes (Sign In <> Create Account) ensure right panel scrolls to top
  useEffect(() => {
    if (rightRef.current) {
      try { rightRef.current.scrollTo({ top: 0, behavior: 'smooth' }); } catch { rightRef.current.scrollTop = 0; }
    }
  }, [authMode]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Redirect register attempts to the dedicated onboarding flow
    if (authMode === 'register') {
      // Validation for Registration
      if (!fullname.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (!emailOrPhone.trim()) {
        setError('Please enter your email or phone.');
        return;
      }
      if (password.length < 8) {
        setError('Password must be at least 8 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }

      // Save entered data to pre-fill onboarding
      sessionStorage.setItem('onboarding_data', JSON.stringify({
          email: emailOrPhone,
          password: password,
          fullName: fullname
      }));
      
      navigate('/onboarding/identity');
      return;
    }

    // Validation
    if (!emailOrPhone.trim()) {
      setError('Please enter your email or phone.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);
    try {
        await loginUser(emailOrPhone, password);
        // Successful login will update AuthContext
        navigate('/dashboard');
    } catch (err: any) {
        console.error("Login failed:", err);
        setError("Invalid email or password. Please try again.");
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="relative h-screen w-full flex flex-col lg:flex-row overflow-hidden font-display bg-background-light text-slate-900 antialiased selection:bg-primary selection:text-white">
      {/* Left Split: Branding Panel */}
      <div className="relative hidden lg:flex w-4/12 xl:w-5/12 bg-primary flex-col justify-between p-6 lg:p-8 text-white overflow-hidden shrink-0 order-first lg:sticky lg:top-0 lg:h-screen lg:max-h-screen">
        {/* Desktop: use the provided BP image - place file at public/provider-bp.jpg */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center filter brightness-75" 
          aria-hidden="true"
          style={{ backgroundImage: "url('/provider-bp.jpg')" }}
        />

        {/* Dark overlay for readability (replaces blue gradient) */}
        <div className="absolute inset-0 z-0 bg-black/55" />

        {/* Subtle decorative blobs (reduced) */}
        <div className="absolute top-1/4 right-0 w-24 h-24 bg-black/20 rounded-full filter blur-2xl opacity-10 animate-blob"></div>
        <div className="absolute bottom-1/4 left-0 w-24 h-24 bg-black/20 rounded-full filter blur-2xl opacity-10 animate-blob animation-delay-2000"></div>
        
        {/* Header / Logo Area */}
        <header className="relative z-10 flex items-center gap-3">
          <div className="flex items-center justify-center size-10 text-white p-1">
             {/* Using the image from public folder as requested */}
            <img src="/icon.png" alt="Nokenko Icon" className="w-full h-full object-contain" />
          </div>
          <span className="font-display font-bold text-2xl tracking-tight text-white">
             Nokenko
          </span>
        </header>
        
        {/* Hero Content */}
        <div className="relative z-10 mt-auto mb-8 max-w-xl">
          <h2 className="text-2xl lg:text-3xl font-bold leading-tight tracking-tight mb-4">
            Your Unified Health Record &amp; Digital Twin
          </h2>
          <p className="text-sm text-blue-100/85 font-medium leading-snug max-w-sm">
            Secure, portable healthcare data. Access your medical history anywhere.
          </p>
        </div>
        
        {/* Trust Indicators */}
        <div className="relative z-10 flex flex-wrap gap-4 text-xs font-medium text-blue-100/80 border-t border-white/10 pt-6">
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
      <div ref={rightRef} className="relative flex-1 flex flex-col lg:justify-start justify-center items-center p-3 sm:p-6 lg:p-8 bg-white overflow-y-auto h-screen no-scrollbar">
        {/* Top Right: Contact Link */}
        <div className="absolute top-6 right-6 lg:top-10 lg:right-10 hidden sm:block">
          <a className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors flex items-center gap-2" href="#">
            <span className="material-symbols-outlined text-[18px]">support_agent</span>
            Contact Support
          </a>
        </div>

        {/* Mobile header: icon + app name centered (visible on small screens only) */}
        <div className="lg:hidden w-full flex flex-col items-center gap-2 mb-4">
          <img src="/icon.png" alt="Nokenko" className="w-14 h-14 object-contain" />
          <span className="font-display font-semibold text-lg text-slate-900">Nokenko</span>
        </div>

        <div className={`w-full max-w-[340px] flex flex-col gap-5 animate-in fade-in slide-in-from-bottom-4 duration-700 ${authMode === 'register' ? 'pt-16 lg:pt-16' : 'pt-8 lg:pt-16'}`} style={{ width: '100%' }}>
          {/* Welcome Headers */}     
          <div className="text-center lg:text-left space-y-2">
            <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">
              {authMode === 'login' 
                ? 'Welcome Back' 
                : (displayRole ? `Create ${displayRole} Account` : 'Get Started')
              }
            </h2>
            <p className="text-slate-500 text-sm">
              {authMode === 'login' 
                ? 'Please enter your details to access your dashboard.' 
                : (role === 'provider' 
                    ? 'Join the network of healthcare professionals.' 
                    : 'Create your secure health identity in minutes.')
              }
            </p>
          </div>
          
          {/* Segmented Control (Toggle) */}
          <div className="bg-slate-100 p-1 rounded-xl flex relative text-sm">
            <div 
              className={`w-1/2 h-full absolute top-0 left-0 p-1.5 pointer-events-none transition-all duration-300 ${authMode === 'register' ? 'translate-x-full' : 'translate-x-0'}`}
            >
              {/* Animated background surface */}
              <div className="w-full h-full bg-white shadow-sm rounded-lg"></div>
            </div>
            
            <button 
              onClick={() => setAuthMode('login')}
              className={`flex-1 relative py-2 rounded-lg text-sm font-medium text-center transition-all duration-200 z-10 ${authMode === 'login' ? 'text-primary' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Sign In
            </button>
            <button 
              onClick={() => setAuthMode('register')}
              className={`flex-1 relative py-2 rounded-lg text-sm font-medium text-center transition-all duration-200 z-10 ${authMode === 'register' ? 'text-primary' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Create Account
            </button>
          </div>
          
          {/* Form */}
          <form className="flex flex-col gap-5" onSubmit={handleLoginSubmit}>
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
                          value={fullname}
                          onChange={(e) => setFullname(e.target.value)}
                          className="w-full h-10 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm text-sm"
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
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                  className="w-full h-10 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm text-sm"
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-10 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm text-sm"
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

            {/* Confirm Password (Register Only) */}
            {authMode === 'register' && (
              <div className="space-y-1.5 animate-in slide-in-from-top-2 fade-in duration-300">
                <label className="text-sm font-semibold text-slate-700 ml-1" htmlFor="confirmPassword">
                    Confirm Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors text-[20px]">lock_reset</span>
                  </div>
                  <input
                    id="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full h-10 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm text-sm"
                  />
                </div>
              </div>
            )}
            
            {/* Submit Button */}
            {error && <p className="text-sm text-red-600 ml-1">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-10 mt-2 bg-primary disabled:opacity-60 hover:bg-blue-800 text-white font-semibold rounded-lg shadow transition-all transform active:scale-[0.99] flex items-center justify-center gap-2 text-sm"
            >
              <span>{loading ? (authMode === 'login' ? 'Signing in...' : 'Creating...') : (authMode === 'login' ? 'Secure Login' : 'Create Account')}</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform">arrow_forward</span>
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
