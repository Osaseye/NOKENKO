import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '@/components/common/Logo';

export const RoleSelectionPage = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role: 'patient' | 'provider') => {
    // Navigate to the appropriate page based on role
    if (role === 'provider') {
        navigate('/auth/provider-login');
    } else {
        navigate(`/auth/join?role=${role}`);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden font-display bg-background-light text-slate-900 p-6">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[100px]"></div>
        <div 
           className="absolute inset-0 opacity-40"
           style={{
             backgroundImage: 'linear-gradient(rgba(31, 58, 138, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(31, 58, 138, 0.03) 1px, transparent 1px)',
             backgroundSize: '30px 30px'
           }}
        ></div>
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center">
        {/* Header */}
        <div className="mb-12 text-center">
          <Link to="/" className="inline-block mb-8 hover:opacity-80 transition-opacity">
            <div className="flex items-center gap-2 justify-center">
              <div className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm border border-slate-100 p-1">
                <img src="/icon.png" alt="Nokenko Icon" className="w-full h-full object-contain" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-primary">
                Nokenko
              </span>
            </div>
          </Link>
          
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
            How will you use Nokenko?
          </h1>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Select your account type to get started with the appropriate features and access levels.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 w-full max-w-4xl">
          
          {/* Patient Card */}
          <button 
            onClick={() => handleRoleSelect('patient')}
            className="group relative flex flex-col items-start p-8 bg-white hover:bg-slate-50 border border-slate-200 hover:border-primary/50 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 text-left"
          >
            <div className="w-14 h-14 rounded-2xl bg-blue-50 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-3xl">person</span>
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
              Patient
            </h3>
            <p className="text-slate-500 mb-6 leading-relaxed">
              I want to manage my personal health records, view my digital twin, and access care services.
            </p>
            
            <div className="mt-auto flex items-center text-sm font-bold text-primary opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              Create Patient Account <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
            </div>
            
            {/* Selection Ring */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/10 rounded-3xl pointer-events-none"></div>
          </button>

          {/* Provider Card */}
          <button 
            onClick={() => handleRoleSelect('provider')}
            className="group relative flex flex-col items-start p-8 bg-white hover:bg-slate-50 border border-slate-200 hover:border-secondary/50 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-secondary/5 transition-all duration-300 text-left"
          >
            <div className="w-14 h-14 rounded-2xl bg-teal-50 text-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-3xl">medical_services</span>
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-secondary transition-colors">
              Healthcare Provider
            </h3>
            <p className="text-slate-500 mb-6 leading-relaxed">
              I am a doctor, nurse, or specialist looking to access patient records and manage clinical workflows.
            </p>
            
            <div className="mt-auto flex items-center text-sm font-bold text-secondary opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              Create Provider Account <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
            </div>

            {/* Selection Ring */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-secondary/10 rounded-3xl pointer-events-none"></div>
          </button>

        </div>

        {/* Footer Link */}
        <div className="mt-12 text-center text-sm text-slate-500">
          Already have an account? <Link to="/auth/login" className="text-primary font-semibold hover:underline">Sign in here</Link>
        </div>
      </div>
    </div>
  );
};
