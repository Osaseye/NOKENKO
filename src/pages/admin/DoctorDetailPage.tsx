import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/services/firebase';
import { resetDoctorPassword } from '@/services/api/adminService';
import type { UserProfile } from '@/types/schema';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { 
    ArrowLeft, 
    Mail, 
    Shield, 
    Key, 
    FileText, 
    Users, 
    Activity, 
    Calendar,
    Award,
    RotateCcw,
    Loader2
} from 'lucide-react';
import { toast } from 'sonner';

export const DoctorDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [doctor, setDoctor] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [reseting, setReseting] = useState(false);
    const [activeTab, setActiveTab] = useState<'overview' | 'patients' | 'files' | 'activity'>('overview');

    useEffect(() => {
        if (id) fetchDoctorDetails();
    }, [id]);

    const fetchDoctorDetails = async () => {
        try {
            const docRef = doc(db, 'users', id!);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                setDoctor(docSnap.data() as UserProfile);
            } else {
                toast.error("Doctor not found");
                navigate('/admin/doctors');
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to load doctor details");
        } finally {
            setLoading(false);
        }
    };

    const performReset = async () => {
        if (!doctor) return;
        setReseting(true);
        try {
            const newPassword = await resetDoctorPassword(doctor.uid);
            toast.success("Password reset successfully");
            // Update local state to show new password
            setDoctor({ ...doctor, tempPassword: newPassword });
        } catch (error: any) {
            console.error(error);
            toast.error("Failed to reset password: " + error.message);
        } finally {
            setReseting(false);
        }
    };

    const handleResetPassword = () => {
        if (!doctor) return;

        toast.custom((t) => (
             <div className="bg-white p-5 rounded-2xl shadow-xl w-full max-w-[340px] border border-slate-100">
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-red-50 rounded-full text-red-600 shrink-0">
                        <Key className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-900">Reset Password?</h3>
                        <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                            This will key-cycle <span className="font-medium text-slate-900">{doctor.displayName}'s</span> account with a new temporary password.
                        </p>
                    </div>
                </div>
                <div className="flex gap-3 mt-5 pl-2">
                    <Button 
                        variant="ghost" 
                        size="sm" 
                        className="flex-1 text-slate-500 hover:text-slate-700 hover:bg-slate-50"
                        onClick={() => toast.dismiss(t)}
                    >
                        Cancel
                    </Button>
                    <Button 
                        size="sm" 
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white shadow-sm shadow-red-200"
                        onClick={() => {
                            toast.dismiss(t);
                            performReset();
                        }}
                    >
                        Confirm Reset
                    </Button>
                </div>
             </div>
        ), { duration: Infinity, position: 'top-center' });
    };

    if (loading) return <div className="p-8 text-center text-slate-500">Loading profile...</div>;
    if (!doctor) return null;

    return (
        <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-300">
            {/* Header */}
            <div>
                <Button variant="ghost" onClick={() => navigate('/admin/doctors')} className="mb-4 pl-0 hover:bg-transparent hover:text-emerald-600">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Staff List
                </Button>
                
                <div className="flex flex-col md:flex-row gap-6 items-start">
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-50 flex items-center justify-center text-3xl font-bold text-emerald-700 shadow-sm border border-emerald-100">
                        {doctor.displayName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                    </div>
                    
                    <div className="flex-1">
                        <h1 className="text-3xl font-bold text-slate-900">{doctor.displayName}</h1>
                        <div className="flex items-center gap-3 mt-2 text-slate-500">
                            <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium border border-emerald-100">
                                {doctor.professionalInfo?.specialty || 'General Practice'}
                            </span>
                            <span className="flex items-center gap-1.5 text-sm">
                                <Shield className="w-4 h-4" />
                                {doctor.providerId || 'ID Pending'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-slate-200">
                <nav className="flex gap-6">
                    {[
                        { id: 'overview', label: 'Overview', icon: FileText },
                        { id: 'patients', label: 'Connected Patients', icon: Users },
                        { id: 'files', label: 'Files & Permissions', icon: Shield },
                        { id: 'activity', label: 'Activity Log', icon: Activity },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`pb-4 pt-2 px-2 text-sm font-medium border-b-2 flex items-center gap-2 transition-colors ${
                                activeTab === tab.id
                                    ? 'border-emerald-500 text-emerald-600'
                                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                            }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Content */}
            <div className="min-h-[400px]">
                {activeTab === 'overview' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card className="p-6 space-y-6">
                            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                                <Key className="w-5 h-5 text-emerald-500" />
                                Account Credentials
                            </h3>
                            
                            <div className="space-y-4">
                                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Email Address</label>
                                    <div className="text-slate-900 font-medium select-all mt-1">{doctor.email}</div>
                                </div>

                                <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
                                    <label className="text-xs font-semibold text-amber-600/70 uppercase tracking-wider">Temporary Password</label>
                                    {doctor.tempPassword ? (
                                        <div className="mt-2">
                                            <code className="bg-white px-3 py-1.5 rounded-lg border border-amber-200 text-amber-700 font-mono text-lg select-all">
                                                {doctor.tempPassword}
                                            </code>
                                            <p className="text-xs text-amber-600 mt-2">
                                                • Visible only to admins<br/>
                                                • Valid until first login
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="mt-1 text-amber-900/60 text-sm italic">
                                            Password cleared or not stored.
                                        </div>
                                    )}

                                    <div className="mt-3 pt-3 border-t border-amber-200/50">
                                        <Button 
                                            variant="outline" 
                                            size="sm" 
                                            className="w-full border-amber-200 text-amber-700 hover:bg-amber-100 hover:text-amber-800"
                                            onClick={handleResetPassword}
                                            disabled={reseting}
                                        >
                                            {reseting ? (
                                                <>
                                                    <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
                                                    Resetting...
                                                </>
                                            ) : (
                                                <>
                                                    <RotateCcw className="w-3.5 h-3.5 mr-2" />
                                                    Reset Password
                                                </>
                                            )}
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        <Card className="p-6 space-y-6">
                            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                                <Award className="w-5 h-5 text-purple-500" />
                                Professional Details
                            </h3>
                            
                            <dl className="space-y-4">
                                <div>
                                    <dt className="text-sm text-slate-500">Medical License Number</dt>
                                    <dd className="font-medium text-slate-900 mt-1">
                                        {doctor.medicalLicenseNumber || doctor.professionalInfo?.medicalLicenseNumber || 'Not provided'}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-slate-500">Join Date</dt>
                                    <dd className="font-medium text-slate-900 mt-1 flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-slate-400" />
                                        {doctor.createdAt ? new Date((doctor.createdAt as any).seconds * 1000).toLocaleDateString() : 'Unknown'}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-slate-500">Bio</dt>
                                    <dd className="text-slate-700 mt-1 text-sm leading-relaxed">
                                        {doctor.professionalInfo?.bio || 'No biography details available.'}
                                    </dd>
                                </div>
                            </dl>
                        </Card>
                    </div>
                )}

                {activeTab === 'patients' && (
                    <Card className="p-12 text-center border-dashed">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Users className="w-8 h-8 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-medium text-slate-900">Patient List</h3>
                        <p className="text-slate-500 mt-1">
                            This feature will list all patients currently assigned to Dr. {doctor.displayName.split(' ').pop()}.
                        </p>
                        <Button variant="outline" className="mt-6" disabled>
                            View All Patients
                        </Button>
                    </Card>
                )}

                {activeTab === 'files' && (
                    <Card className="p-12 text-center border-dashed">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Shield className="w-8 h-8 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-medium text-slate-900">File Permissions</h3>
                        <p className="text-slate-500 mt-1">
                            Manage file access and sharing permissions for this provider.
                        </p>
                    </Card>
                )}

                {activeTab === 'activity' && (
                    <Card className="p-0 overflow-hidden">
                         <div className="p-4 bg-slate-50 border-b border-slate-100 text-xs font-medium text-slate-500 uppercase tracking-wider">
                            Recent Activity
                        </div>
                        <div className="divide-y divide-slate-100">
                             {/* Placeholder items */}
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="p-4 flex items-start gap-4 hover:bg-slate-50/50 transition-colors">
                                    <div className="w-2 h-2 rounded-full bg-slate-300 mt-2 shrink-0" />
                                    <div>
                                        <p className="text-sm text-slate-900">Account profile updated</p>
                                        <p className="text-xs text-slate-500 mt-0.5">2 days ago</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                )}
            </div>
        </div>
    );
};
