import React, { useMemo, useState } from 'react';
import Body from '@mjcdev/react-body-highlighter';
import { X } from 'lucide-react';

// Explicitly defining types locally to avoid import issues if type exports are weird
type Slug = 'abs' | 'adductors' | 'ankles' | 'biceps' | 'calves' | 'chest' | 'deltoids' | 
            'feet' | 'forearm' | 'gluteal' | 'hamstring' | 'hands' | 'hair' | 'head' | 
            'knees' | 'lower-back' | 'neck' | 'obliques' | 'quadriceps' | 'tibialis' | 
            'trapezius' | 'triceps' | 'upper-back';

interface DigitalTwinProps {
    type?: 'anterior' | 'posterior';
    highlightedMuscles?: Array<{ name: string; value?: number; reason?: string; color?: string }>;
    onClick?: (muscle: string) => void;
    height?: number;
    gender?: 'male' | 'female';
}

const VALID_MUSCLES = new Set<string>([
  'abs', 'adductors', 'ankles', 'biceps', 'calves', 'chest', 'deltoids', 
  'feet', 'forearm', 'gluteal', 'hamstring', 'hands', 'hair', 'head', 
  'knees', 'lower-back', 'neck', 'obliques', 'quadriceps', 'tibialis', 
  'trapezius', 'triceps', 'upper-back'
]);

const MUSCLE_MAPPING: Record<string, Slug[]> = {
    'pectoralis major': ['chest'], 'pectoralis-major': ['chest'], 'chest': ['chest'],
    'rectus abdominis': ['abs'], 'abs': ['abs'], 'abdominal': ['abs'],
    'quadriceps': ['quadriceps'], 'quads': ['quadriceps'],
    'latissimus dorsi': ['upper-back'], 'back': ['upper-back', 'lower-back'], 'upper back': ['upper-back'],
    'gluteus maximus': ['gluteal'], 'glutes': ['gluteal'],
    'trapezius': ['trapezius'],
    'deltoids': ['deltoids'], 'shoulders': ['deltoids'],
    'biceps': ['biceps'],
    'triceps': ['triceps'],
    'hamstrings': ['hamstring'], 'legs': ['quadriceps', 'hamstring', 'calves'],
    'gastrocnemius': ['calves'], 'calves': ['calves'],
    'obliques': ['obliques'],
    'head': ['head'], 'brain': ['head'],
    'neck': ['neck'],
    'knees': ['knees']
};

const getBaselineInfo = (slug: string) => {
    const baselines: Record<string, { label: string; value: string }[]> = {
        'chest': [{ label: 'Heart Rate', value: '72 bpm' }, { label: 'O2 Saturation', value: '98%' }],
        'abs': [{ label: 'Gut Health', value: 'Good' }, { label: 'Hydration', value: 'Optimal' }],
        'head': [{ label: 'Stress Level', value: 'Low' }, { label: 'Sleep Quality', value: '7.5 hrs' }],
        'quadriceps': [{ label: 'Muscle Mass', value: 'Average' }, { label: 'Recovery', value: '90%' }],
    };
    return baselines[slug] || [
        { label: 'Estimated Blood Flow', value: 'Normal' },
        { label: 'Tissue Status', value: 'Healthy' },
        { label: 'General Health Check', value: 'Optimal' }
    ];
};

export const DigitalTwin: React.FC<DigitalTwinProps> = ({ 
    type = 'anterior', 
    highlightedMuscles = [], 
    onClick,
    height = 400,
    gender = 'male'
}) => {
    const [selectedPart, setSelectedPart] = useState<{ slug: string; intensity: number; reason?: string; fill?: string; valueFallback?: string } | null>(null);

    const data = useMemo(() => {
        const results: any[] = [];
        // Default to showing something if empty to prove render
        if (!highlightedMuscles || highlightedMuscles.length === 0) return [];

        highlightedMuscles.forEach(m => {
            const lowerName = m.name.toLowerCase();
            let targets: string[] = [];
            
            if (MUSCLE_MAPPING[lowerName]) targets = MUSCLE_MAPPING[lowerName];
            else if (VALID_MUSCLES.has(lowerName)) targets = [lowerName];
            else if (lowerName === 'heart') targets = ['chest'];
            
            targets.forEach(slug => {
                results.push({ slug: slug, intensity: m.value || 1, reason: m.reason, fill: m.color });
            });
        });
        // Deduplicate logic for annotations could be here, but we'll handle it in rendering
        return results;
    }, [highlightedMuscles]);

    // Use a numeric scale derived from height, defaulting to 1 (standard size approx 400px usually)
    // If height is 400, scale 1. If 200, scale 0.5.
    const calculatedScale = height ? (height / 350) : 1; 

    return (
        <div className='flex flex-col items-center justify-center w-full relative' style={{ minHeight: height || 400 }}>
             
             {/* Body Component */}
             <div className="relative z-10 transition-all duration-300">
                 <Body 
                    data={data.map(d => ({ slug: d.slug, intensity: d.intensity, fill: d.fill }))}
                    scale={calculatedScale} 
                    side={type === 'anterior' ? 'front' : 'back'}
                    gender={gender}
                    onBodyPartClick={(b: any) => {
                        if (onClick && b.slug) onClick(b.slug);
                        if (b.slug) {
                            const found = data.find(d => d.slug === b.slug);
                            const finalIntensity = found?.intensity ?? 1;
                            const score = Math.round(finalIntensity * 100);
                            const defaultStatus = score >= 90 ? 'Status: Optimal' : (score >= 70 ? 'Status: Good' : 'Status: Needs Attention');
                            
                            setSelectedPart({
                                slug: b.slug,
                                intensity: finalIntensity,
                                reason: found?.reason || defaultStatus,
                                fill: found?.fill || '#22c55e',
                                valueFallback: `Score: ${score}/100`
                            });
                        }
                    }}
                 />
             </div>

             {/* Bottom Legend/Explanations */}
             <div className="mt-4 w-full px-2 space-y-2">
                 {data.filter(d => d.reason).map((d, i) => (
                     <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-red-50/80 border border-red-100/50 shadow-sm animate-in fade-in slide-in-from-bottom-2">
                         <div className="w-2.5 h-2.5 rounded-full bg-red-500 mt-1.5 shrink-0 shadow-sm ring-2 ring-red-200" />
                         <div className="flex-1">
                             <div className="flex items-center gap-2 mb-0.5">
                                <span className="text-xs font-bold uppercase text-red-700 tracking-wider">
                                    {d.slug.replace(/-/g, ' ')}
                                </span>
                             </div>
                             <p className="text-sm text-slate-700 leading-relaxed font-medium">
                                 {d.reason}
                             </p>
                         </div>
                     </div>
                 ))}
             </div>

             {/* Selected Part Modal */}
             {selectedPart && (
                 <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm rounded-xl p-4 animate-in fade-in duration-200">
                     <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
                         <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                             <h3 className="text-lg font-bold text-slate-800 capitalize flex items-center gap-2">
                                 <div className="w-3 h-3 rounded-full" style={{ backgroundColor: selectedPart.fill || '#22c55e' }} />
                                 {selectedPart.slug.replace(/-/g, ' ')}
                             </h3>
                             <button 
                                 onClick={() => setSelectedPart(null)}
                                 className="p-1.5 rounded-full hover:bg-slate-200 text-slate-500 transition-colors"
                             >
                                 <X className="w-5 h-5" />
                             </button>
                         </div>
                         
                         <div className="p-5 flex flex-col gap-5">
                             <div className="flex flex-col items-center justify-center text-center">
                                 <div className="text-3xl font-black text-slate-800 tracking-tight">
                                     {Math.round(selectedPart.intensity * 100)}/100
                                 </div>
                                 <div className="mt-2 inline-flex border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700 rounded-full">
                                     {selectedPart.reason}
                                 </div>
                             </div>

                             <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
                                 {getBaselineInfo(selectedPart.slug).map((stat, i) => (
                                     <div key={i} className="bg-slate-50 p-3 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center text-center hover:bg-slate-100 transition-colors">
                                         <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">{stat.label}</p>
                                         <p className="text-sm font-bold text-slate-800">{stat.value}</p>
                                     </div>
                                 ))}
                             </div>
                         </div>
                     </div>
                 </div>
             )}
        </div>
    );
};
