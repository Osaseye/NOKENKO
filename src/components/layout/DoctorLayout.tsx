import { Outlet } from 'react-router-dom';
import { DoctorSidebar } from './DoctorSidebar';

export const DoctorLayout = () => {
    return (
        <div className="flex bg-slate-100 min-h-screen font-display">
            <DoctorSidebar />
            <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
                <div className="flex-1 overflow-y-auto overflow-x-hidden">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
