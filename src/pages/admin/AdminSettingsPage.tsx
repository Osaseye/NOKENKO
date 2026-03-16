import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Shield, Bell, Lock, Store } from 'lucide-react';

export const AdminSettingsPage = () => {
    const { currentUser } = useAuth();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Hospital Settings</h1>
                <p className="text-slate-500">Manage your hospital profile and system configurations</p>
            </div>

            <div className="grid gap-6 max-w-4xl">
                {/* Profile Section */}
                <Card className="p-6">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="bg-blue-100 p-3 rounded-full text-primary">
                            <Store className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900">Hospital Profile</h3>
                            <p className="text-sm text-slate-500">Update your facility details</p>
                        </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Hospital Name</label>
                            <input 
                                type="text" 
                                value={currentUser?.facility as string || ''} 
                                disabled
                                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-500 cursor-not-allowed"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Administrator Email</label>
                            <input 
                                type="text" 
                                value={currentUser?.email || ''} 
                                disabled
                                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-500 cursor-not-allowed"
                            />
                        </div>
                    </div>
                </Card>

                {/* Security Section */}
                <Card className="p-6">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="bg-amber-100 p-3 rounded-full text-amber-600">
                            <Shield className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900">Security & Access</h3>
                            <p className="text-sm text-slate-500">Manage operational security settings</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between py-3 border-b border-slate-100">
                            <div>
                                <h4 className="font-medium text-slate-900">Two-Factor Authentication</h4>
                                <p className="text-xs text-slate-500">Require 2FA for all doctor accounts</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" />
                                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>
                        
                        <div className="flex items-center justify-between py-3">
                            <div>
                                <h4 className="font-medium text-slate-900">Access Logging</h4>
                                <p className="text-xs text-slate-500">Log all patient record views (Mandatory)</p>
                            </div>
                            <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">ACTIVE</span>
                        </div>
                    </div>
                </Card>

                <div className="flex justify-end">
                    <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">
                        Sign Out Administrator
                    </Button>
                </div>
            </div>
        </div>
    );
};