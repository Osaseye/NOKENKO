import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '@/services/firebase';
import { createUserProfile } from '@/services/db/userService';
import toast from 'react-hot-toast';

export const ProviderRegisterPage = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    licenseNumber: '',
    email: '',
    facility: '',
    password: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const generateDoctorId = () => {
      const random = Math.floor(Math.random() * 900000) + 100000;
      const year = new Date().getFullYear().toString().slice(-2);
      return `DR-${year}-${random}`;
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    const { firstName, lastName, licenseNumber, email, facility, password } = formData;
    if (!firstName || !lastName || !licenseNumber || !email || !facility || !password) {
      setError('All fields are required.');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
        // 1. Create Auth User
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // 2. Update Auth Profile
        const fullName = `Dr. ${firstName} ${lastName}`;
        await updateProfile(user, {
            displayName: fullName
        });

        // 3. Generate Nokenko ID
        const nokenkoId = generateDoctorId();

        // 4. Create Database Profile
        await createUserProfile(user.uid, {
            email,
            displayName: fullName,
            role: 'provider',
            nokenkoId,
            facility,
            professionalInfo: {
                // licenseNumber is mapped to medicalLicenseNumber in the interface or needs to be added
                // but checking schema again, medicalLicenseNumber is top level. licenseNumber might be inside prof info in some legacy code?
                // Schema says: professionalInfo?: { specialty?, bio?, yearsExperience? }
                // Schema also says top level: medicalLicenseNumber?: string; licenseNumber?: string;
                specialty: 'General Practice' // Default
            },
            medicalLicenseNumber: licenseNumber
        });

        toast.success("Account created successfully!");
        navigate('/doctor/onboarding'); // Or dashboard if no onboarding needed
        
    } catch (err: any) {
        console.error("Registration Error:", err);
        setError(err.message || 'Failed to register. Please try again.');
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="relative h-screen w-full flex flex-col lg:flex-row overflow-hidden font-display bg-background-light text-slate-900 antialiased selection:bg-primary selection:text-white">
      {/* Left Split: Branding Panel */}
      <div className="relative hidden lg:flex w-4/12 xl:w-5/12 bg-primary flex-col justify-between p-6 lg:p-8 text-white overflow-hidden shrink-0 order-first lg:sticky lg:top-0 lg:h-screen lg:max-h-screen">
        {/* Desktop: use the provided BP image */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center filter brightness-75" 
          aria-hidden="true"
          style={{ backgroundImage: "url('/provider-bp.jpg')" }}
        />

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 z-0 bg-black/55" />

        {/* Subtle decorative blobs */}
        <div className="absolute top-1/4 right-0 w-24 h-24 bg-black/20 rounded-full filter blur-2xl opacity-10 animate-blob"></div>
        <div className="absolute bottom-1/4 left-0 w-24 h-24 bg-black/20 rounded-full filter blur-2xl opacity-10 animate-blob animation-delay-2000"></div>
        
        {/* Header / Logo Area */}
        <header className="relative z-10 flex items-center gap-3">
          <div className="flex items-center justify-center size-10 text-white p-1">
            <img src="/icon.png" alt="Nokenko Icon" className="w-full h-full object-contain" />
          </div>
          <span className="font-display font-bold text-2xl tracking-tight text-white">
             Nokenko
          </span>
        </header>
        
        {/* Hero Content */}
        <div className="relative z-10 mt-auto mb-8 max-w-xl">
          <h2 className="text-2xl lg:text-3xl font-bold leading-tight tracking-tight mb-4">
            Advancing Healthcare Through Digital Unity
          </h2>
          <p className="text-sm text-blue-100/85 font-medium leading-snug max-w-sm">
            The Portable Digital Health Twin platform ensures continuity of care across all Nigerian facilities.
          </p>
        </div>
        
        {/* Bottom Stats / Trust Indicators */}
        <div className="relative z-10 flex flex-wrap gap-4 text-xs font-medium text-blue-100/80 border-t border-white/10 pt-6">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">verified_user</span>
            <span>NDPR Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">lock</span>
            <span>AES-256 Encryption</span>
          </div>
        </div>
      </div>

      {/* Right Split: Registration Form */}
      <div className="relative flex-1 flex flex-col lg:justify-start justify-center items-center p-3 sm:p-6 lg:p-8 bg-white overflow-y-auto h-screen no-scrollbar">
        {/* Top Right: Contact Link */}
        <div className="absolute top-6 right-6 lg:top-10 lg:right-10 hidden sm:block">
          <a className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors flex items-center gap-2" href="#">
            <span className="material-symbols-outlined text-[18px]">support_agent</span>
            Contact Support
          </a>
        </div>

        {/* Mobile header: icon + app name centered */}
        <div className="lg:hidden w-full flex flex-col items-center gap-2 mb-4">
          <img src="/icon.png" alt="Nokenko" className="w-14 h-14 object-contain" />
          <span className="font-display font-semibold text-lg text-slate-900">Nokenko</span>
        </div>
        
        <div className="w-full max-w-[340px] flex flex-col gap-5 pt-32 lg:pt-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {/* Headings */}
          <div className="text-center lg:text-left space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 mb-1">
              <span className="material-symbols-outlined text-primary text-[14px]">verified_user</span>
              <span className="text-[10px] font-bold text-primary uppercase tracking-wide">HCP Registration</span>
            </div>
            <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Practitioner Portal</h2>
            <p className="text-slate-500 text-sm">Complete your verification to join the system.</p>
          </div>
          
          {/* Main Form */}
          <form className="flex flex-col gap-4" onSubmit={handleRegister}>
            
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100 flex items-start gap-2 animate-in fade-in slide-in-from-top-1">
                <span className="material-symbols-outlined text-[18px] mt-0.5">error</span>
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              {/* First Name */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700 ml-1">First Name</label>
                <input 
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full h-10 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 px-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm text-sm" 
                  placeholder="e.g. Adebayo" 
                  type="text"
                />
              </div>
              {/* Last Name */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700 ml-1">Last Name</label>
                <input 
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full h-10 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 px-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm text-sm" 
                  placeholder="e.g. Ogunlesi" 
                  type="text"
                />
              </div>
            </div>

            {/* License ID Field */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700 ml-1">License Number</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-400 text-[20px]">id_card</span>
                </div>
                <input 
                  name="licenseNumber"
                  value={formData.licenseNumber}
                  onChange={handleInputChange}
                  className="w-full h-10 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm text-sm" 
                  placeholder="MDCN Number" 
                  type="text"
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700 ml-1">Official Email</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-400 text-[20px]">mail</span>
                </div>
                <input 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full h-10 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm text-sm" 
                  placeholder="dr.adebayo@hospital.com" 
                  type="email"
                />
              </div>
            </div>
            
            {/* Facility Select */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700 ml-1">Facility</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-400 text-[20px]">domain</span>
                </div>
                <input 
                  name="facility"
                  value={formData.facility}
                  onChange={handleInputChange}
                  className="w-full h-10 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm text-sm" 
                  placeholder="Enter your Hospital or Clinic Name" 
                  type="text"
                />
              </div>
            </div>
            
            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700 ml-1">Create Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-400 text-[20px]">lock</span>
                </div>
                <input 
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full h-10 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm text-sm" 
                  placeholder="Minimum 8 characters" 
                  type="password"
                />
              </div>
            </div>
            
            {/* Submit Button */}
            <button 
              className="w-full h-10 mt-2 bg-primary hover:bg-blue-800 text-white font-semibold rounded-lg shadow transition-all transform active:scale-[0.99] flex items-center justify-center gap-2 text-sm disabled:opacity-70 disabled:cursor-not-allowed" 
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (
                 <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[18px]">person_add</span>
                  Register Practitioner
                </>
              )}
            </button>
          </form>
          
          {/* Security Badge */}
          <div className="pt-4 border-t border-slate-200">
            <div className="flex items-start gap-2 p-2.5 rounded-lg bg-slate-100">
              <span className="material-symbols-outlined text-[18px] text-slate-400 shrink-0">encrypted</span>
              <p className="text-[10px] text-slate-500 leading-tight">
                Secure Portal - False declaration of licensure is a punishable offense.
              </p>
            </div>
          </div>
          
          {/* Login Link */}
          <div className="text-center pt-2">
            <p className="text-sm text-slate-600">
              Already registered? 
              <Link to="/auth/provider-login" className="font-semibold text-primary hover:underline ml-1">
                 Login here
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto w-full py-4 px-6 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-2 text-center md:text-left">
          <p className="text-[10px] text-slate-400">
            © 2026 FMOH Nigeria. Authorized Personnel Only.
          </p>
          <div className="flex gap-3">
             <span className="text-[10px] text-slate-400">v2.4.1</span>
             <span className="flex items-center gap-1 text-[10px] text-green-600 font-medium">
               <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
               System Online
             </span>
          </div>
        </div>
      </div>
    </div>
  );
};
