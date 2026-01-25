import { Button } from '@/components/common/Button';
import { DigitalTwin } from '@/components/visualizations/DigitalTwin';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const HeroSection = () => {
  const navigate = useNavigate();
  const [twinGender, setTwinGender] = useState<'male' | 'female'>('male');
  
  // Toggle Twin Gender animation
  useEffect(() => {
    const interval = setInterval(() => {
        setTwinGender(prev => prev === 'male' ? 'female' : 'male');
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-24 pb-8 lg:pt-32 lg:pb-16 overflow-hidden bg-white min-h-[90vh] flex items-center">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px]"></div>
        <div className="absolute top-[20%] -left-[10%] w-[400px] h-[400px] bg-primary/20 rounded-full blur-[80px]"></div>
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMzEsIDU4LCAxMzgsIDAuMSkiLz48L3N2Zz4=")`,
            maskImage: 'linear-gradient(to bottom, white, transparent)'
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left max-w-2xl mx-auto lg:mx-0"
          >
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-50 text-primary font-semibold text-xs sm:text-sm uppercase tracking-wider mb-6 border border-blue-100">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary mr-2 animate-pulse"></span>
              Nigeria's First Digital Health Twin
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-extrabold tracking-tight text-gray-900 leading-[1.1] mb-8">
              Your Health. <br/>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-400">
                Clearly Recorded.
              </span>
            </h1>
            
            <p className="mt-4 text-xl text-gray-600 mb-10 leading-relaxed font-light mx-auto lg:mx-0 max-w-xl">
              Nokenko unifies your fragmented medical history into a single, secure, portable digital twin. Access life-saving data instantly—online or offline.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                variant="primary" 
                onClick={() => navigate('/auth/role-selection')}
                className="rounded-xl shadow-xl hover:shadow-2xl hover:shadow-primary/30 flex items-center justify-center gap-3 group text-base py-4 px-8 font-semibold min-w-[200px]"
              >
                Create Health ID
                <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Button>
              
              <Button 
                variant="outline" 
                onClick={() => navigate('/auth/login')}
                className="bg-white border-2 border-slate-200 text-slate-700 hover:border-primary hover:text-primary rounded-xl flex items-center justify-center gap-2 text-base py-4 px-8 font-semibold min-w-[160px]"
              >
                Member Log In
              </Button>

              <Button 
                variant="ghost" 
                onClick={() => navigate('/auth/provider-login')}
                className="text-gray-500 hover:text-primary hover:bg-transparent flex items-center justify-center gap-1 text-sm py-4 px-4 font-medium"
              >
                Provider Access?
              </Button>
            </div>
            
            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-4 text-gray-500 text-sm font-medium">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-xl">verified_user</span> NDPR Compliant
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-xl">lock</span> AES-256 Encrypted
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-xl">offline_bolt</span> Offline Access
              </div>
            </div>
          </motion.div>

          {/* Feature Visual - Digital Twin Construction */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[550px] w-full items-center justify-center hidden lg:flex perspective-1000"
          >
            {/* Ambient Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-100/50 to-teal-50/50 rounded-[3rem] transform scale-90 blur-xl"></div>
            
            {/* Glass Container */}
            <div className="relative w-[340px] h-[500px] bg-white/80 backdrop-blur-lg border border-white/40 rounded-3xl overflow-hidden shadow-2xl flex flex-col items-center justify-center animate-float">
              
              {/* Grid Background */}
              <div 
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: 'linear-gradient(rgba(45,212,191,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(45,212,191,0.1) 1px, transparent 1px)',
                  backgroundSize: '40px 40px'
                }}
              ></div>

              {/* Header Stats */}
              <div className="absolute top-5 left-5 right-5 flex justify-between items-start z-10">
                 <div className="flex flex-col">
                   <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Patient ID</span>
                   <span className="font-mono text-sm font-bold text-gray-700">NOK-8821-X</span>
                 </div>
                 <div className="bg-green-50 text-green-700 px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1.5 border border-green-100">
                   <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                   LIVE MONITOR
                 </div>
              </div>

              {/* The New Anatomical Twin */}
              <div className="relative z-10 mt-8">
                 <DigitalTwin 
                    height={380} 
                    gender={twinGender}
                    highlightedMuscles={[{ name: 'chest', value: 1 }]}
                 />
              </div>

              {/* Bottom Metrics */}
              <div className="absolute bottom-0 w-full bg-white/95 backdrop-blur border-t border-gray-100 p-4">
                <div className="flex justify-between items-center">
                  <div className="flex gap-4">
                    <div>
                      <span className="text-[10px] text-gray-400 block uppercase font-bold tracking-wider">Heart Rate</span>
                      <span className="text-sm font-bold text-gray-800 flex items-center gap-0.5">
                        72 <span className="text-[10px] font-normal text-gray-500">bpm</span>
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 block uppercase font-bold tracking-wider">BP</span>
                      <span className="text-sm font-bold text-gray-800 flex items-center gap-0.5">
                        120/80
                      </span>
                    </div>
                  </div>
                  <div className="h-8 w-8 rounded-full border-2 border-secondary border-t-transparent animate-spin"></div>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
