import React, { useState } from 'react';

// Types
export type BodyRegionId = 'brain' | 'heart' | 'lungs' | 'liver' | 'stomach' | 'intestines' | 'skeletal' | 'muscular' | 'general';
export type BodySystemStatus = 'normal' | 'attention' | 'critical' | 'unknown';

interface BodyRegion {
  id: BodyRegionId;
  name: string;
  path: string;
  center: { x: number; y: number };
}

interface DigitalTwinProps {
  height?: number;
  gender?: 'male' | 'female' | 'neutral';
  interactive?: boolean;
}

// Medical Atlas Style Paths (Normalized to 0-200 width, 0-600 height coordinate system roughly)
// These paths are designed to be anatomically proportionate, not cartoonish.
const ANATOMY = {
  // Base neutral silhouette
  silhouette: "M100,20 C115,20 125,30 125,45 C125,55 135,60 145,65 L155,70 C170,75 180,85 175,110 L170,220 C170,230 165,240 160,250 L160,350 C160,370 155,550 150,580 L135,580 L135,350 L105,350 L105,580 L90,580 C85,550 80,370 80,350 L80,250 C75,240 70,230 70,220 L65,110 C60,85 70,75 85,70 L95,65 C105,60 115,55 115,45 C115,30 120,20 100,20 Z",
  
  // Subtle internal contour for depth (Musculature hint)
  contours: "M120,70 L120,220 M100,350 L140,350 M85,110 Q90,150 85,200 M155,110 Q150,150 155,200", 

  regions: {
    brain: {
      id: 'brain',
      name: 'Neurological System',
      path: "M105,25 C105,20 135,20 135,35 C135,45 130,50 120,50 C110,50 105,45 105,35 Z",
      center: { x: 120, y: 35 }
    },
    lungs: {
      id: 'lungs',
      name: 'Respiratory System',
      // Left and Right lungs
      path: "M105,80 Q118,75 118,110 Q118,125 105,120 Z M135,80 Q122,75 122,110 Q122,125 135,120 Z",
      center: { x: 120, y: 100 }
    },
    heart: {
      id: 'heart',
      name: 'Cardiovascular System',
      path: "M122,95 C128,90 135,95 132,105 L126,110 L120,105 C117,95 122,95 125,95",
      center: { x: 126, y: 100 }
    },
    liver: {
      id: 'liver',
      name: 'Hepatic System',
      path: "M105,130 Q125,125 135,135 L135,145 Q120,150 105,145 Z",
      center: { x: 120, y: 140 }
    },
    stomach: {
      id: 'stomach',
      name: 'Digestive System',
      path: "M125,140 C135,140 130,165 120,160 C115,155 120,140 125,140",
      center: { x: 125, y: 150 }
    },
    intestines: {
      id: 'intestines',
      name: 'Gastrointestinal',
      path: "M110,165 H130 V195 H110 Z", // Simplified block for lower abdomen
      center: { x: 120, y: 180 }
    },
    skeletal: {
      id: 'skeletal',
      name: 'Skeletal System',
      path: "M80,250 L80,350 M160,250 L160,350 M105,350 L105,580 M135,350 L135,580", // Arm and Leg bones hint
      center: { x: 160, y: 300 }
    }
  } as Record<string, BodyRegion>
};

export const DigitalTwin: React.FC<DigitalTwinProps> = ({ 
  height = 500, 
  interactive = true 
}) => {
  const [activeRegion, setActiveRegion] = useState<BodyRegionId | null>(null);
  const width = height * 0.5; // Maintain roughly 1:2 aspect ratio

  // Status simulation
  const getRegionStatus = (id: string): BodySystemStatus => {
    if (id === 'heart') return 'normal';
    if (id === 'brain') return 'normal';
    // Randomize slightly for "Live" feel in demo, or hardcode generic
    return 'normal';
  };

  const getStatusColor = (status: BodySystemStatus) => {
    switch (status) {
      case 'normal': return 'url(#gradient-normal)';
      case 'attention': return 'url(#gradient-attention)';
      case 'critical': return 'url(#gradient-critical)';
      default: return 'none';
    }
  };

  return (
    <div className="relative flex justify-center items-center" style={{ height, width }}>
      <svg 
        viewBox="0 0 240 600" 
        style={{ height: '100%', width: 'auto', maxHeight: '100%' }}
        className="drop-shadow-2xl transition-all duration-500"
      >
        <defs>
          {/* 4. Subtle Depth Tricks (Gradients) */}
          <linearGradient id="body-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F1F5F9" /> {/* Slate-100 */}
            <stop offset="50%" stopColor="#E2E8F0" /> {/* Slate-200 */}
            <stop offset="100%" stopColor="#F1F5F9" />
          </linearGradient>

          <linearGradient id="gradient-normal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#0F766E" stopOpacity="0.8" />
          </linearGradient>
          
          <linearGradient id="gradient-attention" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0.8" />
          </linearGradient>

          {/* Inner Shadow Filter */}
          <filter id="inner-glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="arithmetic" k2="-1" k3="1" />
          </filter>
          
           <filter id="glow-highlight" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. Base Silhouette (Soft Medical Gray) */}
        <path 
          d={ANATOMY.silhouette} 
          fill="url(#body-gradient)" 
          stroke="#CBD5E1" 
          strokeWidth="1"
        />

        {/* 2. Muscle Shading Layer (Contours) */}
        <path 
          d={ANATOMY.contours} 
          fill="none" 
          stroke="#94A3B8" 
          strokeWidth="0.5" 
          opacity="0.3" 
        />

        {/* 3. Organ Regions (Interactive) */}
        {Object.values(ANATOMY.regions).map((region) => {
          const isActive = activeRegion === region.id;
          const status = getRegionStatus(region.id);
          
          return (
            <g 
              key={region.id}
              onMouseEnter={() => interactive && setActiveRegion(region.id as BodyRegionId)}
              onMouseLeave={() => interactive && setActiveRegion(null)}
              className="transition-all duration-300 cursor-pointer"
              style={{ opacity: isActive ? 1 : 0.4 }}
            >
              <path 
                d={region.path}
                fill={isActive ? getStatusColor(status) : "#94A3B8"} // Inactive organs are gray ghosted
                stroke={isActive ? "white" : "none"}
                strokeWidth={isActive ? 1.5 : 0}
                filter={isActive ? "url(#glow-highlight)" : ""}
                className="transition-all duration-300"
              />
            </g>
          );
        })}
        
        {/* Scanning Line Effect (Optional, can be toggled) */}
        <rect x="50" y="0" width="140" height="2" fill="#2DD4BF" opacity="0.5">
           <animate attributeName="y" from="0" to="600" dur="4s" repeatCount="indefinite" />
           <animate attributeName="opacity" values="0;1;0" dur="4s" repeatCount="indefinite" />
        </rect>
      </svg>

      {/* Floating Info Panel (Side Panel as requested) */}
      {activeRegion && (
        <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur border border-gray-200 p-4 rounded-xl shadow-xl w-48 animate-in fade-in slide-in-from-left-4 duration-300 z-20">
          <h4 className="font-display font-bold text-gray-900 mb-1">
            {ANATOMY.regions[activeRegion].name}
          </h4>
          <div className="flex items-center gap-2 mb-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
            </span>
            <span className="text-xs font-mono text-teal-600 font-bold uppercase">Normal</span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            All biometrics within standard range. Last scan: 2 mins ago.
          </p>
        </div>
      )}
    </div>
  );
};