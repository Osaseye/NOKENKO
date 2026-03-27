import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '@/components/common/Logo';

export const RoleSelectionPage = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role: 'patient' | 'provider' | 'admin') => {
    // Navigate to the appropriate page based on role
    if (role === 'provider') {
        navigate('/auth/provider-login');
    } else if (role === 'admin') {
        navigate('/auth/admin-login');
    } else {
        navigate(`/auth/join?role=${role}`);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden font-display bg-background-light text-slate-900 p-4">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[360px] h-[360px] bg-primary/5 rounded-full blur-[80px]"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-[320px] h-[320px] bg-secondary/10 rounded-full blur-[80px]"></div>
        <div 
           className="absolute inset-0 opacity-40"
           style={{
             backgroundImage: 'linear-gradient(rgba(31, 58, 138, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(31, 58, 138, 0.03) 1px, transparent 1px)',
             backgroundSize: '30px 30px'
           }}
        ></div>
      </div>

      <div className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center">
        {/* Header */}
        <div className="mb-8 text-center">
          <Link to="/" className="inline-block mb-8 hover:opacity-80 transition-opacity">
            <div className="flex items-center gap-2 justify-center">
              <div className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm border border-slate-100 p-1">
                <img src="/icon.png" alt="Nokenko Icon" className="w-full h-full object-contain" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-primary">
                Nokenko
              </span>
            </div>
          </Link>
          
          <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-3 tracking-tight">
            How will you use Nokenko?
          </h1>
          <p className="text-slate-500 text-sm max-w-lg mx-auto">
            Select your account type to get started with the appropriate features and access levels.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-4 w-full max-w-4xl">
          
          {/* Patient Card */}
          <button 
            onClick={() => handleRoleSelect('patient')}
            className="group relative flex flex-col items-start p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl shadow-sm transition-all duration-200 text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200">
              <span className="material-symbols-outlined text-2xl">person</span>
            </div>
            
            <h3 className="text-base font-semibold text-slate-900 mb-1 group-hover:text-primary transition-colors">
              Patient
            </h3>
            <p className="text-slate-500 text-sm mb-4 leading-snug">
              Manage your health records, view your digital twin, and access services.
            </p>
            
            {/* Selection Ring */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/10 rounded-2xl pointer-events-none"></div>
          </button>

          {/* Provider Card */}
          <button 
            onClick={() => handleRoleSelect('provider')}
            className="group relative flex flex-col items-start p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl shadow-sm transition-all duration-200 text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-secondary flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200">
              <span className="material-symbols-outlined text-2xl">medical_services</span>
            </div>
            
            <h3 className="text-base font-semibold text-slate-900 mb-1 group-hover:text-secondary transition-colors">
              Healthcare Provider
            </h3>
            <p className="text-slate-500 text-sm mb-4 leading-snug">
              Licensed practitioners accessing patient records and clinical workflows.
            </p>

            <div className="absolute inset-0 border-2 border-transparent group-hover:border-secondary/10 rounded-2xl pointer-events-none"></div>
          </button>

          {/* Admin Card */}
          <button 
            onClick={() => handleRoleSelect('admin')}
            className="group relative flex flex-col items-start p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl shadow-sm transition-all duration-200 text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200">
              <span className="material-symbols-outlined text-2xl">admin_panel_settings</span>
            </div>
            
            <h3 className="text-base font-semibold text-slate-900 mb-1 group-hover:text-purple-600 transition-colors">
              Hospital Admin
            </h3>
            <p className="text-slate-500 text-sm mb-4 leading-snug">
              Manage hospital settings, doctors, and organizational records.
            </p>

            <div className="absolute inset-0 border-2 border-transparent group-hover:border-purple-600/10 rounded-2xl pointer-events-none"></div>
          </button>

        </div>

        {/* Footer Link */}
        
      </div>
    </div>
  );
};
