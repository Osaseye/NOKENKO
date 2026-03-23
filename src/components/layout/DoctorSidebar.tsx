import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const DoctorSidebar = () => {
    const { currentUser, logout } = useAuth();
    const [isCollapsed, setIsCollapsed] = useState(false);

    const toggleSidebar = () => setIsCollapsed(!isCollapsed);
    
    // Get initials from display name
    const getInitials = (name: string) => {
        return name
            ? name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .toUpperCase()
                .slice(0, 2)
            : 'DR';
    };

    const navItems = [
        { icon: 'grid_view', label: 'Dashboard', path: '/doctor/dashboard' },
        { icon: 'groups', label: 'My Patients', path: '/doctor/patients' },
        { icon: 'verified_user', label: 'Audit Log', path: '/doctor/audit-log' },
        { icon: 'settings', label: 'Settings', path: '/doctor/settings' },
        { icon: 'headset_mic', label: 'Support', path: '/doctor/support' },
    ];

    return (
        <aside 
            className={`
                hidden md:flex flex-col bg-white border-r border-slate-200 h-screen sticky top-0 transition-all duration-300 ease-in-out z-40
                ${isCollapsed ? 'w-20' : 'w-64'}
            `}
        >
            <div className={`h-20 flex items-center px-6 ${isCollapsed ? 'justify-center px-0' : 'justify-start'}`}>
                 <div className="flex items-center gap-3">
                    <img src="/icon.png" alt="Nokenko Logo" className="w-8 h-8 object-contain" />
                    {!isCollapsed && (
                        <div className="flex flex-col">
                            <span className="text-xl font-black tracking-tighter text-slate-900 font-display leading-none">Nokenko</span>
                            <span className="text-[10px] uppercase font-bold text-primary tracking-widest leading-none">Pro</span>
                        </div>
                    )}
                 </div>
            </div>

            <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto no-scrollbar">
                {navItems.map((item) => (
                    <NavLink 
                        key={item.path} 
                        to={item.path}
                        title={isCollapsed ? item.label : ''}
                        className={({ isActive }) => `
                            flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group
                            ${isActive 
                                ? 'bg-primary/10 text-primary shadow-sm' 
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                            }
                            ${isCollapsed ? 'justify-center' : ''}
                        `}
                    >
                        <span className={`material-symbols-outlined text-[24px] ${isCollapsed ? 'text-[28px]' : ''}`}>
                            {item.icon}
                        </span>
                        {!isCollapsed && (
                            <span className="font-medium text-sm font-display">{item.label}</span>
                        )}
                        
                        {/* Tooltip for collapsed state */}
                         {isCollapsed && (
                            <div className="absolute left-16 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                                {item.label}
                            </div>
                        )}
                    </NavLink>
                ))}
            </nav>

             {/* Footer Actions */}
             <div className="p-4 mt-auto border-t border-slate-100 bg-slate-50/50">
                 {/* Collapse Button */}
                 <button 
                    onClick={toggleSidebar}
                    className={`w-full flex items-center text-slate-400 hover:text-primary transition-colors mb-6 ${isCollapsed ? 'justify-center' : 'justify-end pr-2'}`}
                    title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
                >
                     <span className="material-symbols-outlined text-[20px]">
                        {isCollapsed ? 'keyboard_double_arrow_right' : 'keyboard_double_arrow_left'}
                     </span>
                </button>

                <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm shrink-0 shadow-sm border-2 border-white ring-1 ring-slate-100 uppercase">
                        {getInitials(currentUser?.displayName || '')}
                    </div>
                    {!isCollapsed && (
                        <div className="min-w-0 overflow-hidden flex-1">
                            <p className="text-sm font-bold text-slate-900 truncate font-display">{currentUser?.displayName || 'Doctor'}</p>
                            <p className="text-xs text-slate-500 truncate font-mono">{currentUser?.nokenkoId || currentUser?.providerId || currentUser?.uid?.substring(0, 8).toUpperCase() || 'ID Pending'}</p>
                        </div>
                    )}
                     {!isCollapsed && (
                        <button onClick={logout} className="text-slate-400 hover:text-slate-600 transition-colors">
                            <span className="material-symbols-outlined text-[20px]">logout</span>
                        </button>
                    )}
                </div>
             </div>
        </aside>
    );
};
