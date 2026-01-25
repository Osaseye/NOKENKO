import { useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export const DraggableAiIcon = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const constraintsRef = useRef(null);

    // Hide on AI Assistant Page
    if (location.pathname.includes('/ai-assistant')) {
        return null;
    }

    return (
        <>
            {/* Invisible constraints container covering the viewport */}
            <div ref={constraintsRef} className="fixed inset-0 pointer-events-none z-[99]" />
            
            <motion.div
                drag
                dragMomentum={false}
                dragConstraints={constraintsRef}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="fixed bottom-24 right-6 z-[100] cursor-grab active:cursor-grabbing pointer-events-auto"
                initial={{ x: 0, y: 0 }}
            >
                {/* We wrap the click in a div but avoid trigger on drag release if moved significantly? 
                    Framer motion handles click correctly unless dragged. */}
                <div 
                    onClick={() => navigate('/ai-assistant')}
                    className="relative group h-14 w-14 sm:h-16 sm:w-16 bg-white rounded-full shadow-xl shadow-blue-500/20 border-2 border-white flex items-center justify-center overflow-hidden"
                >
                    {/* Pulsing Effect */}
                    <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-20 pointer-events-none"></div>
                    
                    {/* Icon/Image */}
                    <div className="relative z-10 w-full h-full flex items-center justify-center p-0.5 bg-white">
                        <img 
                            src="/icon.png" 
                            alt="AI Assistant" 
                            className="w-full h-full object-contain"
                            draggable={false}
                        />
                    </div>

                    {/* Notification Badge */}
                    <span className="absolute top-1 right-1 flex h-3 w-3 z-30 pointer-events-none">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border-2 border-white"></span>
                    </span>
                    
                    {/* Tooltip */}
                    <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-slate-800 text-white text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none hidden sm:block">
                        Ask AI Assistant
                    </div>
                </div>
            </motion.div>
        </>
    );
};
