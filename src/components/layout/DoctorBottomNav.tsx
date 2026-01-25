import React from 'react';
import { NavLink } from 'react-router-dom';

export const DoctorBottomNav = () => {
    const navItems = [
        { icon: 'grid_view', label: 'Home', path: '/doctor/dashboard' },
        { icon: 'groups', label: 'Patients', path: '/doctor/patients' },
        { icon: 'verified_user', label: 'Compliance', path: '/doctor/audit-log' },
        { icon: 'settings', label: 'Settings', path: '/doctor/settings' },
    ];

    return (
        <nav className="md:hidden fixed bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md border border-slate-200/50 rounded-2xl px-6 py-3 z-50 flex justify-between items-center shadow-lg shadow-slate-200/50 ring-1 ring-slate-100">
            {navItems.map((item) => (
                <NavLink 
                    key={item.path} 
                    to={item.path}
                    className={({ isActive }) => `
                        relative flex flex-col items-center justify-center gap-1 p-2 rounded-xl transition-all duration-300
                        ${isActive ? 'text-primary -translate-y-1' : 'text-slate-400 hover:text-slate-600'}
                    `}
                >
                    {({ isActive }) => (
                         <>
                            {/* Active Indicator Background */}
                            {isActive && (
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-primary/10 rounded-xl -z-10 animate-fade-in" />
                            )}
                            
                            <span className={`material-symbols-outlined transition-transform duration-300 ${isActive ? 'scale-110 fill-current' : ''}`}>
                                {item.icon}
                            </span>
                            
                            {/* Dot indicator for active state instead of text to save space on small screens, or small text? */}
                            {isActive ? (
                                <span className="absolute -bottom-1.5 w-1 h-1 bg-primary rounded-full"></span>
                            ) : null}
                         </>
                    )}
                </NavLink>
            ))}
        </nav>
    );
};
