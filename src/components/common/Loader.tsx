import React from 'react';

export const Loader = ({ fullScreen = false }: { fullScreen?: boolean }) => {
    const content = (
        <div className="flex flex-col items-center justify-center gap-4">
            <div className="relative w-16 h-16 flex items-center justify-center">
                 {/* Pulse Rings */}
                <div className="absolute inset-0 bg-blue-400/20 rounded-full animate-ping"></div>
                <div className="absolute inset-0 bg-blue-400/10 rounded-full animate-pulse delay-75"></div>
                
                {/* Logo */}
                <img src="/icon.png" alt="Loading..." className="w-10 h-10 object-contain relative z-10 animate-bounce-gentle" />
            </div>
            <p className="text-slate-400 text-xs font-bold tracking-widest uppercase animate-pulse">Loading Nokenko...</p>
        </div>
    );

    if (fullScreen) {
        return (
            <div className="fixed inset-0 z-50 bg-white/80 backdrop-blur-sm flex items-center justify-center">
                {content}
            </div>
        );
    }

    return (
        <div className="w-full h-48 flex items-center justify-center">
            {content}
        </div>
    );
};
