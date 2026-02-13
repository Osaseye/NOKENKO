import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useTwin } from '@/hooks/useTwin';
import { regenerateTwinAnalysis } from '@/services/db/twinService';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { getSafeDate } from '@/utils/dateFormatter';

export const VitalsUploadPage = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const { twin } = useTwin();
    const [temperatureUnit, setTemperatureUnit] = useState<'C' | 'F'>('C');
    const [weightUnit, setWeightUnit] = useState<'kg' | 'lbs'>('kg');
    const [mood, setMood] = useState<'good' | 'neutral' | 'poor' | null>(null);

    // Form State
    const [formData, setFormData] = useState({
        systolic: '',
        diastolic: '',
        heartRate: '',
        temperature: '',
        weight: ''
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        
        if (!formData.systolic) newErrors.systolic = "Systolic BP is required";
        else if (Number(formData.systolic) < 70 || Number(formData.systolic) > 250) newErrors.systolic = "Invalid range (70-250)";

        if (!formData.diastolic) newErrors.diastolic = "Diastolic BP is required";
        else if (Number(formData.diastolic) < 40 || Number(formData.diastolic) > 150) newErrors.diastolic = "Invalid range (40-150)";

        if (formData.systolic && formData.diastolic && Number(formData.diastolic) >= Number(formData.systolic)) {
             newErrors.diastolic = "Diastolic must be lower than Systolic";
        }

        if (!formData.heartRate) newErrors.heartRate = "Heart Rate is required";
        else if (Number(formData.heartRate) < 30 || Number(formData.heartRate) > 220) newErrors.heartRate = "Invalid range (30-220)";

        if (formData.temperature && (Number(formData.temperature) < 30 || Number(formData.temperature) > 45)) {
            newErrors.temperature = "Invalid temperature range";
        }

        if (formData.weight && (Number(formData.weight) < 20 || Number(formData.weight) > 300)) {
            newErrors.weight = "Invalid weight range";
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;

        setIsSubmitting(true);
        const toastId = toast.loading("Analyzing vitals & updating Digital Twin...");
        
        try {
            if (currentUser?.uid) {
                // Here we would typically save the vitals to a 'vitals' collection first
                // For now, we trigger the Twin update directly
                const result = await regenerateTwinAnalysis(currentUser.uid, formData, 'vitals');
                
                if (result) {
                    toast.success("Twin updated successfully!", { id: toastId });
                    setSubmitSuccess(true);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                     throw new Error("Analysis returned no result");
                }
            } else {
                toast.error("User not found", { id: toastId });
            }
        } catch (error) {
            console.error("Submission failed", error);
            toast.error("Failed to process vitals", { id: toastId });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (submitSuccess) {
        return (
            <div className="flex-1 min-h-[600px] flex flex-col items-center justify-center p-8 bg-white rounded-2xl border border-slate-200 shadow-sm animate-in fade-in zoom-in duration-300">
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 animate-bounce">
                    <span className="material-symbols-outlined text-4xl text-green-600">check_circle</span>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Vitals Logged Successfully</h2>
                <p className="text-slate-500 text-center max-w-md mb-8">
                    Your health data has been securely recorded and your Digital Twin is being updated with the new metrics.
                </p>
                <div className="flex gap-4">
                    <button 
                        onClick={() => { setSubmitSuccess(false); setFormData({ systolic: '', diastolic: '', heartRate: '', temperature: '', weight: '' }); setMood(null); }}
                        className="px-6 py-3 bg-slate-50 text-slate-700 font-bold rounded-xl hover:bg-slate-100 transition-colors"
                    >
                        Log More
                    </button>
                    <button 
                         onClick={() => navigate('/dashboard')}
                         className="px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-colors"
                    >
                        Go to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 min-h-full pb-10">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-sm text-slate-400 mb-1">
                        <span>Dashboard</span>
                        <span>/</span>
                        <span className="text-slate-900 font-medium">Upload Vitals</span>
                    </div>
                    <h1 className="text-3xl font-bold text-slate-900">Upload Personal Vitals</h1>
                    <p className="text-slate-500 max-w-2xl">
                        Record your daily health metrics to update your portable digital health twin. 
                        <span className="text-primary font-bold ml-1">Nigeria Health Connect</span>
                    </p>
                </div>
                
                <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-xl">
                    <span className="material-symbols-outlined text-primary text-[20px]">account_circle</span>
                    <span className="text-primary text-xs font-bold tracking-tight uppercase">Self-Reported Data</span>
                </div>
            </div>

            {/* Main Form Container */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden p-6 md:p-8 mb-8">
                <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-50">
                    <div className="p-2 bg-blue-50 text-primary rounded-lg">
                        <span className="material-symbols-outlined text-[24px]">monitor_heart</span>
                    </div>
                    <div>
                        <h2 className="text-slate-900 text-lg font-bold">Vital Signs</h2>
                        <p className="text-slate-400 text-xs">Enter your current measurements</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                    {/* Blood Pressure */}
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-2">
                            <label className="text-slate-900 text-sm font-bold">Blood Pressure (mmHg)</label>
                            <div className="group relative flew items-center">
                                <span className="material-symbols-outlined text-slate-400 text-[18px] cursor-help hover:text-primary transition-colors">info</span>
                                <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-48 bg-slate-800 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                    Rest for 5 minutes before measuring. Use a cuff on your upper arm.
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <label className="flex-1">
                                <p className="text-slate-400 text-[10px] font-bold pb-1.5 uppercase tracking-wider">Systolic</p>
                                <input 
                                    name="systolic"
                                    value={formData.systolic}
                                    onChange={handleInputChange}
                                    className={`w-full rounded-xl border ${errors.systolic ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-primary focus:ring-primary'} bg-slate-50 h-14 px-4 text-lg font-bold text-slate-900 focus:ring-1 outline-none transition-all placeholder:text-slate-300`} 
                                    placeholder="120" 
                                    type="number"
                                />
                                {errors.systolic && <p className="text-red-500 text-xs mt-1">{errors.systolic}</p>}
                            </label>
                            <span className="text-slate-300 text-3xl font-light mt-6">/</span>
                            <label className="flex-1">
                                <p className="text-slate-400 text-[10px] font-bold pb-1.5 uppercase tracking-wider">Diastolic</p>
                                <input 
                                    name="diastolic"
                                    value={formData.diastolic}
                                    onChange={handleInputChange}
                                    className={`w-full rounded-xl border ${errors.diastolic ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-primary focus:ring-primary'} bg-slate-50 h-14 px-4 text-lg font-bold text-slate-900 focus:ring-1 outline-none transition-all placeholder:text-slate-300`} 
                                    placeholder="80" 
                                    type="number"
                                />
                                {errors.diastolic && <p className="text-red-500 text-xs mt-1">{errors.diastolic}</p>}
                            </label>
                        </div>
                    </div>

                    {/* Heart Rate */}
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-2">
                            <label className="text-slate-900 text-sm font-bold">Heart Rate (BPM)</label>
                            <div className="group relative">
                                <span className="material-symbols-outlined text-slate-400 text-[18px] cursor-help hover:text-primary transition-colors">info</span>
                            </div>
                        </div>
                        <div className="relative">
                            <input 
                                name="heartRate"
                                value={formData.heartRate}
                                onChange={handleInputChange}
                                className={`w-full rounded-xl border ${errors.heartRate ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-primary focus:ring-primary'} bg-slate-50 h-14 px-4 text-lg font-bold text-slate-900 focus:ring-1 outline-none transition-all placeholder:text-slate-300`} 
                                placeholder="e.g. 72" 
                                type="number"
                            />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold uppercase tracking-wider">BPM</div>
                        </div>
                        {errors.heartRate && <p className="text-red-500 text-xs mt-1">{errors.heartRate}</p>}
                    </div>

                    {/* Temperature */}
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <label className="text-slate-900 text-sm font-bold">Body Temperature</label>
                                <span className="material-symbols-outlined text-slate-400 text-[18px] cursor-help">info</span>
                            </div>
                            <div className="flex bg-slate-100 rounded-lg p-1">
                                <button 
                                    onClick={() => setTemperatureUnit('C')}
                                    className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${temperatureUnit === 'C' ? 'bg-white shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700'}`}
                                >°C</button>
                                <button 
                                    onClick={() => setTemperatureUnit('F')}
                                    className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${temperatureUnit === 'F' ? 'bg-white shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700'}`}
                                >°F</button>
                            </div>
                        </div>
                        <div className="relative">
                            <input 
                                name="temperature"
                                value={formData.temperature}
                                onChange={handleInputChange}
                                className={`w-full rounded-xl border ${errors.temperature ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-primary focus:ring-primary'} bg-slate-50 h-14 px-4 text-lg font-bold text-slate-900 focus:ring-1 outline-none transition-all placeholder:text-slate-300`} 
                                placeholder="36.6" 
                                step="0.1" 
                                type="number"
                            />
                        </div>
                        {errors.temperature && <p className="text-red-500 text-xs mt-1">{errors.temperature}</p>}
                    </div>

                    {/* Weight */}
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <label className="text-slate-900 text-sm font-bold">Weight</label>
                                <span className="material-symbols-outlined text-slate-400 text-[18px] cursor-help">info</span>
                            </div>
                            <div className="flex bg-slate-100 rounded-lg p-1">
                                <button 
                                    onClick={() => setWeightUnit('kg')}
                                    className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${weightUnit === 'kg' ? 'bg-white shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700'}`}
                                >kg</button>
                                <button 
                                    onClick={() => setWeightUnit('lbs')}
                                    className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${weightUnit === 'lbs' ? 'bg-white shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700'}`}
                                >lbs</button>
                            </div>
                        </div>
                        <div className="relative">
                            <input 
                                name="weight"
                                value={formData.weight}
                                onChange={handleInputChange}
                                className={`w-full rounded-xl border ${errors.weight ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-primary focus:ring-primary'} bg-slate-50 h-14 px-4 text-lg font-bold text-slate-900 focus:ring-1 outline-none transition-all placeholder:text-slate-300`} 
                                placeholder="e.g. 75.0" 
                                step="0.1" 
                                type="number"
                            />
                        </div>
                        {errors.weight && <p className="text-red-500 text-xs mt-1">{errors.weight}</p>}
                    </div>
                </div>

                <div className="my-10 border-t border-slate-100"></div>

                {/* Mood Selector */}
                <div className="flex flex-col gap-6 mb-10">
                    <div className="flex flex-col gap-1">
                        <h3 className="text-slate-900 text-lg font-bold">How are you feeling today?</h3>
                        <p className="text-slate-500 text-sm">Select an option that best describes your overall wellness.</p>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        <button 
                            onClick={() => setMood('good')}
                            className={`flex flex-col items-center justify-center gap-3 p-6 rounded-xl border-2 transition-all group ${mood === 'good' ? 'border-emerald-500 bg-emerald-50' : 'border-slate-100 bg-slate-50 hover:border-emerald-200 hover:bg-emerald-50/50'}`}
                        >
                            <span className={`material-symbols-outlined text-4xl group-hover:scale-110 transition-transform ${mood === 'good' ? 'text-emerald-600' : 'text-emerald-500/50'}`}>sentiment_very_satisfied</span>
                            <span className={`font-bold uppercase text-xs tracking-widest ${mood === 'good' ? 'text-emerald-700' : 'text-slate-500'}`}>Good</span>
                        </button>
                        
                        <button 
                            onClick={() => setMood('neutral')}
                            className={`flex flex-col items-center justify-center gap-3 p-6 rounded-xl border-2 transition-all group ${mood === 'neutral' ? 'border-amber-500 bg-amber-50' : 'border-slate-100 bg-slate-50 hover:border-amber-200 hover:bg-amber-50/50'}`}
                        >
                            <span className={`material-symbols-outlined text-4xl group-hover:scale-110 transition-transform ${mood === 'neutral' ? 'text-amber-600' : 'text-amber-500/50'}`}>sentiment_neutral</span>
                            <span className={`font-bold uppercase text-xs tracking-widest ${mood === 'neutral' ? 'text-amber-700' : 'text-slate-500'}`}>Neutral</span>
                        </button>
                        
                        <button 
                            onClick={() => setMood('poor')}
                            className={`flex flex-col items-center justify-center gap-3 p-6 rounded-xl border-2 transition-all group ${mood === 'poor' ? 'border-rose-500 bg-rose-50' : 'border-slate-100 bg-slate-50 hover:border-rose-200 hover:bg-rose-50/50'}`}
                        >
                            <span className={`material-symbols-outlined text-4xl group-hover:scale-110 transition-transform ${mood === 'poor' ? 'text-rose-600' : 'text-rose-500/50'}`}>sentiment_very_dissatisfied</span>
                            <span className={`font-bold uppercase text-xs tracking-widest ${mood === 'poor' ? 'text-rose-700' : 'text-slate-500'}`}>Poor</span>
                        </button>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-4">
                    <button 
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="flex w-full items-center justify-center gap-2 h-14 rounded-xl bg-primary text-white text-lg font-bold hover:bg-primary-dark transition-all shadow-lg shadow-blue-500/20 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? (
                            <>
                                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                <span>Saving...</span>
                            </>
                        ) : (
                            <>
                                <span className="material-symbols-outlined">save</span>
                                <span>Save to My Logs</span>
                            </>
                        )}
                    </button>
                    <p className="text-slate-400 text-xs text-center italic px-8">
                        This data is self-reported and intended for personal health tracking. If you are experiencing a medical emergency, please contact a clinic immediately.
                    </p>
                </div>
            </div>

            {/* Recent Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 bg-white rounded-xl border border-slate-200 flex items-center gap-4 shadow-sm">
                    <div className="p-3 bg-blue-50 rounded-full text-blue-600">
                        <span className="material-symbols-outlined text-[20px]">history</span>
                    </div>
                    <div>
                        <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Last Upload</p>
                        <p className="text-sm font-bold text-slate-900">
                             {twin?.updatedAt 
                                ? format(twin.updatedAt.toDate ? twin.updatedAt.toDate() : new Date(twin.updatedAt as any), 'MMM d, yyyy') 
                                : 'No Data'}
                        </p>
                    </div>
                </div>
                
                <div className="p-4 bg-white rounded-xl border border-slate-200 flex items-center gap-4 shadow-sm">
                    <div className="p-3 bg-emerald-50 rounded-full text-emerald-600">
                        <span className="material-symbols-outlined text-[20px]">verified</span>
                    </div>
                    <div>
                        <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Health Twin Status</p>
                        <p className="text-sm font-bold text-slate-900">Active & Syncing</p>
                    </div>
                </div>
                
                <div className="p-4 bg-white rounded-xl border border-slate-200 flex items-center gap-4 shadow-sm">
                    <div className="p-3 bg-amber-50 rounded-full text-amber-600">
                         <span className="material-symbols-outlined text-[20px]">sync</span>
                    </div>
                    <div>
                        <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Data Sync</p>
                        <p className="text-sm font-bold text-slate-900">Automatic Enabled</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
