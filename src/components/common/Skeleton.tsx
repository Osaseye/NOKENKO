import React from 'react';

interface SkeletonProps {
    className?: string;
    width?: string | number;
    height?: string | number;
    variant?: 'text' | 'circular' | 'rectangular';
}

export const Skeleton = ({ className = '', width, height, variant = 'text' }: SkeletonProps) => {
    const style = { width, height };
    
    const baseClasses = "animate-pulse bg-slate-200/80";
    const variantClasses = {
        text: "rounded h-4 w-full",
        circular: "rounded-full",
        rectangular: "rounded-lg"
    };

    return (
        <div 
            className={`${baseClasses} ${variantClasses[variant]} ${className}`} 
            style={style}
        />
    );
};
