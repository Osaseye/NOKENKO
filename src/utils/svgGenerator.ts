// SVG Digital Twin generator
// Generates static SVG representation of health status

import { Gender, TwinStatus, HEALTH_COLORS } from '@/types';

interface BodyRegion {
  id: string;
  name: string;
  path: string;
  status: TwinStatus;
}

export interface TwinSVGOptions {
  gender: Gender;
  regions: BodyRegion[];
  width?: number;
  height?: number;
}

const MALE_SILHOUETTE = `
  M 150 50 
  C 150 30, 170 30, 170 50
  L 175 100
  L 200 150
  L 200 250
  L 190 350
  L 180 400
  L 170 420
  L 150 420
  L 130 420
  L 120 400
  L 110 350
  L 100 250
  L 100 150
  L 125 100
  L 130 50
  C 130 30, 150 30, 150 50
  Z
`;

const FEMALE_SILHOUETTE = `
  M 150 50
  C 150 30, 170 30, 170 50
  L 172 100
  L 185 120
  L 195 150
  L 195 250
  L 190 350
  L 180 400
  L 170 420
  L 150 420
  L 130 420
  L 120 400
  L 110 350
  L 105 250
  L 105 150
  L 115 120
  L 128 100
  L 130 50
  C 130 30, 150 30, 150 50
  Z
`;

const DEFAULT_REGIONS: Record<string, string> = {
  head: 'M 150 30 C 130 30, 130 70, 150 70 C 170 70, 170 30, 150 30 Z',
  chest: 'M 125 100 L 175 100 L 175 180 L 125 180 Z',
  abdomen: 'M 125 180 L 175 180 L 175 260 L 125 260 Z',
  pelvis: 'M 125 260 L 175 260 L 175 320 L 125 320 Z',
  leftArm: 'M 125 110 L 100 150 L 100 250 L 110 250 L 110 150 L 125 140 Z',
  rightArm: 'M 175 110 L 200 150 L 200 250 L 190 250 L 190 150 L 175 140 Z',
  leftLeg: 'M 130 320 L 125 420 L 135 420 L 140 320 Z',
  rightLeg: 'M 170 320 L 165 420 L 175 420 L 180 320 Z',
};

export const generateTwinSVG = (options: TwinSVGOptions): string => {
  const { gender, regions, width = 300, height = 450 } = options;
  
  const silhouette = gender === Gender.Male ? MALE_SILHOUETTE : FEMALE_SILHOUETTE;
  
  const regionElements = regions.map(region => {
    const color = HEALTH_COLORS[region.status];
    const path = region.path || DEFAULT_REGIONS[region.id] || '';
    
    return `
      <g id="${region.id}" class="region">
        <path 
          d="${path}"
          fill="${color}"
          fill-opacity="0.3"
          stroke="${color}"
          stroke-width="2"
        />
        <title>${region.name} - ${region.status}</title>
      </g>
    `;
  }).join('\n');

  return `
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 ${width} ${height}"
      width="${width}"
      height="${height}"
      role="img"
      aria-label="Digital Health Twin"
    >
      <!-- Background -->
      <rect width="${width}" height="${height}" fill="#F8FAFC"/>
      
      <!-- Base silhouette -->
      <g id="base-silhouette">
        <path 
          d="${silhouette}"
          fill="#E5E7EB"
          stroke="#9CA3AF"
          stroke-width="2"
        />
      </g>
      
      <!-- Health status regions -->
      ${regionElements}
      
      <!-- Legend -->
      <g id="legend" transform="translate(10, ${height - 80})">
        <text x="0" y="0" font-family="Inter" font-size="12" fill="#111827" font-weight="600">Status:</text>
        <circle cx="5" cy="20" r="5" fill="${HEALTH_COLORS.Normal}"/>
        <text x="15" y="24" font-family="Inter" font-size="10" fill="#111827">Normal</text>
        
        <circle cx="70" cy="20" r="5" fill="${HEALTH_COLORS.Attention}"/>
        <text x="80" y="24" font-family="Inter" font-size="10" fill="#111827">Attention</text>
        
        <circle cx="145" cy="20" r="5" fill="${HEALTH_COLORS.Critical}"/>
        <text x="155" y="24" font-family="Inter" font-size="10" fill="#111827">Critical</text>
        
        <circle cx="210" cy="20" r="5" fill="${HEALTH_COLORS.NoData}"/>
        <text x="220" y="24" font-family="Inter" font-size="10" fill="#111827">No Data</text>
      </g>
    </svg>
  `.trim();
};

export const saveSVGToFile = (svgString: string, filename: string): void => {
  const blob = new Blob([svgString], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};
