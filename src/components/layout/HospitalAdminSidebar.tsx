import { NavLink } from 'react-router-dom';
import { 
    LayoutDashboard, 
    UserPlus, 
    Settings, 
    LogOut, 
    ShieldCheck, 
    Users,
    Activity
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Logo } from '../common/Logo';

export const HospitalAdminSidebar = () => {
    const auth = useAuth();
    const logout = auth?.logout;

    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
        { icon: Users, label: 'Doctors', path: '/admin/doctors' },
        { icon: ShieldCheck, label: 'Patient Access', path: '/admin/access' },
        { icon: Settings, label: 'Settings', path: '/admin/settings' },
    ];

    return (
        <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white h-screen border-r border-slate-800 shrink-0 sticky top-0">
            <div className="p-6 border-b border-slate-800 flex items-center gap-3">
                <div className="flex items-center gap-2">
                    <span className="text-2xl font-black tracking-tighter text-blue-500">N</span>
                </div>
                <div>
                    <h1 className="font-bold text-lg tracking-tight">Nokenko</h1>
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Hospital Admin</p>
                </div>
            </div>

            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                <div className="px-2 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Main Menu
                </div>
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `
                            flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group
                            ${isActive 
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20 font-medium' 
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }
                        `}
                    >
                        <item.icon size={18} className="shrink-0" />
                        <span className="text-sm">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-800">
                <button 
                    onClick={logout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-rose-500/10 hover:text-rose-500 transition-colors group"
                >
                    <LogOut size={18} className="group-hover:rotate-12 transition-transform" />
                    <span className="text-sm font-medium">Sign Out</span>
                </button>
            </div>
        </aside>
    );
};