import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/services/firebase';
import toast from 'react-hot-toast';

export const DoctorOnboardingPage = () => {
    const navigate = useNavigate();
    const { currentUser: user } = useAuth();
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);

    // Form State (Simplified)
    const [formData, setFormData] = useState({
        licenseNumber: '',
        specialty: '',
        yearsExperience: '',
        bio: '',
        hospital: ''
    });

    const handleNext = () => {
        if (step < 3) {
            setStep(step + 1);
        } else {
            handleSubmit();
        }
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleSubmit = async () => {
        if (!user?.uid) return;
        setIsLoading(true);
        
        try {
            const userRef = doc(db, 'users', user.uid);
            await updateDoc(userRef, {
                medicalLicenseNumber: formData.licenseNumber,
                'professionalInfo.specialty': formData.specialty,
                'professionalInfo.yearsExperience': formData.yearsExperience,
                // Saving facility as an object to match Settings Page structure
                facility: {
                    name: formData.hospital,
                    address: '' // Not collected in onboarding
                },
                onboardingStatus: 'completed',
                updatedAt: new Date()
            });
            
            toast.success("Profile verified & setup complete!");
            navigate('/doctor/dashboard');
        } catch (error) {
            console.error("Onboarding Error:", error);
            toast.error("Failed to save profile details. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-display">
            {/* Header */}
            <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <img src="/icon.png" alt="Nokenko" className="w-8 h-8 object-contain" />
                    <span className="font-bold text-slate-900 tracking-tight">Nokenko Provider</span>
                </div>
                <button className="text-sm text-slate-500 hover:text-primary">Help & Support</button>
            </header>

            <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-6">
                <div className="w-full max-w-2xl bg-white rounded-xl md:rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    {/* Progress Bar */}
                    <div className="h-2 bg-slate-100 w-full">
                        <div 
                            className="h-full bg-primary transition-all duration-300 ease-out"
                            style={{ width: `${(step / 3) * 100}%` }}
                        ></div>
                    </div>

                    <div className="p-8 md:p-12">
                        {/* Steps Content */}
                        <div className="mb-8">
                            <span className="text-xs font-bold text-primary uppercase tracking-wider mb-2 block">Step {step} of 3</span>
                            
                            {step === 1 && (
                                <div className="animate-fade-in">
                                    <h1 className="text-2xl font-bold text-slate-900 mb-2">Professional Credentials</h1>
                                    <p className="text-slate-500 mb-8">Please verify your medical license credentials to practice on Nokenko.</p>
                                    
                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 mb-1">Medical License Number (MDCN)</label>
                                            <input 
                                                type="text" 
                                                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-slate-400"
                                                placeholder="e.g. MDCN/2026/88921"
                                                value={formData.licenseNumber}
                                                onChange={(e) => setFormData({...formData, licenseNumber: e.target.value})}
                                            />
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-slate-700 mb-1">Primary Specialty</label>
                                                <select 
                                                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-white"
                                                    value={formData.specialty}
                                                    onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                                                >
                                                    <option value="">Select Specialty</option>
                                                    <option value="general">General Practice</option>
                                                    <option value="cardiology">Cardiology</option>
                                                    <option value="pediatrics">Pediatrics</option>
                                                    <option value="neurology">Neurology</option>
                                                    <option value="dermatology">Dermatology</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-slate-700 mb-1">Years of Experience</label>
                                                <input 
                                                    type="number" 
                                                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                                    placeholder="e.g. 8"
                                                    value={formData.yearsExperience}
                                                    onChange={(e) => setFormData({...formData, yearsExperience: e.target.value})}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="animate-fade-in">
                                    <h1 className="text-2xl font-bold text-slate-900 mb-2">Practice Details</h1>
                                    <p className="text-slate-500 mb-8">Tell us about your current practice location and availability.</p>
                                    
                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 mb-1">Current Hospital / Clinic Affiliation</label>
                                            <div className="relative">
                                                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400">local_hospital</span>
                                                <input 
                                                    type="text" 
                                                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                                    placeholder="Search hospital database..."
                                                    value={formData.hospital}
                                                    onChange={(e) => setFormData({...formData, hospital: e.target.value})}
                                                />
                                            </div>
                                            <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                                                <span className="material-symbols-outlined text-[14px]">info</span>
                                                If you run a private practice, select "Private Practice"
                                            </p>
                                        </div>
                                        
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 mb-3">Consultation Methods</label>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <label className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                                                    <input type="checkbox" className="w-5 h-5 text-primary rounded border-slate-300 focus:ring-primary" defaultChecked />
                                                    <div>
                                                        <span className="block font-medium text-slate-900">Video Consults</span>
                                                        <span className="text-xs text-slate-500">Remote tele-health sessions</span>
                                                    </div>
                                                </label>
                                                <label className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                                                    <input type="checkbox" className="w-5 h-5 text-primary rounded border-slate-300 focus:ring-primary" defaultChecked />
                                                    <div>
                                                        <span className="block font-medium text-slate-900">In-Person Visits</span>
                                                        <span className="text-xs text-slate-500">Standard physical examination</span>
                                                    </div>
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {step === 3 && (
                                <div className="animate-fade-in">
                                    <h1 className="text-2xl font-bold text-slate-900 mb-2">Profile Verification</h1>
                                    <p className="text-slate-500 mb-8">Upload documents to verify your identity and medical license.</p>
                                    
                                    <div className="space-y-6">
                                        <label className="border-2 border-dashed border-slate-300 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:border-primary hover:bg-primary/5 transition-all cursor-pointer group">
                                            <input type="file" className="hidden" accept=".pdf,.png,.jpg,.jpeg" onChange={() => alert("File Mock Uploaded!")} />
                                            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                                <span className="material-symbols-outlined text-3xl text-slate-400 group-hover:text-primary">upload_file</span>
                                            </div>
                                            <h3 className="font-semibold text-slate-900 mb-1">Upload Medical License</h3>
                                            <p className="text-sm text-slate-500 mb-4">PDF, JPG or PNG (Max 5MB)</p>
                                            <span className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 shadow-sm group-hover:border-primary group-hover:text-primary">Browse Files</span>
                                        </label>

                                        <div className="bg-blue-50 p-4 rounded-xl flex items-start gap-3">
                                            <span className="material-symbols-outlined text-blue-600 mt-0.5">verified_user</span>
                                            <div>
                                                <h4 className="font-semibold text-blue-900 text-sm">Background Check Consent</h4>
                                                <p className="text-xs text-blue-700 mt-1">
                                                    By proceeding, you consent to Nokenko performing a background verification with the Medical and Dental Council.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Navigation Buttons */}
                        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                            <button 
                                onClick={handleBack}
                                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-slate-600 font-medium hover:bg-slate-100 transition-all ${step === 1 ? 'invisible' : ''}`}
                            >
                                <span className="material-symbols-outlined">arrow_back</span>
                                Back
                            </button>
                            <button 
                                onClick={handleNext}
                                disabled={isLoading}
                                className="flex items-center gap-2 px-8 py-3 rounded-xl bg-primary text-white font-bold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed min-w-[140px] justify-center"
                            >
                                {isLoading ? (
                                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                ) : (
                                    <>
                                        {step === 3 ? 'Complete Setup' : 'Continue'}
                                        {step < 3 && <span className="material-symbols-outlined">arrow_forward</span>}
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
