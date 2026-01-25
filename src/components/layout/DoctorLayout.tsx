import { Outlet, useLocation } from 'react-router-dom';
import { DoctorSidebar } from './DoctorSidebar';
import { DoctorBottomNav } from './DoctorBottomNav';
import { motion, AnimatePresence } from 'framer-motion';
import { DraggableAiIcon } from '../common/DraggableAiIcon';

export const DoctorLayout = () => {
    const location = useLocation();

    return (
        <div className="flex h-screen bg-slate-50 font-display overflow-hidden">
            <DoctorSidebar />
            
            <div className="flex-1 flex flex-col h-screen relative w-full">
                 {/* Mobile Top Bar */}
                 <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-100 shrink-0 z-30 sticky top-0">
                    <div className="flex items-center gap-2">
                        <img src="/icon.png" alt="Nokenko" className="h-8 w-8 object-contain" />
                         <div className="flex flex-col leading-none">
                            <span className="text-lg font-black tracking-tighter text-slate-900">Nokenko</span>
                            <span className="text-[10px] uppercase font-bold text-primary tracking-widest">Provider</span>
                         </div>
                    </div>
                    {/* User Profile Mini (Mobile) */}
                    <div className="h-9 w-9 rounded-full bg-blue-100 border-2 border-white overflow-hidden shadow-sm flex items-center justify-center text-blue-700 font-bold text-xs ring-1 ring-slate-100 uppercase">
                         DO
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 no-scrollbar relative pb-24 md:pb-6">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.02 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="w-full max-w-[1600px] mx-auto min-h-full flex flex-col"
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </main>
                
                <DraggableAiIcon />
                <DoctorBottomNav />
            </div>
        </div>
    );
};
