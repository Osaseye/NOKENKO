import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';

export const OnboardingSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { width, height } = useWindowSize();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    if (location.state) {
        setData(location.state);
    }
  }, [location]);

  useEffect(() => {
    // Longer timeout to enjoy the success state
    const timer = setTimeout(() => {
      navigate('/dashboard');
    }, 8000); // 8 seconds
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background-light text-slate-900 font-display transition-colors duration-200">
      <Confetti
        width={width}
        height={height}
        recycle={false}
        numberOfPieces={500}
        colors={['#2563EB', '#10B981', '#3B82F6', '#F59E0B']}
      />

      {/* Top Navigation */}
      <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-slate-200 bg-white/90 backdrop-blur-md px-6 lg:px-10 py-3">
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
      <main className="flex-1 flex justify-center py-10 px-4 sm:px-6">
        <div className="flex flex-col w-full max-w-[480px] items-center text-center">
          
           {/* Success Heading Group */}
           <div className="mb-10 relative w-full">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center animate-bounce mb-6 mx-auto border border-green-100 shadow-sm">
                <span className="material-symbols-outlined text-4xl text-green-600">check_circle</span>
              </div>
              <h1 className="text-slate-900 text-3xl font-bold leading-tight mb-3">You're All Set!</h1>
              <p className="text-slate-500 text-base max-w-sm mx-auto leading-relaxed">
                Your digital twin has been successfully initialized and is strictly private to you. Redirecting to dashboard...
              </p>
           </div>

          {/* ID Card Display */}
          <div className="w-full bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden mb-10 relative group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
             {/* Decorative background stripe */}
            <div className="h-2 w-full bg-gradient-to-r from-blue-600 via-teal-400 to-lime-500"></div>
            
            <div className="p-6 flex flex-col gap-6">
                <div className="flex justify-between items-center pb-4 border-b border-slate-50">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Digital Health ID</span>
                    <span className="px-2.5 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-full uppercase tracking-wide flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                        Active
                    </span>
                </div>

                <div className="flex items-center gap-5 text-left">
                    <div className="relative">
                        <div 
                        className="w-20 h-20 rounded-2xl bg-cover bg-center border-2 border-slate-100 shadow-sm bg-slate-200"
                        style={{ backgroundImage: `url("${data?.photo || 'https://randomuser.me/api/portraits/men/32.jpg'}")` }}
                        >
                             {!data?.photo && <span className="material-symbols-outlined text-4xl text-slate-300 absolute inset-0 m-auto flex items-center justify-center -z-10">person</span>}
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 border border-slate-200 shadow-sm">
                             <span className="material-symbols-outlined text-[18px] text-blue-500 align-middle">verified</span>
                        </div>
                    </div>
                    
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 leading-tight mb-0.5">{data?.name || 'New User'}</h3>
                        <p className="text-slate-400 font-mono text-xs tracking-wider mb-2">{data?.id || 'NOK-PENDING'}</p>
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-600 uppercase tracking-tight border border-blue-100">Patient Account</span>
                    </div>
                </div>

                <div className="bg-slate-50/80 rounded-xl p-4 border border-slate-100 text-left flex items-start gap-4 hover:bg-slate-100/80 transition-colors cursor-pointer" onClick={() => navigate('/citizen/dashboard')}>
                    <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 text-primary shadow-sm">
                         <span className="material-symbols-outlined text-[20px]">dashboard</span>
                    </div>
                    <div>
                        <p className="text-xs text-slate-900 font-bold mb-0.5">Go to Dashboard Now</p>
                        <p className="text-[10px] text-slate-500 leading-relaxed">Click here if you are not redirected automatically.</p>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
