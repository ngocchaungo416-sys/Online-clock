import React, { useMemo } from 'react';
import { DigitValue, ColorTheme } from '../types';

interface DigitProps {
  value: DigitValue;
  height?: number;
  theme: ColorTheme;
  flash?: boolean;
}

// Map numbers to segment activation (a, b, c, d, e, f, g)
const SEGMENT_MAP: Record<number, boolean[]> = {
  0: [true, true, true, true, true, true, false],
  1: [false, true, true, false, false, false, false],
  2: [true, true, false, true, true, false, true],
  3: [true, true, true, true, false, false, true],
  4: [false, true, true, false, false, true, true],
  5: [true, false, true, true, false, true, true],
  6: [true, false, true, true, true, true, true],
  7: [true, true, true, false, false, false, false],
  8: [true, true, true, true, true, true, true],
  9: [true, true, true, true, false, true, true],
};

const Digit: React.FC<DigitProps> = ({ value, height = 120, theme, flash = false }) => {
  // Dimensions
  const width = height * 0.6;
  const strokeWidth = height * 0.12;
  // Calculated Points for "3D" hexagonal segments
  // We define shapes based on a 100x180 coordinate system and scale it
  // Coordinate space: 0,0 to 100,180
  
  const segments = useMemo(() => {
    const activeSegments = value !== null && SEGMENT_MAP[value] ? SEGMENT_MAP[value] : [false, false, false, false, false, false, false];
    
    // Helper to generate path data for a generic hexagonal segment
    // Point order: Bottom-Left, Top-Left, Top-Right, Bottom-Right
    // But we need 6 points for a hexagon
    
    // Coordinate helpers
    const hStart = 10;
    const hEnd = 90;
    const vStart = 10;
    const vMid = 90;
    const vEnd = 170;
    
    // Thickness
    const t = 14; // half thickness roughly
    const bevel = 4;
    
    // Segment A (Top)
    const pathA = `M ${hStart + bevel},${vStart} L ${hStart + t},${vStart + t} L ${hEnd - t},${vStart + t} L ${hEnd - bevel},${vStart} L ${hEnd - t},${vStart - t} L ${hStart + t},${vStart - t} Z`;
    
    // Segment B (Top-Right)
    const pathB = `M ${hEnd},${vStart + bevel} L ${hEnd - t},${vStart + t} L ${hEnd - t},${vMid - t} L ${hEnd},${vMid - bevel} L ${hEnd + t},${vMid - t} L ${hEnd + t},${vStart + t} Z`;
    
    // Segment C (Bottom-Right)
    const pathC = `M ${hEnd},${vMid + bevel} L ${hEnd - t},${vMid + t} L ${hEnd - t},${vEnd - t} L ${hEnd},${vEnd - bevel} L ${hEnd + t},${vEnd - t} L ${hEnd + t},${vMid + t} Z`;
    
    // Segment D (Bottom)
    const pathD = `M ${hStart + bevel},${vEnd} L ${hStart + t},${vEnd - t} L ${hEnd - t},${vEnd - t} L ${hEnd - bevel},${vEnd} L ${hEnd - t},${vEnd + t} L ${hStart + t},${vEnd + t} Z`;
    
    // Segment E (Bottom-Left)
    const pathE = `M ${hStart},${vMid + bevel} L ${hStart + t},${vMid + t} L ${hStart + t},${vEnd - t} L ${hStart},${vEnd - bevel} L ${hStart - t},${vEnd - t} L ${hStart - t},${vMid + t} Z`;
    
    // Segment F (Top-Left)
    const pathF = `M ${hStart},${vStart + bevel} L ${hStart + t},${vStart + t} L ${hStart + t},${vMid - t} L ${hStart},${vMid - bevel} L ${hStart - t},${vMid - t} L ${hStart - t},${vStart + t} Z`;
    
    // Segment G (Middle)
    const pathG = `M ${hStart + bevel},${vMid} L ${hStart + t},${vMid + 6} L ${hEnd - t},${vMid + 6} L ${hEnd - bevel},${vMid} L ${hEnd - t},${vMid - 6} L ${hStart + t},${vMid - 6} Z`;

    return [
      { id: 'a', d: pathA, active: activeSegments[0] },
      { id: 'b', d: pathB, active: activeSegments[1] },
      { id: 'c', d: pathC, active: activeSegments[2] },
      { id: 'd', d: pathD, active: activeSegments[3] },
      { id: 'e', d: pathE, active: activeSegments[4] },
      { id: 'f', d: pathF, active: activeSegments[5] },
      { id: 'g', d: pathG, active: activeSegments[6] },
    ];
  }, [value]);

  return (
    <div className="relative inline-block" style={{ width, height }}>
      <svg
        viewBox="-10 -10 120 200"
        className="w-full h-full overflow-visible"
        style={{ filter: `drop-shadow(0px 0px 4px ${theme.glow})` }}
      >
        <defs>
          <filter id="inner-glow">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          
          <linearGradient id="segmentGradientOn" x1="0%" y1="0%" x2="100%" y2="100%">
             <stop offset="0%" style={{ stopColor: theme.on, stopOpacity: 1 }} />
             <stop offset="50%" style={{ stopColor: '#ffffff', stopOpacity: 0.8 }} />
             <stop offset="100%" style={{ stopColor: theme.on, stopOpacity: 1 }} />
          </linearGradient>
        </defs>

        {segments.map((seg) => {
          // If flashing, all active segments become white/extra bright.
          // Or if you want the whole digit to flash regardless of value:
          // const isLit = flash || seg.active;
          // But usually flashing the value is better.
          const fill = flash && seg.active ? '#ffffff' : (seg.active ? theme.on : theme.off);
          const opacity = flash && seg.active ? 1 : (seg.active ? 1 : 0.05);
          const filter = flash && seg.active ? `drop-shadow(0 0 15px ${theme.on}) brightness(2)` : (seg.active ? `drop-shadow(0 0 8px ${theme.glow})` : 'none');

          return (
            <path
              key={seg.id}
              d={seg.d}
              fill={fill}
              stroke={flash && seg.active ? '#ffffff' : (seg.active ? theme.on : 'transparent')}
              strokeWidth="0"
              className="transition-all duration-200"
              style={{
                 fill,
                 opacity,
                 filter
              }}
            />
          );
        })}
        
        {/* Shine effect overlay for 3D glassy look */}
        {segments.map((seg) => (
           <path
            key={`shine-${seg.id}`}
            d={seg.d}
            fill="url(#segmentGradientOn)"
            className="pointer-events-none"
            style={{
                opacity: seg.active ? 0.3 : 0,
                mixBlendMode: 'overlay'
            }}
           />
        ))}
      </svg>
    </div>
  );
};

export default Digit;