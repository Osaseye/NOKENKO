import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
    LayoutGrid, 
    Users, 
    Stethoscope, 
    FileCheck2, 
    Settings, 
    LogOut,
    Building2 
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const AdminSidebar = () => {
    const { logout } = useAuth();
    
    // Links config
    const links = [
        { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutGrid },
        { name: 'Manage Doctors', path: '/admin/doctors', icon: Stethoscope },
        { name: 'Manage Patients', path: '/admin/patients', icon: Users },
        { name: 'Requests', path: '/admin/requests', icon: FileCheck2 },
    ];

    return (
        <aside className="w-64 bg-slate-900 h-screen sticky top-0 flex flex-col border-r border-slate-800 text-slate-300">
            {/* Header */}
            <div className="p-6 border-b border-slate-800/50 flex items-center gap-3">
                <div className="bg-emerald-500/10 p-2.5 rounded-xl text-emerald-500">
                    <Building2 className="w-6 h-6" />
                </div>
                <div>
                   <h1 className="text-lg font-bold text-white tracking-tight leading-none font-display">NOKENKO</h1>
                   <p className="text-xs text-slate-500 font-medium mt-0.5 uppercase tracking-wider">Hospital Admin</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) => `
                            relative flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group overflow-hidden
                            ${isActive 
                                ? 'bg-emerald-500/10 text-emerald-400 font-semibold shadow-sm border border-emerald-500/20' 
                                : 'hover:bg-slate-800/50 hover:text-white text-slate-400 font-medium'}
                        `}
                    >
                        {({ isActive }) => (
                           <>
                             {isActive && (
                               <motion.div
                                 layoutId="activeTab"
                                 className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-emerald-500 rounded-r-full"
                               />
                             )}
                             <link.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-emerald-400' : 'text-slate-500 group-hover:text-white transition-colors'}`} />
                             <span>{link.name}</span>
                           </>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Footer Actions */}
            <div className="p-4 border-t border-slate-800/50 space-y-2">
                <button 
                    onClick={logout}
                    className="flex w-full items-center gap-3 px-4 py-3 rounded-xl hover:bg-rose-500/10 hover:text-rose-400 text-slate-400 transition-colors font-medium text-sm group"
                >
                    <LogOut className="w-5 h-5 group-hover:text-rose-400 transition-colors" />
                    <span>Sign Out</span>
                </button>
            </div>
        </aside>
    );
};
