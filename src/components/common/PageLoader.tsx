import React from 'react';
import { motion } from 'framer-motion';

export const PageLoader = () => {
  return (
    <div className="fixed inset-0 bg-slate-50 z-[9999] flex flex-col items-center justify-center">
      <div className="relative flex flex-col items-center">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-24 h-24 rounded-full bg-primary/5 absolute blur-2xl"
        />
        <motion.img 
            src="/icon.png" 
            alt="Nokenko Loading" 
            className="w-16 h-16 object-contain relative z-10"
            animate={{ 
                y: [0, -10, 0],
            }}
            transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
            }}
        />
        <div className="mt-8 flex flex-col items-center gap-2">
             <div className="h-1 w-32 bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                    className="h-full bg-primary"
                    animate={{
                        x: ['-100%', '100%']
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
             </div>
             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Loading Nokenko...</p>
        </div>
      </div>
    </div>
  );
};
