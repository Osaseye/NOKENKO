import { useNavigate } from 'react-router-dom';

export const SettingsPage = () => {
    const navigate = useNavigate();

    return (
        <div className="flex-1 overflow-y-auto bg-slate-50 text-slate-900 font-display min-h-screen relative p-6 md:p-10">
            <div className="max-w-[1000px] mx-auto flex flex-col gap-8 pb-12">
                {/* Breadcrumbs & Heading */}
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 text-sm">
                        <button onClick={() => navigate('/dashboard')} className="text-slate-500 hover:text-primary transition-colors">Home</button>
                        <span className="text-slate-300">/</span>
                        <span className="text-slate-900 font-medium">Settings & Privacy</span>
                    </div>
                    <div className="flex flex-wrap justify-between items-end gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Settings & Privacy</h1>
                            <p className="text-slate-500 mt-2">Manage your unified identity, health data permissions, and security.</p>
                        </div>
                        <div className="flex gap-3">
                            <button 
                                onClick={() => navigate('/audit-logs')}
                                className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-all shadow-sm"
                            >
                                <span className="material-symbols-outlined text-[20px]">history_edu</span>
                                View Audit Trail
                            </button>
                            <button className="bg-primary hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-all shadow-sm">
                                <span className="material-symbols-outlined text-[20px]">download</span>
                                Export All My Data
                            </button>
                        </div>
                    </div>
                </div>

                {/* Profile Information Card */}
                <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                        <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">badge</span>
                            Profile Identity
                        </h3>
                        <button className="text-primary text-sm font-medium hover:underline">Edit details</button>
                    </div>
                    <div className="p-6">
                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            <div className="relative group cursor-pointer flex-shrink-0">
                                <div className="size-24 rounded-full bg-cover bg-center ring-4 ring-slate-50 bg-slate-200 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-4xl text-slate-400">person</span>
                                </div>
                                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="material-symbols-outlined text-white">edit</span>
                                </div>
                            </div>
                            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Full Name</span>
                                    <p className="text-slate-900 font-medium text-lg">Segun Adebayo</p>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1">
                                        NIN 
                                        <span className="material-symbols-outlined text-[14px] text-green-600" title="Verified">verified_user</span>
                                    </span>
                                    <p className="text-slate-900 font-mono font-medium text-lg tracking-wide">2340 9812 4451</p>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Date of Birth</span>
                                    <p className="text-slate-900 font-medium text-lg">14 Aug, 1985</p>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Blood Group</span>
                                    <div className="flex items-center gap-2">
                                        <span className="bg-red-50 text-red-700 px-2 py-0.5 rounded text-sm font-bold border border-red-100">O+</span>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Genotype</span>
                                    <p className="text-slate-900 font-medium text-lg">AA</p>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Nationality</span>
                                    <div className="flex items-center gap-2">
                                        {/* Placeholder for Flag */}
                                        <div className="text-lg">🇳🇬</div>
                                        <p className="text-slate-900 font-medium text-lg">Nigerian</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Emergency ICE Profile Card */}
                <section className="bg-white rounded-xl shadow-sm border border-red-100 overflow-hidden">
                     <div className="px-6 py-4 border-b border-red-50 bg-red-50/30 flex justify-between items-center">
                        <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                            <span className="material-symbols-outlined text-red-600">emergency_home</span>
                            Emergency ICE Profile
                        </h3>
                        <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded border border-red-200">ACTIVE</span>
                    </div>
                    <div className="p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
                        <div className="max-w-2xl">
                             <h4 className="font-bold text-slate-900 mb-1">Public First Responder View</h4>
                            <p className="text-slate-600 text-sm">
                                Your In Case of Emergency (ICE) profile is available to first responders via your physical card or digital ID.
                                This view bypasses standard authentication for life-saving access.
                            </p>
                        </div>
                        <button 
                            onClick={() => navigate('/emergency-profile')}
                            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all shadow-md shadow-red-200"
                        >
                            <span className="material-symbols-outlined">visibility</span>
                            View Emergency Profile
                        </button>
                    </div>
                </section>

                {/* Data Access Permissions */}
                <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                        <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">admin_panel_settings</span>
                            Data Access Permissions
                        </h3>
                        <p className="text-sm text-slate-500 mt-1">Manage which healthcare providers have access to your Unified Health Record.</p>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {/* Provider Item 1 */}
                        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                            <div className="flex items-start gap-4">
                                <div className="size-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                                    <span className="material-symbols-outlined text-2xl">local_hospital</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-900">Lagos University Teaching Hospital (LUTH)</h4>
                                    <p className="text-sm text-slate-500 mt-0.5">General Medical Records • Full Access</p>
                                    <div className="flex items-center gap-1 mt-2 text-xs text-slate-400">
                                        <span className="material-symbols-outlined text-[14px]">calendar_month</span>
                                        Granted: Jan 12, 2023
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 md:justify-end">
                                <span className="text-sm font-medium text-slate-900 mr-2">Access Granted</span>
                                <div className="relative inline-block w-12 h-6 align-middle select-none transition duration-200 ease-in">
                                    <input defaultChecked className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 border-slate-300 appearance-none cursor-pointer transition-all duration-300 left-0" id="toggle1" name="toggle1" type="checkbox"/>
                                    <label className="toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 cursor-pointer transition-colors duration-300" htmlFor="toggle1"></label>
                                </div>
                            </div>
                        </div>
                        {/* Provider Item 2 */}
                        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                            <div className="flex items-start gap-4">
                                <div className="size-12 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600">
                                    <span className="material-symbols-outlined text-2xl">cardiology</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-900">Dr. Amina Bello (Cardiology Clinic)</h4>
                                    <p className="text-sm text-slate-500 mt-0.5">Specialist Records Only</p>
                                    <div className="flex items-center gap-1 mt-2 text-xs text-slate-400">
                                        <span className="material-symbols-outlined text-[14px]">calendar_month</span>
                                        Granted: Mar 05, 2023
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 md:justify-end">
                                <span className="text-sm font-medium text-slate-900 mr-2">Access Granted</span>
                                <div className="relative inline-block w-12 h-6 align-middle select-none transition duration-200 ease-in">
                                    <input defaultChecked className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 border-slate-300 appearance-none cursor-pointer transition-all duration-300 left-0" id="toggle2" name="toggle2" type="checkbox"/>
                                    <label className="toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 cursor-pointer transition-colors duration-300" htmlFor="toggle2"></label>
                                </div>
                            </div>
                        </div>
                        {/* Provider Item 3 (Revoked) */}
                        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 transition-colors opacity-75">
                            <div className="flex items-start gap-4">
                                <div className="size-12 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                                    <span className="material-symbols-outlined text-2xl">dentistry</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-900">Smile 360 Dental Specialists</h4>
                                    <p className="text-sm text-slate-500 mt-0.5">Dental Records</p>
                                    <div className="flex items-center gap-1 mt-2 text-xs text-slate-400">
                                        <span className="material-symbols-outlined text-[14px]">history</span>
                                        Revoked: Aug 10, 2023
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 md:justify-end">
                                <span className="text-sm font-medium text-slate-500 mr-2">Access Revoked</span>
                                <div className="relative inline-block w-12 h-6 align-middle select-none transition duration-200 ease-in">
                                    <input className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 border-slate-300 appearance-none cursor-pointer transition-all duration-300 left-0" id="toggle3" name="toggle3" type="checkbox"/>
                                    <label className="toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 cursor-pointer transition-colors duration-300" htmlFor="toggle3"></label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-center">
                        <button className="text-primary text-sm font-medium flex items-center gap-2 hover:underline">
                            <span className="material-symbols-outlined text-[18px]">add_circle</span>
                            Grant Access to New Provider
                        </button>
                    </div>
                </section>

                {/* Help & Support Card (Added for Visibility) */}
                <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                        <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">help</span>
                            Help & Support
                        </h3>
                    </div>
                    <div className="p-6 flex flex-col sm:flex-row gap-4 justify-between items-center text-center sm:text-left">
                        <div>
                             <h4 className="font-bold text-slate-900">Need Guidance?</h4>
                             <p className="text-sm text-slate-500 mt-1">Visit our support center for FAQs and contact options.</p>
                        </div>
                        <button 
                            onClick={() => navigate('/support')}
                            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 px-6 rounded-lg transition-colors w-full sm:w-auto"
                        >
                            Visit Support Center
                        </button>
                    </div>
                </section>

                {/* Device Management & Security */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Active Devices */}
                    <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">devices</span>
                                Active Sessions
                            </h3>
                        </div>
                        <div className="p-6 flex flex-col gap-6">
                            {/* Device 1 */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="text-slate-400">
                                        <span className="material-symbols-outlined text-3xl">desktop_windows</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-slate-900 flex items-center gap-2">
                                            Chrome on Windows
                                            <span className="bg-green-100 text-green-700 text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wide">Current</span>
                                        </p>
                                        <p className="text-xs text-slate-500 mt-0.5">Abuja, NG • 192.168.1.1</p>
                                    </div>
                                </div>
                                <button className="text-xs font-medium text-slate-500 hover:text-red-600 transition-colors">Log out</button>
                            </div>
                            {/* Device 2 */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="text-slate-400">
                                        <span className="material-symbols-outlined text-3xl">smartphone</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-slate-900">iPhone 13 Pro</p>
                                        <p className="text-xs text-slate-500 mt-0.5">Lagos, NG • Active 2h ago</p>
                                    </div>
                                </div>
                                <button className="text-xs font-medium text-slate-500 hover:text-red-600 transition-colors">Log out</button>
                            </div>
                        </div>
                        <div className="px-6 py-3 border-t border-slate-100 bg-slate-50">
                            <button className="text-red-600 text-sm font-medium w-full text-left hover:text-red-700">Log out of all other devices</button>
                        </div>
                    </section>

                    {/* Security Settings */}
                    <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">security</span>
                                Security
                            </h3>
                        </div>
                        <div className="p-6 flex flex-col gap-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-900">Two-Factor Authentication</p>
                                    <p className="text-xs text-slate-500 mt-0.5">Add an extra layer of security.</p>
                                </div>
                                <span className="text-green-600 text-sm font-medium flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                                    Enabled
                                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-900">Biometric Login</p>
                                    <p className="text-xs text-slate-500 mt-0.5">Use FaceID/TouchID on supported devices.</p>
                                </div>
                                <div className="relative inline-block w-10 h-5 align-middle select-none transition duration-200 ease-in">
                                    <input className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 border-slate-300 appearance-none cursor-pointer transition-all duration-300 left-0" id="toggleBio" name="toggleBio" type="checkbox"/>
                                    <label className="toggle-label block overflow-hidden h-5 rounded-full bg-slate-300 cursor-pointer transition-colors duration-300" htmlFor="toggleBio"></label>
                                </div>
                            </div>
                            <div className="flex items-center justify-between pt-2">
                                <div>
                                    <p className="text-sm font-medium text-slate-900">Password</p>
                                    <p className="text-xs text-slate-500 mt-0.5">Last changed 3 months ago</p>
                                </div>
                                <button className="text-primary text-sm font-medium hover:underline">Change</button>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Delete Account Zone */}
                <div className="mt-8 pt-8 border-t border-slate-200">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <h4 className="text-red-600 font-semibold text-sm">Danger Zone</h4>
                            <p className="text-slate-500 text-sm mt-1">Permanently delete your account and all associated data from the Unified Health Record.</p>
                        </div>
                        <button className="border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 hover:border-red-300 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                            Delete Account
                        </button>
                    </div>
                </div>
            </div>
            <style>{`
                .toggle-checkbox:checked {
                    right: 0;
                    left: auto;
                    border-color: #1349ec;
                }
                .toggle-checkbox:checked + .toggle-label {
                    background-color: #1349ec;
                }
            `}</style>
        </div>
    );
};