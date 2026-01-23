import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';

export const OnboardingSuccess = () => {
  const navigate = useNavigate();
  const { width, height } = useWindowSize();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/dashboard');
    }, 30000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex h-screen w-full flex-col bg-background-light text-slate-900 font-display transition-colors duration-200 overflow-hidden">
      <Confetti
        width={width}
        height={height}
        recycle={false}
        numberOfPieces={500}
        colors={['#2563EB', '#10B981', '#3B82F6', '#F59E0B']}
      />

      {/* Top Navigation */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-slate-200 bg-white/80 backdrop-blur-md px-6 lg:px-10 py-3 z-50">
        <div className="flex items-center gap-4 text-slate-900">
          <div className="flex items-center gap-1.5 lg:gap-2">
            <img src="/icon.png" alt="Nokenko Logo" className="w-8 h-8 lg:w-10 lg:h-10 object-contain" />
            <span className="text-xl lg:text-2xl font-black tracking-tighter text-slate-900 font-display">Nokenko</span>
          </div>
        </div>
        <div className="flex gap-4 items-center">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-green-50 border border-green-100 rounded-lg text-green-700 font-medium text-xs uppercase tracking-wider">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                Completed
            </div>
        </div>
      </header>
      
      {/* Main Content Area */}
      <main className="flex-1 flex justify-center py-6 px-4 overflow-y-auto no-scrollbar">
        <div className="flex flex-col w-full max-w-[420px] items-center text-center">
          
           {/* Success Heading Group */}
           <div className="mb-8 relative w-full">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center animate-bounce mb-4 mx-auto border border-green-100 shadow-sm">
                <span className="material-symbols-outlined text-3xl text-green-600">check_circle</span>
              </div>
              <h1 className="text-slate-900 text-2xl font-bold leading-tight mb-2">You're All Set!</h1>
              <p className="text-slate-500 text-sm max-w-xs mx-auto leading-relaxed">
                Your digital twin has been successfully initialized and is strictly private to you.
              </p>
           </div>

          {/* ID Card Display */}
          <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8 relative group hover:shadow-md transition-all duration-300">
             {/* Decorative background stripe */}
            <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-teal-400 to-lime-500"></div>
            
            <div className="p-5 flex flex-col gap-5">
                <div className="flex justify-between items-center pb-3 border-b border-slate-50">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Digital Health ID</span>
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded-full uppercase tracking-wide flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                        Active
                    </span>
                </div>

                <div className="flex items-center gap-4 text-left">
                    <div className="relative">
                        <div 
                        className="w-16 h-16 rounded-xl bg-cover bg-center border-2 border-slate-100 shadow-sm"
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCvSUMybKlPGgSQtUU4H9mttcmGxTVuXhPpDDT5e6aDEwXXTquRjyy-yRREu6rU2hivAilNKFpz3cTAX64KNWz0q76EoURFgtgB09ZTSdPLJEsx7BsaM68Mme0NT1DTYkZRg2Jygpzu6OyAgQGVEf9FKq5rSXsXgytDhQtBj9LpmrFS43D29vdkVgM6pNAVd9OQmokw_qpmilBfBuq5eJKHrv2xDpp2ihb0Pk5_4Bl5IIqofVeYrp1Dr-Cj_omVRHmlGKLFE-69WAuv")' }}
                        ></div>
                        <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 border border-slate-200 shadow-sm">
                             <span className="material-symbols-outlined text-[16px] text-blue-500">verified</span>
                        </div>
                    </div>
                    
                    <div>
                        <h3 className="text-lg font-bold text-slate-900 leading-tight">Emeka Okafor</h3>
                        <p className="text-slate-400 font-mono text-xs tracking-wider mb-1">NOK-8291-002</p>
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 uppercase tracking-tight">Patient Account</span>
                    </div>
                </div>

                <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-100 text-left flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 text-primary">
                         <span className="material-symbols-outlined text-[18px]">dashboard</span>
                    </div>
                    <div>
                        <p className="text-[11px] text-slate-900 font-bold mb-0.5">Ready to explore?</p>
                        <p className="text-[10px] text-slate-500 leading-relaxed">Access your dashboard to view your vitals and manage your health record.</p>
                    </div>
                </div>
            </div>
          </div>

          {/* Action Button */}
          <button 
            onClick={() => navigate('/dashboard')} 
            className="w-full h-11 bg-primary hover:bg-blue-900 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 mb-6 hover:translate-y-[-1px] active:translate-y-[1px]"
          >
            <span>Go to Dashboard</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
          
          <p className="text-slate-400 text-[10px] font-medium animate-pulse">Auto-redirecting in 30 seconds...</p>
        </div>
      </main>
    </div>
  );
};
