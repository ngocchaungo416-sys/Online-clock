import React, { useMemo } from 'react';
import { ColorTheme } from '../types';

interface AnalogClockProps {
  time: Date;
  size: number;
  theme: ColorTheme;
  flash?: boolean;
}

const AnalogClock: React.FC<AnalogClockProps> = ({ time, size, theme, flash }) => {
  const radius = size * 0.45;
  const center = size / 2;
  const numberRadius = size * 0.35; // Radius for placing numbers
  
  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  // Calculate angles
  const secondAngle = seconds * 6;
  const minuteAngle = minutes * 6 + seconds * 0.1;
  const hourAngle = (hours % 12) * 30 + minutes * 0.5;

  const ticks = useMemo(() => {
    return Array.from({ length: 60 }).map((_, i) => {
      const isHour = i % 5 === 0;
      const angle = i * 6;
      const length = isHour ? radius * 0.1 : radius * 0.05; // Shortened ticks to make room for numbers
      const width = isHour ? 3 : 1;
      
      const r1 = radius;
      const r2 = radius - length;
      
      const x1 = center + r1 * Math.sin((angle * Math.PI) / 180);
      const y1 = center - r1 * Math.cos((angle * Math.PI) / 180);
      const x2 = center + r2 * Math.sin((angle * Math.PI) / 180);
      const y2 = center - r2 * Math.cos((angle * Math.PI) / 180);

      return (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={theme.on}
          strokeWidth={width}
          opacity={isHour ? 1 : 0.4}
          style={{ filter: isHour ? `drop-shadow(0 0 4px ${theme.glow})` : 'none' }}
        />
      );
    });
  }, [center, radius, theme]);

  const numbers = useMemo(() => {
      return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => {
          const angle = num * 30;
          const x = center + numberRadius * Math.sin((angle * Math.PI) / 180);
          const y = center - numberRadius * Math.cos((angle * Math.PI) / 180);
          
          return (
              <text
                  key={num}
                  x={x}
                  y={y}
                  dy="0.35em" // Center vertically
                  textAnchor="middle"
                  fill={theme.on}
                  fontSize={size * 0.08}
                  fontWeight="bold"
                  style={{ 
                      filter: `drop-shadow(0 0 4px ${theme.glow})`,
                      fontFamily: 'Inter, sans-serif' 
                  }}
              >
                  {num}
              </text>
          );
      });
  }, [center, numberRadius, size, theme]);

  return (
    <div style={{ width: size, height: size }} className="relative flex items-center justify-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
            <filter id="glow-hand">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>

        {/* Outer Ring */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="transparent"
          stroke={theme.off}
          strokeWidth="4"
          opacity="0.2"
        />
        
        {/* Ticks */}
        {ticks}

        {/* Numbers */}
        {numbers}

        {/* Hour Hand */}
        <line
          x1={center}
          y1={center}
          x2={center + (radius * 0.5) * Math.sin((hourAngle * Math.PI) / 180)}
          y2={center - (radius * 0.5) * Math.cos((hourAngle * Math.PI) / 180)}
          stroke={theme.on}
          strokeWidth="6"
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 8px ${theme.glow})` }}
        />

        {/* Minute Hand */}
        <line
          x1={center}
          y1={center}
          x2={center + (radius * 0.8) * Math.sin((minuteAngle * Math.PI) / 180)}
          y2={center - (radius * 0.8) * Math.cos((minuteAngle * Math.PI) / 180)}
          stroke={theme.on}
          strokeWidth="4"
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 8px ${theme.glow})` }}
        />

        {/* Second Hand */}
        <line
          x1={center}
          y1={center}
          x2={center + (radius * 0.9) * Math.sin((secondAngle * Math.PI) / 180)}
          y2={center - (radius * 0.9) * Math.cos((secondAngle * Math.PI) / 180)}
          stroke={flash ? '#ffffff' : theme.on}
          strokeWidth="2"
          opacity={0.8}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 4px ${theme.glow})` }}
        />

        {/* Center Dot */}
        <circle
          cx={center}
          cy={center}
          r="4"
          fill={theme.on}
          style={{ filter: `drop-shadow(0 0 4px ${theme.glow})` }}
        />
      </svg>
    </div>
  );
};

export default AnalogClock;