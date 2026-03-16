import React from 'react';
import { Outlet } from 'react-router-dom';
import { AdminSidebar } from './AdminSidebar';

export const AdminDashboardLayout = () => {
    return (
        <div className="flex h-screen bg-slate-100 font-sans overflow-hidden">
            <AdminSidebar />
            
            <main className="flex-1 overflow-y-auto no-scrollbar p-6 md:p-10 relative">
                <div className="max-w-7xl mx-auto space-y-8">
                     <Outlet />
                </div>
            </main>
        </div>
    );
};
