import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { createClinicalRecord } from '@/services/db/recordService';
import { regenerateTwinAnalysis } from '@/services/db/twinService';
import { getUserProfile } from '@/services/db/userService';
import { useAuth } from '@/context/AuthContext';
import type { UserProfile } from '@/types/schema';
import toast from 'react-hot-toast';
import { differenceInYears } from 'date-fns';
import { getSafeDate } from '@/utils/dateFormatter';

export const NewClinicalRecordPage = () => {
    const { id } = useParams();
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const [recordType, setRecordType] = useState('vitals');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showDiscardModal, setShowDiscardModal] = useState(false);
    const [showDraftModal, setShowDraftModal] = useState(false);
    const [medications, setMedications] = useState<any[]>([]);
    
    const [patient, setPatient] = useState<UserProfile | null>(null);

    useEffect(() => {
        const fetchPatient = async () => {
            if (id) {
                try {
                    const data = await getUserProfile(id);
                    if (data) setPatient(data);
                } catch (error) {
                    console.error("Failed to load patient", error);
                }
            }
        };
        fetchPatient();
    }, [id]);

    // Form States
    const [formData, setFormData] = useState({
        encounterDate: new Date().toISOString().slice(0, 16),
        sysBP: '',
        diaBP: '',
        heartRate: '',
        temp: '',
        diagnosisCode: '',
        clinicalNotes: '',
        confirmAccuracy: false
    });

    // Med Form State
    const [newMed, setNewMed] = useState({
        name: '', dosage: '', frequency: '', duration: '', refills: ''
    });

    const handleAddMedication = () => {
        if (!newMed.name || !newMed.dosage) return; 
        setMedications([...medications, { ...newMed, id: Date.now() }]);
        setNewMed({ name: '', dosage: '', frequency: '', duration: '', refills: '' });
    };

    const handleRemoveMedication = (medId: number) => {
        setMedications(medications.filter(m => m.id !== medId));
    };

    const handleSaveDraft = () => {
        // Simulation of saving draft to local storage or backend
        const draftData = { ...formData, medications, recordType, patientId: id, timestamp: new Date().toISOString() };
        localStorage.setItem(`clinical_draft_${id}`, JSON.stringify(draftData));
        
        setShowDraftModal(true);
        setTimeout(() => setShowDraftModal(false), 2000); 
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!id || !currentUser) {
            toast.error("Missing patient or doctor context.");
            return;
        }

        setIsSubmitting(true);

        try {
            await createClinicalRecord(id, {
                recordType,
                encounterDate: formData.encounterDate,
                doctorAuthId: currentUser.uid,
                vitals: {
                    sysBP: formData.sysBP ? Number(formData.sysBP) : undefined,
                    diaBP: formData.diaBP ? Number(formData.diaBP) : undefined,
                    heartRate: formData.heartRate ? Number(formData.heartRate) : undefined,
                    temp: formData.temp ? Number(formData.temp) : undefined,
                },
                diagnosis: {
                    code: formData.diagnosisCode,
                    notes: formData.clinicalNotes
                },
                medications: medications
            });

            // Trigger Patient Digital Twin Update
            toast.loading("Updating Patient Twin...");
            await regenerateTwinAnalysis(id, { formData, medications }, 'record');

            toast.success("Clinical Record Saved & Twin Regenerated");
            navigate(`/doctor/patients/${id}/record-success`);
            
        } catch (err) {
            console.error(err);
            toast.error("Failed to save record.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex-1 bg-[#f6f7f8] min-h-full font-display text-[#0e171b] relative">
            <main className="max-w-[960px] mx-auto py-8 px-4 md:px-8">
                {/* Breadcrumbs */}
                <nav className="flex flex-wrap gap-2 mb-4">
                    <Link to="/doctor/dashboard" className="text-[#4e7f97] text-sm font-medium hover:text-primary transition-colors">Home</Link>
                    <span className="text-[#4e7f97] text-sm">/</span>
                    <Link to="/doctor/patients" className="text-[#4e7f97] text-sm font-medium hover:text-primary transition-colors">Patient List</Link>
                    <span className="text-[#4e7f97] text-sm">/</span>
                    <Link to={`/doctor/patients/${id}`} className="text-[#4e7f97] text-sm font-medium hover:text-primary transition-colors">P-{id || '8823'}</Link>
                    <span className="text-[#4e7f97] text-sm">/</span>
                    <span className="text-[#0e171b] text-sm font-medium">Add Clinical Record</span>
                </nav>

                {/* Page Heading */}
                <div className="flex flex-wrap justify-between items-end gap-3 mb-8">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-[#0e171b] text-4xl font-black leading-tight tracking-[-0.033em]">Add Clinical Record</h1>
                        <div className="flex items-center gap-4 text-[#4e7f97] text-sm md:text-base">
                            <span className="font-normal">Patient: <strong className="text-primary">{patient?.displayName || '--'}</strong></span>
                            <span className="h-4 w-[1px] bg-slate-300"></span>
                            <span className="font-normal">ID: {patient?.uid?.substring(0, 8) || '--'}</span>
                            <span className="h-4 w-[1px] bg-slate-300"></span>
                            <span className="font-normal">Age: {(patient as any)?.dob || (patient as any)?.dateOfBirth ? differenceInYears(new Date(), getSafeDate((patient as any)?.dob || (patient as any)?.dateOfBirth)) : '--'}</span>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button 
                            onClick={() => setShowDiscardModal(true)}
                            className="flex items-center justify-center rounded-lg h-10 px-4 bg-slate-200 text-[#0e171b] text-sm font-bold tracking-wide hover:bg-slate-300 transition-colors"
                        >
                            Discard
                        </button>
                        <button 
                            onClick={handleSaveDraft}
                            className="flex items-center justify-center rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold tracking-wide shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors"
                        >
                            <span className="material-symbols-outlined text-lg mr-2">save</span>
                            Quick Save
                        </button>
                    </div>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                    {/* Section 1: Classification */}
                    <div className="bg-white rounded-xl border border-[#e7eff3] overflow-hidden shadow-sm">
                        <div className="bg-[#f8fafc] px-6 py-4 border-b border-[#e7eff3] flex items-center gap-2">
                            <span className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">1</span>
                            <h2 className="text-[#0e171b] text-lg font-bold">Classification</h2>
                        </div>
                        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <label className="flex flex-col gap-2">
                                <span className="text-[#0e171b] text-sm font-semibold">Record Type <span className="text-red-500">*</span></span>
                                <select 
                                    className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-4 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                                    value={recordType}
                                    onChange={(e) => setRecordType(e.target.value)}
                                    required
                                >
                                    <option value="vitals">Physical Vitals Assessment</option>
                                    <option value="diagnosis">Diagnosis & Consultation</option>
                                    <option value="lab">Lab Result Entry</option>
                                    <option value="prescription">Prescription Update</option>
                                </select>
                            </label>
                            <label className="flex flex-col gap-2">
                                <span className="text-[#0e171b] text-sm font-semibold">Encounter Date & Time <span className="text-red-500">*</span></span>
                                <input 
                                    className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-4 focus:ring-2 focus:ring-primary focus:border-primary outline-none" 
                                    type="datetime-local" 
                                    value={formData.encounterDate}
                                    onChange={(e) => setFormData({...formData, encounterDate: e.target.value})}
                                    required
                                />
                            </label>
                        </div>
                    </div>

                    {/* Section 2: Vitals Entry */}
                    <div className="bg-white rounded-xl border border-[#e7eff3] overflow-hidden shadow-sm">
                        <div className="bg-[#f8fafc] px-6 py-4 border-b border-[#e7eff3] flex items-center gap-2">
                            <span className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">2</span>
                            <h2 className="text-[#0e171b] text-lg font-bold">Physical Vitals</h2>
                        </div>
                        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Blood Pressure */}
                            <div className="flex flex-col gap-2">
                                <div className="flex justify-between">
                                    <span className="text-[#0e171b] text-sm font-semibold">Blood Pressure</span>
                                    {Number(formData.sysBP) > 140 && (
                                        <span className="text-xs text-red-500 font-medium flex items-center gap-1">
                                            <span className="material-symbols-outlined text-xs">error</span> High Range
                                        </span>
                                    )}
                                </div>
                                <div className="flex items-center gap-2">
                                    <input 
                                        className={`w-full rounded-lg border ${Number(formData.sysBP) > 140 ? 'border-red-400 focus:ring-red-400' : 'border-slate-200 focus:ring-primary'} bg-white text-[#0e171b] h-12 px-3 text-center focus:outline-none focus:ring-2`} 
                                        placeholder="Sys" 
                                        type="number" 
                                        value={formData.sysBP}
                                        onChange={(e) => setFormData({...formData, sysBP: e.target.value})}
                                    />
                                    <span className="text-slate-400">/</span>
                                    <input 
                                        className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-3 text-center focus:outline-none focus:ring-2 focus:ring-primary" 
                                        placeholder="Dia" 
                                        type="number" 
                                        value={formData.diaBP}
                                        onChange={(e) => setFormData({...formData, diaBP: e.target.value})}
                                    />
                                    <span className="text-xs text-slate-500 font-medium">mmHg</span>
                                </div>
                                {Number(formData.sysBP) > 140 && <p className="text-[10px] text-red-500 mt-1">Systolic BP &gt; 140 is considered Stage 1 Hypertension.</p>}
                            </div>
                            {/* Heart Rate */}
                            <div className="flex flex-col gap-2">
                                <span className="text-[#0e171b] text-sm font-semibold">Heart Rate (Pulse)</span>
                                <div className="flex items-center gap-2">
                                    <input 
                                        className="w-full rounded-lg border border-green-500 bg-white text-[#0e171b] h-12 px-3 text-center focus:outline-none focus:ring-2 focus:ring-green-500" 
                                        placeholder="72" type="number" 
                                        value={formData.heartRate}
                                        onChange={(e) => setFormData({...formData, heartRate: e.target.value})}
                                    />
                                    <span className="text-xs text-slate-500 font-medium">bpm</span>
                                </div>
                                <p className="text-[10px] text-green-600 mt-1 flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[10px]">check_circle</span> Normal Range (60-100)
                                </p>
                            </div>
                            {/* Body Temperature */}
                            <div className="flex flex-col gap-2">
                                <span className="text-[#0e171b] text-sm font-semibold">Body Temperature</span>
                                <div className="flex items-center gap-2">
                                    <input 
                                        className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-3 text-center focus:outline-none focus:ring-2 focus:ring-primary" 
                                        placeholder="36.5" step="0.1" type="number" 
                                        value={formData.temp}
                                        onChange={(e) => setFormData({...formData, temp: e.target.value})}
                                    />
                                    <span className="text-xs text-slate-500 font-medium">°C</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Diagnosis & Notes */}
                    <div className="bg-white rounded-xl border border-[#e7eff3] overflow-hidden shadow-sm">
                        <div className="bg-[#f8fafc] px-6 py-4 border-b border-[#e7eff3] flex items-center gap-2">
                            <span className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">3</span>
                            <h2 className="text-[#0e171b] text-lg font-bold">Diagnosis & Clinical Findings</h2>
                        </div>
                        <div className="p-6 space-y-6">
                            <div className="flex flex-col gap-2 relative">
                                <span className="text-[#0e171b] text-sm font-semibold">ICD-11 Code Search</span>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-3 top-3.5 text-slate-400">search</span>
                                    <input 
                                        className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary" 
                                        placeholder="Search for diagnosis code (e.g. I10 for Hypertension)" 
                                        type="text" 
                                        value={formData.diagnosisCode}
                                        onChange={(e) => setFormData({...formData, diagnosisCode: e.target.value})}
                                    />
                                </div>
                                <div className="flex gap-2 mt-1">
                                    {/* Suggested diagnosis codes would appear here */}
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <span className="text-[#0e171b] text-sm font-semibold">Clinical Notes <span className="text-red-500">*</span></span>
                                <textarea 
                                    className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] p-4 focus:outline-none focus:ring-2 focus:ring-primary" 
                                    placeholder="Enter detailed observations, patient complaints, and prescribed action plan..." 
                                    rows={4} 
                                    required
                                    value={formData.clinicalNotes}
                                    onChange={(e) => setFormData({...formData, clinicalNotes: e.target.value})}
                                ></textarea>
                            </div>
                        </div>
                    </div>

                    {/* Section 4: Prescriptions */}
                    <div className="bg-white rounded-xl border border-[#e7eff3] overflow-hidden shadow-sm">
                        <div className="bg-[#f8fafc] px-6 py-4 border-b border-[#e7eff3] flex items-center gap-2">
                            <span className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">4</span>
                            <h2 className="text-[#0e171b] text-lg font-bold">Prescriptions</h2>
                            <span className="ml-auto text-xs font-medium text-[#4e7f97] bg-[#e7eff3] px-2 py-1 rounded">Optional</span>
                        </div>
                        <div className="p-6 space-y-4">
                            {/* Medication List */}
                            {medications.length > 0 && (
                                <div className="flex flex-col gap-3 mb-6">
                                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Added Medications</h4>
                                    {medications.map(med => (
                                        <div key={med.id} className="flex justify-between items-center bg-slate-50 border border-slate-200 p-3 rounded-lg">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-[#0e171b] text-sm">{med.name} <span className="text-slate-500 font-normal">({med.dosage})</span></span>
                                                <span className="text-xs text-slate-400">{med.frequency} • {med.duration} days</span>
                                            </div>
                                            <button type="button" onClick={() => handleRemoveMedication(med.id)} className="text-red-500 hover:text-red-700">
                                                <span className="material-symbols-outlined text-lg">delete</span>
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Med Form */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <label className="flex flex-col gap-2">
                                    <span className="text-[#0e171b] text-sm font-semibold">Medication Name</span>
                                    <input 
                                        className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-4 focus:ring-2 focus:ring-primary focus:border-primary outline-none" 
                                        placeholder="e.g. Metformin" 
                                        type="text"
                                        value={newMed.name}
                                        onChange={(e) => setNewMed({...newMed, name: e.target.value})}
                                    />
                                </label>
                                <label className="flex flex-col gap-2">
                                    <span className="text-[#0e171b] text-sm font-semibold">Dosage</span>
                                    <input 
                                        className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-4 focus:ring-2 focus:ring-primary focus:border-primary outline-none" 
                                        placeholder="e.g. 500mg" 
                                        type="text"
                                        value={newMed.dosage}
                                        onChange={(e) => setNewMed({...newMed, dosage: e.target.value})}
                                    />
                                </label>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <label className="flex flex-col gap-2">
                                    <span className="text-[#0e171b] text-sm font-semibold">Frequency</span>
                                    <select 
                                        className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-4 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                                        value={newMed.frequency}
                                        onChange={(e) => setNewMed({...newMed, frequency: e.target.value})}
                                    >
                                        <option value="">Select frequency...</option>
                                        <option value="Once Daily (q24h)">Once Daily (q24h)</option>
                                        <option value="Twice Daily (BID)">Twice Daily (BID)</option>
                                        <option value="Three Times Daily (TID)">Three Times Daily (TID)</option>
                                    </select>
                                </label>
                                <label className="flex flex-col gap-2">
                                    <span className="text-[#0e171b] text-sm font-semibold">Duration</span>
                                    <div className="flex items-center gap-2">
                                        <input 
                                            className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-4 focus:ring-2 focus:ring-primary focus:border-primary outline-none" 
                                            placeholder="7" type="number"
                                            value={newMed.duration}
                                            onChange={(e) => setNewMed({...newMed, duration: e.target.value})}
                                        />
                                        <span className="text-sm font-medium text-slate-500">Days</span>
                                    </div>
                                </label>
                                <label className="flex flex-col gap-2">
                                    <span className="text-[#0e171b] text-sm font-semibold">Refills</span>
                                    <input 
                                        className="w-full rounded-lg border border-slate-200 bg-white text-[#0e171b] h-12 px-4 focus:ring-2 focus:ring-primary focus:border-primary outline-none" 
                                        placeholder="0" type="number"
                                        value={newMed.refills}
                                        onChange={(e) => setNewMed({...newMed, refills: e.target.value})}
                                    />
                                </label>
                            </div>
                            <button 
                                type="button" 
                                onClick={handleAddMedication}
                                className={`text-sm font-bold flex items-center gap-2 px-3 py-2 rounded-lg transition-colors w-fit border ${
                                    newMed.name ? 'border-primary text-primary hover:bg-primary/5 cursor-pointer' : 'border-slate-200 text-slate-400 cursor-not-allowed'
                                }`}
                                disabled={!newMed.name}
                            >
                                <span className="material-symbols-outlined text-lg">add_circle</span>
                                <span>Add Medication</span>
                            </button>
                        </div>
                    </div>

                    {/* Section 5: Finalization */}
                    <div className="bg-primary/5 rounded-xl border border-primary/20 p-8 flex flex-col items-center text-center gap-6">
                        <div className="flex flex-col gap-2 max-w-lg">
                            <h3 className="text-xl font-bold text-primary">Final Verification</h3>
                            <p className="text-sm text-slate-600">Please review all entered data. Clinical records on Nokenko are timestamped and signed upon submission to ensure medical integrity.</p>
                        </div>
                        <label className="flex items-center gap-3 cursor-pointer group select-none">
                            <input 
                                type="checkbox" 
                                required
                                checked={formData.confirmAccuracy}
                                onChange={(e) => setFormData({...formData, confirmAccuracy: e.target.checked})}
                                className="w-5 h-5 rounded border-primary text-primary focus:ring-primary" 
                            />
                            <span className="text-[#0e171b] text-sm font-medium group-hover:text-primary transition-colors">
                                I confirm this information is accurate and immutable.
                            </span>
                        </label>
                        <div className="w-full flex flex-col md:flex-row items-center justify-center gap-4 border-t border-primary/10 pt-6">
                            <div className="text-xs text-slate-500 flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">schedule</span>
                                Last draft saved at 10:45 AM
                            </div>
                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className={`w-full md:w-auto min-w-[240px] flex items-center justify-center rounded-xl h-14 px-8 text-white text-lg font-bold shadow-xl shadow-primary/30 transition-all ${
                                    isSubmitting ? 'bg-primary/70 cursor-wait' : 'bg-primary hover:scale-[1.02] active:scale-95'
                                }`}
                            >
                                {isSubmitting ? (
                                    <span className="flex items-center gap-2">
                                        <span className="material-symbols-outlined animate-spin text-xl">progress_activity</span>
                                        Submitting...
                                    </span>
                                ) : (
                                    'Submit Record to Nokenko'
                                )}
                            </button>
                        </div>
                    </div>
                </form>

                <footer className="mt-12 text-center text-slate-400 text-xs pb-10">
                    © 2026 Nokenko Health Platform. Secure HIPAA-compliant medical record system.
                </footer>
            </main>

            {/* Discard Confirmation Modal */}
            <AnimatePresence>
                {showDiscardModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                            onClick={() => setShowDiscardModal(false)}
                        />
                        <motion.div 
                            initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
                            className="relative bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 flex flex-col gap-4"
                        >
                            <div className="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-2">
                                <span className="material-symbols-outlined text-2xl">warning</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <h3 className="text-lg font-bold text-slate-900">Discard Unsaved Changes?</h3>
                                <p className="text-slate-500 text-sm">You have entered data that has not been submitted. This action cannot be undone.</p>
                            </div>
                            <div className="flex gap-3 mt-4">
                                <button onClick={() => setShowDiscardModal(false)} className="flex-1 py-2.5 rounded-lg border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-50">Cancel</button>
                                <button onClick={() => navigate(-1)} className="flex-1 py-2.5 rounded-lg bg-red-500 text-white font-bold text-sm hover:bg-red-600">Discard & Exit</button>
                            </div>
                        </motion.div>
                    </div>
                )}
                {/* Draft Saved Modal */}
                {showDraftModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 pointer-events-none">
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                            className="bg-slate-900 text-white rounded-full shadow-2xl px-6 py-3 flex items-center gap-3 backdrop-blur-md"
                        >
                            <span className="material-symbols-outlined text-green-400">check_circle</span>
                            <span className="font-bold text-sm">Draft Saved Successfully</span>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

