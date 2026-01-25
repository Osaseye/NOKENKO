import React from 'react';

export const DoctorSettingsPage = () => {
    return (
        <div className="flex-1 overflow-y-auto bg-[#f6f7f8] font-display text-[#0e171b]">
            <div className="max-w-[1200px] mx-auto py-10 px-6 lg:px-12">
                {/* Profile Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex gap-6 items-center">
                        <div className="relative group">
                            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-32 border-4 border-white shadow-lg" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuChlLcERJI1iK4uGK_O6hJpFUH19jlTzVNrufbI0pQtzQslOQjpv3wK6On6uV9QopKkqmB6JbatQu0xK3QbOfj-uSA5vivP_QTCKITobdLIBfcEgUag3DavEXWRXqgr1AralQ6_Cig_gHsl-QPj7DDnXy9dNzAi3SAcFCkJI5ncDglGvZ7KuCWRMY_qkq1X6xtbepJ3SzJ2tQKfRgiEzrTjoNTSEHnxC7xMyASDP3I8tcwUd_UAFXD30tfiYE8D0eJ93fy_N8yLnPqm")'}}></div>
                            <button className="absolute bottom-1 right-1 bg-primary text-white p-2 rounded-full shadow-md hover:bg-primary/90 transition-all">
                                <span className="material-symbols-outlined text-sm">photo_camera</span>
                            </button>
                        </div>
                        <div className="flex flex-col">
                            <h2 className="text-[#0e171b] text-3xl font-bold tracking-tight">Personal Profile</h2>
                            <p className="text-[#4e7f97] text-lg">Manage your professional identity and public information</p>
                            <div className="mt-2 flex items-center gap-2">
                                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-[#4e7f97] text-xs font-bold uppercase tracking-wider">NPI: 1234567890</span>
                            </div>
                        </div>
                    </div>
                    <button className="flex min-w-[140px] cursor-pointer items-center justify-center rounded-lg h-11 px-6 bg-primary text-white text-sm font-bold shadow-md hover:opacity-90 transition-opacity">
                        Save Changes
                    </button>
                </div>

                {/* Personal Information Section */}
                <section className="mb-12">
                    <div className="flex items-center gap-2 px-4 pb-4">
                        <span className="material-symbols-outlined text-primary">badge</span>
                        <h2 className="text-[#0e171b] text-xl font-bold">Personal Information</h2>
                    </div>
                    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
                            <label className="flex flex-col gap-2">
                                <p className="text-[#0e171b] text-sm font-semibold">First Name</p>
                                <input className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[#0e171b] focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" type="text" defaultValue="Jane"/>
                            </label>
                            <label className="flex flex-col gap-2">
                                <p className="text-[#0e171b] text-sm font-semibold">Last Name</p>
                                <input className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[#0e171b] focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" type="text" defaultValue="Smith"/>
                            </label>
                            <label className="flex flex-col gap-2">
                                <p className="text-[#0e171b] text-sm font-semibold">Medical License Number</p>
                                <input className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[#0e171b] focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" type="text" defaultValue="LIC-99283-X"/>
                            </label>
                            <label className="flex flex-col gap-2">
                                <p className="text-[#0e171b] text-sm font-semibold">Specialty</p>
                                <select className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[#0e171b] focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                                    <option>Cardiovascular Disease</option>
                                    <option>Internal Medicine</option>
                                    <option>Neurology</option>
                                    <option>Pediatrics</option>
                                </select>
                            </label>
                            <label className="flex flex-col gap-2 md:col-span-2">
                                <p className="text-[#0e171b] text-sm font-semibold">Professional Bio</p>
                                <textarea className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[#0e171b] focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" rows={3}>Board-certified cardiologist with over 12 years of experience specializing in preventive care and advanced diagnostic imaging.</textarea>
                            </label>
                        </div>
                    </div>
                </section>

                {/* Facility Affiliations Section */}
                <section className="mb-12">
                    <div className="flex items-center justify-between px-4 pb-4">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">apartment</span>
                            <h2 className="text-[#0e171b] text-xl font-bold">Facility Affiliations</h2>
                        </div>
                        <button className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
                            <span className="material-symbols-outlined text-sm">add</span> Add Facility
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Primary Facility Card */}
                        <div className="bg-white p-5 rounded-xl border-2 border-primary shadow-sm flex flex-col justify-between">
                            <div>
                                <div className="flex justify-between items-start mb-3">
                                    <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">Primary</span>
                                    <button className="text-slate-400 hover:text-slate-600"><span className="material-symbols-outlined">more_vert</span></button>
                                </div>
                                <h3 className="font-bold text-[#0e171b] text-lg">Central Heart Institute</h3>
                                <p className="text-[#4e7f97] text-sm flex items-center gap-1 mt-1">
                                    <span className="material-symbols-outlined text-sm">location_on</span> 1200 Medical Center Dr, Suite 400
                                </p>
                            </div>
                            <div className="mt-4 pt-4 border-t border-slate-100">
                                <p className="text-xs text-slate-500">Role: Head of Diagnostics</p>
                            </div>
                        </div>
                        {/* Secondary Facility Card */}
                        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
                            <div>
                                <div className="flex justify-end items-start mb-3">
                                    <button className="text-slate-400 hover:text-slate-600"><span className="material-symbols-outlined">more_vert</span></button>
                                </div>
                                <h3 className="font-bold text-[#0e171b] text-lg">St. Mary's Hospital</h3>
                                <p className="text-[#4e7f97] text-sm flex items-center gap-1 mt-1">
                                    <span className="material-symbols-outlined text-sm">location_on</span> 4500 Sunset Blvd, ER Wing
                                </p>
                            </div>
                            <div className="mt-4 pt-4 border-t border-slate-100">
                                <p className="text-xs text-slate-500">Role: Consultant Cardiologist</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Security & Password Section */}
                <section className="mb-12">
                    <div className="flex items-center gap-2 px-4 pb-4">
                        <span className="material-symbols-outlined text-primary">security</span>
                        <h2 className="text-[#0e171b] text-xl font-bold">Account Security</h2>
                    </div>
                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="flex-1">
                                <h3 className="text-[#0e171b] font-semibold mb-4">Update Password</h3>
                                <div className="space-y-4">
                                    <label className="flex flex-col gap-1">
                                        <p className="text-slate-500 text-xs font-medium uppercase">Current Password</p>
                                        <input className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 transition-all outline-none focus:ring-2 focus:ring-primary/20" placeholder="••••••••" type="password"/>
                                    </label>
                                    <label className="flex flex-col gap-1">
                                        <p className="text-slate-500 text-xs font-medium uppercase">New Password</p>
                                        <input className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 transition-all outline-none focus:ring-2 focus:ring-primary/20" placeholder="••••••••" type="password"/>
                                    </label>
                                    <button className="bg-slate-100 text-[#0e171b] px-4 py-2 rounded font-bold text-sm hover:bg-slate-200 transition-colors">Change Password</button>
                                </div>
                            </div>
                            <div className="flex-1 bg-slate-50 p-4 rounded-lg border border-slate-100">
                                <h3 className="text-[#0e171b] font-semibold mb-3 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">verified_user</span> Two-Factor Authentication
                                </h3>
                                <p className="text-sm text-slate-600 mb-4">Add an extra layer of security to your account by requiring more than just a password to log in.</p>
                                <div className="flex items-center gap-3">
                                    <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-slate-300">
                                        <span className="inline-block h-4 w-4 transform rounded-full bg-white transition translate-x-1"></span>
                                    </div>
                                    <span className="text-sm font-medium text-slate-500">Currently Disabled</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Legal/Compliance Section */}
                <section className="mb-12">
                    <div className="flex items-center gap-2 px-4 pb-4">
                        <span className="material-symbols-outlined text-primary">policy</span>
                        <h2 className="text-[#0e171b] text-xl font-bold">Legal &amp; Compliance</h2>
                    </div>
                    <div className="flex flex-col gap-3">
                        <div className="bg-white rounded-lg border border-slate-200 p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors group">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[#4e7f97]">description</span>
                                <span className="font-medium text-[#0e171b]">Nokenko Platform Terms of Service</span>
                            </div>
                            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">arrow_forward_ios</span>
                        </div>
                        <div className="bg-white rounded-lg border border-slate-200 p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors group">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[#4e7f97]">lock</span>
                                <span className="font-medium text-[#0e171b]">HIPAA Compliance &amp; Privacy Statement</span>
                            </div>
                            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">arrow_forward_ios</span>
                        </div>
                        <div className="bg-white rounded-lg border border-slate-200 p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors group">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[#4e7f97]">verified</span>
                                <span className="font-medium text-[#0e171b]">Data Processing Agreement</span>
                            </div>
                            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">arrow_forward_ios</span>
                        </div>
                    </div>
                </section>

                {/* Footer Actions */}
                <div className="flex items-center justify-end gap-4 mt-10 pb-20">
                    <button className="px-6 py-2.5 text-sm font-bold text-slate-500 hover:text-[#0e171b] transition-colors">Discard Changes</button>
                    <button className="px-10 py-2.5 bg-primary text-white rounded-lg font-bold shadow-lg hover:bg-opacity-90 transition-all">Save All Settings</button>
                </div>
            </div>
        </div>
    );
};
