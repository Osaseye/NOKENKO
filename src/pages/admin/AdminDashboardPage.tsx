import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getHospitalDoctors } from '@/services/api/adminService';
import { getHospitalRequests, type AccessRequest } from '@/services/db/doctorService';
import { Card } from '@/components/common/Card';
import { 
    Users, 
    Stethoscope, 
    Activity, 
    Clock,
    TrendingUp
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const AdminDashboardPage = () => {
    const { currentUser } = useAuth();
    const [stats, setStats] = useState({
        totalDoctors: 0,
        totalPatients: 0,
        pendingRequests: 0,
        activeConnections: 0
    });

    useEffect(() => {
        const fetchData = async () => {
            if (!currentUser?.uid) return;

            try {
                // Fetch basic implementation stats
                const [doctorsData, requestsData] = await Promise.all([
                    getHospitalDoctors(currentUser.uid),
                    getHospitalRequests(currentUser.uid)
                ]);

                const doctors = doctorsData.doctors || [];
                const requests = requestsData.requests || [];

                // Filter for approved requests to count active patients
                const approvedRequests = requests.filter((r: AccessRequest) => r.status === 'approved');
                
                // Count unique patient IDs
                const uniquePatients = new Set(approvedRequests.map((r: AccessRequest) => r.patientId)).size;
                const pending = requests.filter((r: AccessRequest) => r.status === 'pending').length;

                setStats({
                    totalDoctors: doctors.length,
                    totalPatients: uniquePatients,
                    pendingRequests: pending,
                    activeConnections: approvedRequests.length
                });
            } catch (error) {
                console.error("Dashboard stats error:", error);
            }
        };

        if (currentUser) {
            fetchData();
        }
    }, [currentUser]);

    const statCards = [
        { 
            title: 'Medical Staff', 
            value: stats.totalDoctors, 
            label: 'Active Doctors',
            icon: Stethoscope, 
            color: 'emerald', 
            bgColor: 'bg-emerald-50',
            textColor: 'text-emerald-600',
            borderColor: 'border-emerald-200',
            link: '/admin/doctors' 
        },
        { 
            title: 'Patient Access', 
            value: stats.totalPatients, 
            label: 'Connected Patients',
            icon: Users, 
            color: 'blue', 
            bgColor: 'bg-blue-50',
            textColor: 'text-blue-600',
            borderColor: 'border-blue-200',
            link: '/admin/access' 
        },
        { 
            title: 'Pending Requests', 
            value: stats.pendingRequests, 
            label: 'Awaiting Approval',
            icon: Clock, 
            color: 'amber', 
            bgColor: 'bg-amber-50',
            textColor: 'text-amber-600',
            borderColor: 'border-amber-200',
            link: '/admin/access' 
        },
        { 
            title: 'Total Connections', 
            value: stats.activeConnections, 
            label: 'Access Grants',
            icon: Activity, 
            color: 'indigo', 
            bgColor: 'bg-indigo-50',
            textColor: 'text-indigo-600',
            borderColor: 'border-indigo-200',
            link: '/admin/access' 
        },
    ];

    const borderColors: Record<string, string> = {
        emerald: '#10b981', // emerald-500
        blue: '#3b82f6',    // blue-500
        amber: '#f59e0b',   // amber-500
        indigo: '#6366f1'   // indigo-500
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Hospital Overview</h1>
                    <p className="text-slate-500 mt-1">Welcome back, {currentUser?.displayName || 'Administrator'}</p>
                </div>
                <div className="hidden sm:block text-sm text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                    {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, idx) => (
                    <Link key={idx} to={stat.link} className="block group">
                        <Card className="p-6 h-full hover:shadow-md transition-all duration-200 border-l-4" style={{ borderLeftColor: borderColors[stat.color] || borderColors.blue }}>
                            <div className="flex items-start justify-between mb-4">
                                <div className={`p-3 rounded-xl ${stat.bgColor} ${stat.textColor}`}>
                                   <stat.icon className="w-6 h-6" />
                                </div>
                                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stat.bgColor} ${stat.textColor} border ${stat.borderColor} group-hover:scale-105 transition-transform`}>
                                    View
                                </span>
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{stat.value}</h3>
                                <p className="text-sm font-medium text-slate-500 mt-1">{stat.label}</p>
                            </div>
                        </Card>
                    </Link>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
               <Card className="p-6 lg:col-span-2">
                   <div className="flex items-center justify-between mb-6">
                       <h3 className="font-bold text-slate-900 flex items-center gap-2">
                           <TrendingUp className="w-5 h-5 text-emerald-500" />
                           Recent Activity
                       </h3>
                       <select className="text-sm border-slate-200 rounded-lg text-slate-500 bg-slate-50 px-2 py-1 outline-none">
                           <option>Last 7 Days</option>
                           <option>Last 30 Days</option>
                       </select>
                   </div>
                   
                   <div className="bg-slate-50/50 rounded-xl border border-dashed border-slate-200 h-64 flex flex-col items-center justify-center text-slate-400 gap-2">
                       <Activity className="w-8 h-8 opacity-20" />
                       <span className="text-sm font-medium">Activity Chart Visualization</span>
                       <span className="text-xs">Coming in next update</span>
                   </div>
               </Card>

               <Card className="p-6 h-full">
                   <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                       <Clock className="w-5 h-5 text-amber-500" />
                       Quick Actions
                   </h3>
                   <div className="space-y-3">
                       <Link to="/admin/doctors" className="flex items-center gap-3 w-full p-3 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 rounded-xl text-sm font-medium text-slate-700 border border-transparent transition-all group">
                           <div className="bg-white p-2 rounded-lg shadow-sm group-hover:bg-emerald-100 transition-colors">
                                <Stethoscope className="w-4 h-4" />
                           </div>
                           Register New Doctor
                       </Link>
                       <Link to="/admin/access" className="flex items-center gap-3 w-full p-3 bg-slate-50 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 rounded-xl text-sm font-medium text-slate-700 border border-transparent transition-all group">
                           <div className="bg-white p-2 rounded-lg shadow-sm group-hover:bg-blue-100 transition-colors">
                                <Users className="w-4 h-4" />
                           </div>
                           Request Patient Access
                       </Link>
                   </div>
                   
                   <div className="mt-8 pt-6 border-t border-slate-100">
                        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Pending Requests</h4>
                        <div className="text-sm text-slate-500 text-center py-4 bg-slate-50 rounded-lg italic border border-slate-100">
                            No pending requests requiring action
                        </div>
                   </div>
               </Card>
            </div>
        </div>
    );
};