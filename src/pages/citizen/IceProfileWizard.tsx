import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { getUserProfile, updateUserProfile } from '@/services/db/userService';
import { toast } from 'sonner';

export const IceProfileWizard = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const [step, setStep] = useState(1);
    const [isSaving, setIsSaving] = useState(false);

    const [formData, setFormData] = useState({
        bloodType: '',
        genotype: '',
        allergies: '',
        conditions: '',
        emergencyContactName: '',
        emergencyContactPhone: '',
        emergencyContactRelation: '',
    });

    useEffect(() => {
        if (currentUser?.uid) {
            getUserProfile(currentUser.uid).then((p: any) => {
                if (p) {
                    setFormData({
                        bloodType: p.bloodType || '',
                        genotype: p.genotype || '',
                        allergies: p.allergies?.join(', ') || '',
                        conditions: p.conditions?.join(', ') || '',
                        emergencyContactName: p.emergencyContact?.name || '',
                        emergencyContactPhone: p.emergencyContact?.phone || '',
                        emergencyContactRelation: p.emergencyContact?.relation || '',
                    });
                }
            });
        }
    }, [currentUser]);

    const handleNext = () => setStep(s => Math.min(s + 1, 3));
    const handlePrev = () => setStep(s => Math.max(s - 1, 1));

    const handleSave = async () => {
        if (!currentUser?.uid) return;
        setIsSaving(true);
        try {
            await updateUserProfile(currentUser.uid, {
                bloodType: formData.bloodType,
                genotype: formData.genotype,
                allergies: formData.allergies.split(',').map(a => a.trim()).filter(a => a),
                conditions: formData.conditions.split(',').map(c => c.trim()).filter(c => c),
                emergencyContact: {
                    name: formData.emergencyContactName,
                    phone: formData.emergencyContactPhone,
                    relation: formData.emergencyContactRelation,
                }
            });
            toast.success("ICE Profile updated successfully");
            navigate('/settings');
        } catch (error) {
            toast.error("Failed to update ICE Profile");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-slate-50 relative p-6 md:p-10 font-display">
            <div className="max-w-[600px] mx-auto w-full flex flex-col gap-6">
                
                {/* Header */}
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate(-1)} className="text-slate-500 hover:text-slate-900">
                        <span className="material-symbols-outlined text-2xl">arrow_back</span>
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Configure ICE Profile</h1>
                        <p className="text-slate-500 text-sm">Update your In Case of Emergency details.</p>
                    </div>
                </div>

                {/* Wizard Container */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                    {/* Stepper */}
                    <div className="flex border-b border-slate-100 bg-slate-50/50">
                        {['Medical Tags', 'Alerts & Conditions', 'Emergency Contacts'].map((label, i) => (
                            <div key={i} className={`flex-1 text-center py-3 text-sm font-semibold border-b-2 ${step === i + 1 ? 'border-red-600 text-red-600' : 'border-transparent text-slate-400'}`}>
                                Step {i + 1}: <span className="hidden sm:inline">{label}</span>
                            </div>
                        ))}
                    </div>

                    <div className="p-6 md:p-8 flex-1">
                        {step === 1 && (
                            <div className="flex flex-col gap-5 animate-in fade-in slide-in-from-bottom-2">
                                <h2 className="text-lg font-bold text-slate-900">Basic Medical Tags</h2>
                                <div className="space-y-4">
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-sm font-semibold text-slate-700">Blood Type</label>
                                        <select 
                                            value={formData.bloodType}
                                            onChange={e => setFormData({...formData, bloodType: e.target.value})}
                                            className="h-10 rounded-lg border border-slate-200 bg-white px-3 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                                        >
                                            <option value="">Select...</option>
                                            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bt => <option key={bt} value={bt}>{bt}</option>)}
                                        </select>
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-sm font-semibold text-slate-700">Genotype</label>
                                        <select 
                                            value={formData.genotype}
                                            onChange={e => setFormData({...formData, genotype: e.target.value})}
                                            className="h-10 rounded-lg border border-slate-200 bg-white px-3 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                                        >
                                            <option value="">Select...</option>
                                            {['AA', 'AS', 'SS', 'AC', 'SC'].map(g => <option key={g} value={g}>{g}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="flex flex-col gap-5 animate-in fade-in slide-in-from-bottom-2">
                                <h2 className="text-lg font-bold text-slate-900">Health Alerts</h2>
                                <div className="space-y-4">
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-sm font-semibold text-slate-700">Severe Allergies (comma separated)</label>
                                        <input 
                                            placeholder="e.g. Penicillin, Peanuts"
                                            value={formData.allergies}
                                            onChange={e => setFormData({...formData, allergies: e.target.value})}
                                            className="h-10 rounded-lg border border-slate-200 bg-white px-3 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-sm font-semibold text-slate-700">Chronic Conditions (comma separated)</label>
                                        <input 
                                            placeholder="e.g. Type 2 Diabetes, Asthma"
                                            value={formData.conditions}
                                            onChange={e => setFormData({...formData, conditions: e.target.value})}
                                            className="h-10 rounded-lg border border-slate-200 bg-white px-3 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="flex flex-col gap-5 animate-in fade-in slide-in-from-bottom-2">
                                <h2 className="text-lg font-bold text-slate-900">Primary Emergency Contact</h2>
                                <div className="space-y-4">
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-sm font-semibold text-slate-700">Full Name</label>
                                        <input 
                                            placeholder="Jane Doe"
                                            value={formData.emergencyContactName}
                                            onChange={e => setFormData({...formData, emergencyContactName: e.target.value})}
                                            className="h-10 rounded-lg border border-slate-200 bg-white px-3 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                                        <input 
                                            placeholder="+234 800 000 0000"
                                            type="tel"
                                            value={formData.emergencyContactPhone}
                                            onChange={e => setFormData({...formData, emergencyContactPhone: e.target.value})}
                                            className="h-10 rounded-lg border border-slate-200 bg-white px-3 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-sm font-semibold text-slate-700">Relationship</label>
                                        <input 
                                            placeholder="Spouse, Sibling, etc."
                                            value={formData.emergencyContactRelation}
                                            onChange={e => setFormData({...formData, emergencyContactRelation: e.target.value})}
                                            className="h-10 rounded-lg border border-slate-200 bg-white px-3 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer Actions */}
                    <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-between">
                        <button 
                            disabled={step === 1}
                            onClick={handlePrev} 
                            className="px-4 py-2 text-slate-700 font-semibold text-sm disabled:opacity-30"
                        >
                            Back
                        </button>
                        
                        {step < 3 ? (
                            <button 
                                onClick={handleNext}
                                className="px-6 py-2 bg-slate-900 text-white rounded-lg font-semibold text-sm hover:bg-slate-800 transition-colors"
                            >
                                Continue
                            </button>
                        ) : (
                            <button 
                                onClick={handleSave}
                                disabled={isSaving}
                                className="px-6 py-2 bg-red-600 text-white rounded-lg font-semibold text-sm hover:bg-red-700 transition-colors flex items-center gap-2"
                            >
                                {isSaving ? 'Saving...' : 'Finish & Save'}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};