import { useState } from 'react';
import { DigitalTwin } from '@/components/visualizations/DigitalTwin';
import { useTwin } from '@/hooks/useTwin';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

export const DigitalTwinPage = () => {
    const { twin } = useTwin();
    const [twinView, setTwinView] = useState<'anterior' | 'posterior'>('anterior');
    const [selectedBodyPart, setSelectedBodyPart] = useState<string | null>(null);

    // Visualize Systems on Body Map - simplified for cleaner UI
    const healthData = twin ? [
        { name: 'chest', value: twin.systems?.cardiovascular || 1, reason: 'Cardiovascular' },
        { name: 'abs', value: (twin.systems as any)?.digestive || 1, reason: 'Digestive' },
        { name: 'head', value: twin.systems?.nervous || 1, reason: 'Neurological' }, 
        { name: 'quadriceps', value: 0.9, reason: 'Musculoskeletal' },
    ] : [];

    // Mock data for body part modals
    const getBodyPartDetails = (part: string) => {
        const details: Record<string, any> = {
            'chest': { title: 'Thoracic Region', stats: [{ label: 'Heart Rate', value: '72 bpm' }, { label: 'O2 Saturation', value: '98%' }] },
            'abs': { title: 'Abdominal Region', stats: [{ label: 'Gut Health', value: 'Good' }, { label: 'Hydration', value: 'Optimal' }] },
            'head': { title: 'Cranial Region', stats: [{ label: 'Stress Level', value: 'Low' }, { label: 'Sleep Quality', value: '7.5 hrs' }] },
            'quadriceps': { title: 'Musculoskeletal', stats: [{ label: 'Muscle Mass', value: 'Average' }, { label: 'Recovery', value: '90%' }] },
        };
        return details[part] || { title: part.charAt(0).toUpperCase() + part.slice(1), stats: [] };
    };

    return (
        <div className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col items-center justify-center min-h-[85vh]">
            
            {/* Header - Minimalist */}
            <div className="mb-8 text-center">
                <h2 className="text-3xl font-display font-bold text-slate-900 mb-2">Digital Twin</h2>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-sm font-medium">
                    <span>Version {twin?.history?.length || 1}.0</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <span>Updated {twin?.updatedAt ? format(twin.updatedAt.toDate(), 'MMM d') : 'Today'}</span>
                </div>
            </div>

            {/* Main Interactive Twin */}
            <div className="relative w-full max-w-md aspect-[3/4] flex items-center justify-center">
                
                {/* View Toggle */}
                <div className="absolute top-0 right-0 z-20">
                    <button 
                        onClick={() => setTwinView(v => v === 'anterior' ? 'posterior' : 'anterior')}
                        className="p-2 bg-white rounded-xl shadow-sm border border-slate-200 text-slate-500 hover:text-primary transition-colors"
                        title={`View ${twinView === 'anterior' ? 'Back' : 'Front'}`}
                    >
                        <span className="material-symbols-outlined">
                            {twinView === 'anterior' ? 'accessibility_new' : 'accessibility'}
                        </span>
                    </button>
                </div>

                <DigitalTwin 
                    type={twinView} 
                    highlightedMuscles={healthData}
                    height={600} 
                    gender={twin?.attributes?.gender as 'male' | 'female' || 'female'}
                    onClick={(part) => setSelectedBodyPart(part)}
                />

                {/* Body Part Modal */}
                <AnimatePresence>
                    {selectedBodyPart && (
                        <motion.div 
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.95 }}
                            className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-slate-100 z-30"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">{getBodyPartDetails(selectedBodyPart).title}</h3>
                                    <p className="text-xs text-slate-500 uppercase tracking-wide">Regional Analysis</p>
                                </div>
                                <button 
                                    onClick={() => setSelectedBodyPart(null)}
                                    className="p-1 rounded-full hover:bg-slate-100 text-slate-400"
                                >
                                    <span className="material-symbols-outlined text-sm">close</span>
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {getBodyPartDetails(selectedBodyPart).stats.map((stat: any, i: number) => (
                                    <div key={i} className="bg-slate-50 p-3 rounded-xl">
                                        <p className="text-xs text-slate-500 mb-1">{stat.label}</p>
                                        <p className="text-lg font-bold text-slate-900">{stat.value}</p>
                                    </div>
                                ))}
                                {getBodyPartDetails(selectedBodyPart).stats.length === 0 && (
                                    <div className="col-span-2 text-center py-4 text-slate-400 text-sm">
                                        No specific metrics recorded for this region.
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Hint */}
            {!selectedBodyPart && (
                <p className="mt-8 text-sm text-slate-400 animate-pulse">
                    Tap any highlighted areas to view details
                </p>
            )}

        </div>
    );
};
