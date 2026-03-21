import React, { useMemo } from 'react';
import Body from '@mjcdev/react-body-highlighter';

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

export const DigitalTwin: React.FC<DigitalTwinProps> = ({ 
    type = 'anterior', 
    highlightedMuscles = [], 
    onClick,
    height = 400,
    gender = 'male'
}) => {
    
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
                    onBodyPartClick={(b: any) => onClick && b.slug && onClick(b.slug)}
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
        </div>
    );
};
