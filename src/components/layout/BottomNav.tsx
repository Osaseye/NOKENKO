import React from 'react';
import { NavLink } from 'react-router-dom';

export const BottomNav = () => {
    const navItems = [
        { icon: 'dashboard', label: 'Home', path: '/dashboard' },
        { icon: 'folder_shared', label: 'Records', path: '/records' },
        { icon: 'accessibility_new', label: 'Twin', path: '/twin' },
        { icon: 'monitor_heart', label: 'Vitals', path: '/vitals' },
        { icon: 'settings', label: 'Settings', path: '/settings' },
    ];

    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-2 pb-5 z-50 flex justify-between items-center shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
            {navItems.map((item) => (
                <NavLink 
                    key={item.path} 
                    to={item.path}
                    className={({ isActive }) => `
                        relative flex flex-col items-center justify-center gap-1 p-2 rounded-2xl transition-all duration-300
                        ${isActive ? 'text-blue-600 -translate-y-2' : 'text-slate-400 hover:text-slate-600'}
                    `}
                >
                    {({ isActive }) => (
                         <>
                            {/* Active Indicator Background */}
                            {isActive && (
                                <div className="absolute top-0 w-10 h-10 bg-blue-50 rounded-full shadow-inner -z-10 animate-fade-in" />
                            )}
                            
                            <span className={`material-symbols-outlined transition-transform duration-300 ${isActive ? 'scale-110 fill-current' : ''}`}>
                                {item.icon}
                            </span>
                            
                            {isActive && (
                                <span className="text-[10px] font-bold tracking-wide animate-slide-up-fade">
                                    {item.label}
                                </span>
                            )}
                         </>
                    )}
                </NavLink>
            ))}
        </nav>
    );
};
