import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';

export const DashboardLayout = () => {
    const { currentUser } = useAuth();
    const location = useLocation();

    return (
        <div className="flex h-screen bg-slate-50 font-display overflow-hidden">
            {/* Desktop Sidebar */}
            <Sidebar />
            
            <div className="flex-1 flex flex-col h-screen relative w-full">
                {/* Mobile Top Bar */}
                <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-100 shrink-0 z-30 sticky top-0">
                    <div className="flex items-center gap-2">
                        <img src="/icon.png" alt="Nokenko" className="h-8 w-8 object-contain" />
                         <span className="text-lg font-black tracking-tighter text-slate-900">Nokenko</span>
                    </div>
                    {/* User Profile Mini (Mobile) */}
                    <div className="h-8 w-8 rounded-full bg-slate-200 border border-slate-300 overflow-hidden shadow-sm">
                         <div className="h-full w-full flex items-center justify-center text-xs font-bold text-slate-500 bg-slate-100">
                            {currentUser?.displayName 
                                ? currentUser.displayName.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase() 
                                : 'US'}
                         </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8 no-scrollbar bg-slate-50/50 pb-28 md:pb-8 relative">
                   <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="w-full max-w-7xl mx-auto"
                        >
                            <Outlet />
                        </motion.div>
                   </AnimatePresence>
                </main>
                
                {/* Mobile Bottom Navigation */}
                <BottomNav />
            </div>
        </div>
    );
};
