import React, { useMemo } from 'react';
import Body from '@mjcdev/react-body-highlighter';

// Explicitly defining types locally to avoid import issues if type exports are weird
type Slug = 'abs' | 'adductors' | 'ankles' | 'biceps' | 'calves' | 'chest' | 'deltoids' | 
            'feet' | 'forearm' | 'gluteal' | 'hamstring' | 'hands' | 'hair' | 'head' | 
            'knees' | 'lower-back' | 'neck' | 'obliques' | 'quadriceps' | 'tibialis' | 
            'trapezius' | 'triceps' | 'upper-back';

interface DigitalTwinProps {
    type?: 'anterior' | 'posterior';
    highlightedMuscles?: Array<{ name: string; value?: number }>;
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
                results.push({ slug: slug, intensity: m.value || 1 });
            });
        });
        return results;
    }, [highlightedMuscles]);

    // Use a numeric scale derived from height, defaulting to 1 (standard size approx 400px usually)
    // If height is 400, scale 1. If 200, scale 0.5.
    const calculatedScale = height ? (height / 350) : 1; 

    return (
        <div className='flex items-center justify-center w-full h-full relative' style={{ minHeight: height || 400, overflow: 'hidden' }}>
             <Body 
                data={data}
                scale={calculatedScale} 
                side={type === 'anterior' ? 'front' : 'back'}
                gender={gender}
                onBodyPartClick={(b: any) => b.slug && onClick?.(b.slug)}
                // Removed explicit colors to use defaults first to ensure visibility
             />
        </div>
    );
};
