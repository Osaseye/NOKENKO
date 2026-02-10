import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import { addDailyLog } from '@/services/db/recordService';
import { regenerateTwinAnalysis } from '@/services/db/twinService';

export const DailyLogPage = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [log, setLog] = useState({
        mood: 'neutral' as 'good' | 'neutral' | 'poor',
        symptoms: '',
        notes: '',
        sleepHours: 7,
        waterIntake: 0
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentUser?.uid) return;

        setIsSubmitting(true);
        const toastId = toast.loading("Saving log...");
        try {
            await addDailyLog(currentUser.uid, {
                date: new Date().toISOString(),
                ...log
            });
            
            // Trigger Twin analysis in background (or await if critical)
            toast.loading("Updating Digital Twin...", { id: toastId });
            await regenerateTwinAnalysis(currentUser.uid, log, 'log');

            toast.success("Daily log saved & Twin updated!", { id: toastId });
            navigate('/records');
        } catch (error) {
            console.error("Failed to save log", error);
            toast.error("Failed to save daily log", { id: toastId });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex-1 max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 relative">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-slate-500 mb-6">
                <button onClick={() => navigate('/records')} className="hover:text-primary transition-colors">
                    Health Records
                </button>
                <span className="mx-2">/</span>
                <span className="text-slate-900 font-medium">New Daily Log</span>
            </nav>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                    <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">edit_note</span>
                        Daily Health Check-in
                    </h1>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-8">
                    {/* Mood Selection */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-3">How are you feeling today?</label>
                        <div className="flex gap-4">
                            {[
                                { value: 'poor', icon: 'sentiment_dissatisfied', label: 'Poor', color: 'text-red-500 bg-red-50 ring-red-200' },
                                { value: 'neutral', icon: 'sentiment_neutral', label: 'Okay', color: 'text-amber-500 bg-amber-50 ring-amber-200' },
                                { value: 'good', icon: 'sentiment_satisfied', label: 'Great', color: 'text-green-500 bg-green-50 ring-green-200' }
                            ].map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => setLog({ ...log, mood: option.value as any })}
                                    className={`
                                        flex-1 p-4 rounded-xl border-2 transition-all duration-200 text-center flex flex-col items-center gap-2
                                        ${log.mood === option.value 
                                            ? `border-current ${option.color} ring-1` 
                                            : 'border-slate-100 hover:border-slate-300 text-slate-400 hover:text-slate-600'
                                        }
                                    `}
                                >
                                    <span className="material-symbols-outlined text-4xl">{option.icon}</span>
                                    <span className="font-medium text-sm">{option.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Vitals Quick Entry */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Sleep (Hours)</label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                    <span className="material-symbols-outlined text-[20px]">bedtime</span>
                                </span>
                                <input
                                    type="number"
                                    min="0"
                                    max="24"
                                    step="0.5"
                                    className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
                                    value={log.sleepHours}
                                    onChange={(e) => setLog({ ...log, sleepHours: e.target.value ? parseFloat(e.target.value) : 0 })}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Water Intake (Glasses)</label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                    <span className="material-symbols-outlined text-[20px]">water_drop</span>
                                </span>
                                <input
                                    type="number"
                                    min="0"
                                    max="20"
                                    className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
                                    value={log.waterIntake}
                                    onChange={(e) => setLog({ ...log, waterIntake: e.target.value ? parseInt(e.target.value) : 0 })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Symptoms & Notes */}
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Symptoms (Optional)</label>
                            <input
                                type="text"
                                className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
                                placeholder="e.g. Headache, Nausea, Fatigue..."
                                value={log.symptoms}
                                onChange={(e) => setLog({ ...log, symptoms: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Daily Notes</label>
                            <textarea
                                rows={4}
                                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                                placeholder="Write about your day, diet, or any observations..."
                                value={log.notes}
                                onChange={(e) => setLog({ ...log, notes: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                        <button
                            type="button"
                            onClick={() => navigate('/records')}
                            className="px-6 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2.5 bg-primary hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-sm disabled:opacity-70 flex items-center gap-2"
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined text-[20px]">save</span>
                                    Save Entry
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
