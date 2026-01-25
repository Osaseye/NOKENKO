import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

export const DashboardLayout = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="flex h-screen bg-background-light font-display">
            <Sidebar />
            
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
                {/* Mobile Header */}
                <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 shrink-0 z-30">
                    <div className="flex items-center gap-2">
                        <img src="/icon.png" alt="Nokenko" className="h-8 w-8 object-contain" />
                         <span className="text-lg font-black tracking-tighter text-slate-900">Nokenko</span>
                    </div>
                    <button 
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
                        className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                </header>

                {/* Mobile Menu Overlay */}
                 {mobileMenuOpen && (
                    <div className="absolute inset-0 z-40 bg-slate-900/50 md:hidden" onClick={() => setMobileMenuOpen(false)}>
                        <div className="absolute left-0 top-0 bottom-0 w-64 bg-white shadow-xl p-4 flex flex-col" onClick={(e) => e.stopPropagation()}>
                             <div className="flex justify-between items-center mb-6">
                                <div className="flex items-center gap-2">
                                    <img src="/icon.png" alt="Nokenko" className="h-8 w-8 object-contain" />
                                    <span className="text-xl font-bold text-slate-900">Nokenko</span>
                                </div>
                                <button onClick={() => setMobileMenuOpen(false)} className="text-slate-400">
                                    <span className="material-symbols-outlined">close</span>
                                </button>
                             </div>
                             {/* Mobile Nav Links - Duplicating sidebar links for simplicity or import NavItems if shared */}
                             <nav className="flex flex-col gap-2">
                                <a href="/dashboard" className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-xl font-bold">
                                    <span className="material-symbols-outlined">dashboard</span>
                                    Dashboard
                                </a>
                                <a href="/vitals" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-xl font-medium">
                                    <span className="material-symbols-outlined">monitor_heart</span>
                                    Upload Vitals
                                </a>
                                <a href="/records" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-xl font-medium">
                                    <span className="material-symbols-outlined">folder_shared</span>
                                    Health Records
                                </a>
                                <a href="/twin" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-xl font-medium">
                                    <span className="material-symbols-outlined">accessibility_new</span>
                                    Digital Twin
                                </a>
                                <a href="/emergency-profile" className="flex items-center gap-3 px-4 py-3 text-red-600 bg-red-50 hover:bg-red-100 rounded-xl font-bold mt-2">
                                    <span className="material-symbols-outlined">emergency_home</span>
                                    Emergency ICE
                                </a>
                             </nav>
                        </div>
                    </div>
                )}

                <main className="flex-1 overflow-y-auto p-4 md:p-8 no-scrollbar bg-slate-50">
                   <Outlet />
                </main>
            </div>
        </div>
    );
};
