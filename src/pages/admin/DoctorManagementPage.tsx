import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { getHospitalDoctors, createDoctorAccount, disableDoctorAccount } from '@/services/api/adminService';
import type { UserProfile } from '@/types/schema';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { 
    Plus, 
    Search, 
    MoreVertical, 
    CheckCircle2, 
    XCircle, 
    UserPlus,
    Loader2
} from 'lucide-react';
import { toast } from 'sonner';
import { CredentialsModal } from '@/components/features/admin/CredentialsModal';

export const DoctorManagementPage = () => {
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const [doctors, setDoctors] = useState<UserProfile[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [createdDoctor, setCreatedDoctor] = useState<{ email: string, password: string } | null>(null);
    
    // New Doctor Form State
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        specialty: '',
        medicalLicenseNumber: '',
        password: '', // Optional, auto-generated if empty
    });
    const [creating, setCreating] = useState(false);

    useEffect(() => {
        if (currentUser?.uid) {
            fetchDoctors();
        }
    }, [currentUser]);

    const fetchDoctors = async () => {
        if (!currentUser?.uid) return;
        setLoading(true);
        try {
            const data = await getHospitalDoctors(currentUser.uid);
            setDoctors(data.doctors || []);
        } catch (error) {
            console.error(error);
            toast.error("Failed to load doctors");
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentUser?.uid) return;
        
        setCreating(true);
        try {
            const result = await createDoctorAccount(currentUser.uid, formData);
            toast.success("Doctor account created successfully", { duration: 5000 });
            setCreatedDoctor({ email: result.email, password: result.password });
            
            setIsCreateModalOpen(false);
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                specialty: '',
                medicalLicenseNumber: '',
                password: ''
            });
            fetchDoctors(); // Refresh list
        } catch (error: any) {
            console.error(error);
            toast.error(error.message || "Failed to create doctor");
        } finally {
            setCreating(false);
        }
    };

    const toggleStatus = async (doctor: UserProfile) => {
        // Implement toggle logic here using disableDoctorAccount
        toast('Status toggling coming soon', { icon: 'ℹ️' });
    };

    const filteredDoctors = doctors.filter(doc => 
        doc.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.professionalInfo?.specialty?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Medical Staff</h1>
                    <p className="text-slate-500">Manage doctors and their access permissions</p>
                </div>
                <Button onClick={() => setIsCreateModalOpen(true)} className="flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add New Doctor
                </Button>
            </div>

            {/* Search & Filter */}
            <Card className="p-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input 
                        type="text" 
                        placeholder="Search by name, email, or specialty..." 
                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </Card>

            {/* Doctors List */}
            {loading ? (
                <div className="flex justify-center p-12">
                    <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
                </div>
            ) : filteredDoctors.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
                    <div className="bg-slate-50 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-slate-400">
                        <UserPlus className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900">No doctors found</h3>
                    <p className="text-slate-500 max-w-sm mx-auto mt-1">
                        Get started by adding medical professionals to your hospital staff.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDoctors.map((doctor) => (
                        <Card 
                            key={doctor.uid} 
                            onClick={() => navigate(`/admin/doctors/${doctor.uid}`)}
                            className="flex flex-col p-0 overflow-hidden hover:shadow-md transition-shadow cursor-pointer hover:border-emerald-300"
                        >
                            <div className="p-6 flex items-start justify-between">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-lg shrink-0">
                                        {doctor.displayName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900 leading-tight">{doctor.displayName}</h3>
                                        <p className="text-sm text-slate-500 mt-0.5">{doctor.professionalInfo?.specialty || 'General Practice'}</p>
                                        <div className="mt-2 text-xs font-mono text-slate-400 bg-slate-50 px-2 py-0.5 rounded inline-block border border-slate-100">
                                            {doctor.providerId || doctor.uid?.substring(0, 8).toUpperCase() || 'ID Pending'}
                                        </div>
                                    </div>
                                </div>
                                <button className="text-slate-400 hover:text-slate-600">
                                    <MoreVertical className="w-5 h-5" />
                                </button>
                            </div>
                            
                            <div className="mt-auto border-t border-slate-100 bg-slate-50/50 p-4 flex items-center justify-between text-sm">
                                <div className="flex items-center gap-1.5 text-emerald-600 font-medium">
                                    <CheckCircle2 className="w-4 h-4" />
                                    Active
                                </div>
                                <span className="text-slate-400">
                                    Joined {new Date((doctor.createdAt as any)?.seconds * 1000 || Date.now()).toLocaleDateString()}
                                </span>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            {/* Create Modal */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-10">
                            <h2 className="text-xl font-bold text-slate-900">Add New Doctor</h2>
                            <button onClick={() => setIsCreateModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                                <XCircle className="w-6 h-6" />
                            </button>
                        </div>
                        
                        <form onSubmit={handleCreate} className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium text-slate-700">First Name</label>
                                    <input 
                                        required
                                        type="text" 
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
                                        value={formData.firstName}
                                        onChange={e => setFormData({...formData, firstName: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium text-slate-700">Last Name</label>
                                    <input 
                                        required
                                        type="text" 
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
                                        value={formData.lastName}
                                        onChange={e => setFormData({...formData, lastName: e.target.value})}
                                    />
                                </div>
                            </div>
                            
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium text-slate-700">Email Address</label>
                                <input 
                                    required
                                    type="email" 
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
                                    value={formData.email}
                                    onChange={e => setFormData({...formData, email: e.target.value})}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium text-slate-700">Specialty</label>
                                    <select 
                                        required
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all appearance-none bg-white"
                                        value={formData.specialty}
                                        onChange={e => setFormData({...formData, specialty: e.target.value})}
                                    >
                                        <option value="">Select Specialty</option>
                                        <option value="General Practice">General Practice</option>
                                        <option value="Cardiology">Cardiology</option>
                                        <option value="Neurology">Neurology</option>
                                        <option value="Pediatrics">Pediatrics</option>
                                        <option value="Orthopedics">Orthopedics</option>
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium text-slate-700">License Number</label>
                                    <input 
                                        required
                                        type="text" 
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
                                        value={formData.medicalLicenseNumber}
                                        onChange={e => setFormData({...formData, medicalLicenseNumber: e.target.value})}
                                    />
                                </div>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <Button 
                                    type="button" 
                                    variant="ghost" 
                                    className="flex-1"
                                    onClick={() => setIsCreateModalOpen(false)}
                                >
                                    Cancel
                                </Button>
                                <Button 
                                    type="submit" 
                                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                                    disabled={creating}
                                >
                                    {creating ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Creating...
                                        </>
                                    ) : 'Create Account'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <CredentialsModal 
                credentials={createdDoctor} 
                onClose={() => setCreatedDoctor(null)} 
            />
        </div>
    );
};