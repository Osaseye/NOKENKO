import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DigitalTwin } from '@/components/visualizations/DigitalTwin';
import { useTwin } from '@/hooks/useTwin';
import { format } from 'date-fns';
import { systemsToMuscles } from '@/utils/twinMapper';

export const DigitalTwinPage = () => {
    const { twin } = useTwin();
    const navigate = useNavigate();
    const [twinView, setTwinView] = useState<'anterior' | 'posterior'>('anterior');

    // Visualize Systems on Body Map - simplified for cleaner UI
    const healthData = twin ? [
        { name: 'chest', value: twin.systems?.cardiovascular || 1, reason: 'Cardiovascular' },
        { name: 'abs', value: (twin.systems as any)?.digestive || 1, reason: 'Digestive' },
        { name: 'head', value: twin.systems?.nervous || 1, reason: 'Neurological' }, 
        { name: 'quadriceps', value: 0.9, reason: 'Musculoskeletal' },
    ] : [];

    return (
        <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col items-center justify-center min-h-[85vh]">
            
            {/* Header - Minimalist */}
            <div className="mb-8 flex flex-col items-center relative w-full text-center">
                <h2 className="text-3xl font-display font-bold text-slate-900 mb-2">Digital Twin</h2>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-sm font-medium mb-4">
                    <span>Version {twin?.history?.length || 1}.0</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <span>Updated {twin?.updatedAt ? format(twin.updatedAt.toDate(), 'MMM d') : 'Today'}</span>
                </div>
                <button
                    onClick={() => navigate('/twin/history')}
                    className="md:absolute right-4 top-0 inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-xl hover:bg-primary/20 transition-colors text-sm font-semibold"
                >
                    <span className="material-symbols-outlined text-sm">history</span>
                    View Previous Versions
                </button>
            </div>

            <div className="w-full flex flex-col lg:flex-row gap-8 items-center lg:items-start justify-center">
                {/* Stats Panel */}
                <div className="w-full lg:w-72 flex flex-col gap-4 order-2 lg:order-1 shrink-0">
                    <h3 className="text-lg font-bold text-slate-900 mb-2 px-2">Current Vitals</h3>
                    
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                        <div className="p-3 bg-blue-50 text-blue-500 rounded-xl">
                            <span className="material-symbols-outlined">height</span>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Height</p>
                            <p className="text-lg font-bold text-slate-900">{(twin as any)?.demographics?.height || '175'} <span className="text-sm font-medium text-slate-500">cm</span></p>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                        <div className="p-3 bg-amber-50 text-amber-500 rounded-xl">
                            <span className="material-symbols-outlined">scale</span>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Weight</p>
                            <p className="text-lg font-bold text-slate-900">{(twin as any)?.demographics?.weight || '70'} <span className="text-sm font-medium text-slate-500">kg</span></p>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                        <div className="p-3 bg-red-50 text-red-500 rounded-xl">
                            <span className="material-symbols-outlined">device_thermostat</span>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Temperature</p>
                            <p className="text-lg font-bold text-slate-900">{(twin as any)?.vitals?.temperature || '36.5'} <span className="text-sm font-medium text-slate-500">°C</span></p>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                        <div className="p-3 bg-rose-50 text-rose-500 rounded-xl">
                            <span className="material-symbols-outlined">favorite</span>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Blood Pressure</p>
                            <p className="text-lg font-bold text-slate-900">{(twin as any)?.vitals?.bloodPressure?.systolic || '120'}/{(twin as any)?.vitals?.bloodPressure?.diastolic || '80'} <span className="text-sm font-medium text-slate-500">mmHg</span></p>
                        </div>
                    </div>
                </div>

                {/* Main Interactive Twin */}
                <div className="relative w-full max-w-md flex-shrink-0 aspect-[3/4] flex items-center justify-center order-1 lg:order-2">
                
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
                    highlightedMuscles={systemsToMuscles(twin?.systems)}
                    height={600} 
                    gender={twin?.attributes?.gender as 'male' | 'female' || 'female'}
                />
            </div>
            
            {/* Empty space right to center the twin (optional) or secondary metrics */}
            <div className="hidden lg:block w-72 flex-shrink-0 order-3"></div>

            </div>

            {/* Hint */}
            <p className="mt-8 text-sm text-slate-400 animate-pulse">
                Tap any highlighted areas to view details
            </p>

        </div>
    );
};
