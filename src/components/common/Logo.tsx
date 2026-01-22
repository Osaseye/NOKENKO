import type { HTMLAttributes } from 'react';

interface LogoProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'light' | 'dark' | 'color';
  className?: string;
}

export const Logo = ({ variant = 'color', className = '', ...props }: LogoProps) => {
  return (
    <div className={`flex items-center gap-2 ${className}`} {...props}>
      <img src="/icon.png" alt="Nokenko Logo" className="w-10 h-10 object-contain" />
      
      <span className={`font-display font-bold text-xl tracking-tight
        ${variant === 'light' ? 'text-white' : 'text-gray-900'}
      `}>
        Nokenko
      </span>
    </div>
  );
};
