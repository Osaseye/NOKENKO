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
              {/* Feature badges removed as requested */}
            </div>
          </motion.div>

          {/* Feature Visual - Digital Twin Construction */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[600px] w-full items-center justify-center hidden lg:flex perspective-1000"
          >
            {/* Ambient Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-100/30 to-teal-50/30 rounded-full transform scale-110 blur-3xl"></div>
            
            {/* The New Anatomical Twin */}
            <div className="relative z-10 w-full h-full flex items-center justify-center animate-float">
                <DigitalTwin 
                  height={500} 
                  gender={twinGender}
                  highlightedMuscles={[
                      { name: 'chest', value: 0.8, color: '#22c55e' }, 
                      { name: 'abs', value: 0.6, color: '#eab308' }, 
                      { name: 'quadriceps', value: 0.7, color: '#3b82f6' }, 
                      { name: 'head', value: 0.9, color: '#8b5cf6' }, 
                      { name: 'upper-back', value: 0.5, color: '#f97316' },
                      { name: 'calves', value: 0.4, color: '#ec4899' },
                      { name: 'hands', value: 0.3, color: '#14b8a6' },
                      { name: 'feet', value: 0.2, color: '#6366f1' }
                  ]}
                />
            </div>

            {/* Floating Metrics removed */}

          </motion.div>
        </div>
      </div>
    </section>
  );
};
