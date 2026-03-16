import { Outlet, useLocation } from 'react-router-dom';
import { HospitalAdminSidebar } from './HospitalAdminSidebar';
import { motion, AnimatePresence } from 'framer-motion';

export const HospitalAdminLayout = () => {
    const location = useLocation();

    return (
        <div className="flex h-screen bg-slate-50 font-display overflow-hidden">
            <HospitalAdminSidebar />
            <div className="flex-1 flex flex-col h-screen relative w-full overflow-y-auto">
                 {/* Mobile Top Bar */}
                 <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-100 shrink-0 z-30 sticky top-0">
                    <div className="flex items-center gap-2">
                         <div className="flex flex-col leading-none">
                            <span className="text-lg font-black tracking-tighter text-slate-900">NOKENKO</span>
                            <span className="text-[10px] uppercase font-bold text-primary tracking-widest">HOSPITAL</span>
                         </div>
                    </div>
                </header>

                <main className="flex-1 overflow-x-hidden p-6 relative">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};