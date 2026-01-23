import React from 'react';
import Model from 'react-body-highlighter';

interface DigitalTwinProps {
    type?: 'anterior' | 'posterior';
    highlightedMuscles?: Array<{ name: string; value?: number }>;
    onClick?: (muscle: string) => void;
    height?: number;
}

export const DigitalTwin: React.FC<DigitalTwinProps> = ({ 
    type = 'anterior', 
    highlightedMuscles = [], 
    onClick,
    height = 400
}) => {
    // Map simplified names to the library's expected muscle names if needed
    // For now assuming highlightedMuscles passed are correct
    // Example: "pectoralis major", "rectus abdominis", "quadriceps"

    const data = highlightedMuscles.map(m => ({
        name: m.name,
        muscles: [m.name.toLowerCase().replace(/\s+/g, '-')] 
    }));

    return (
        <div className="h-full w-full flex items-center justify-center">
             <Model 
                data={data}
                style={{ width: '100%', height: `${height}px` }}
                type={type}
                onClick={({ muscle }: { muscle: string }) => onClick?.(muscle)}
                highlightedColors={['#e6f7ff', '#1890ff']} // Light blue to primary blue
            />
        </div>
    );
};
