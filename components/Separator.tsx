import React from 'react';
import { ColorTheme } from '../types';

interface SeparatorProps {
  active?: boolean;
  height?: number;
  theme: ColorTheme;
  flash?: boolean;
}

const Separator: React.FC<SeparatorProps> = ({ active = true, height = 120, theme, flash = false }) => {
  const width = height * 0.3;
  
  return (
    <div className="relative inline-flex flex-col justify-center items-center gap-8" style={{ width, height, paddingBottom: height * 0.1 }}>
       {[0, 1].map(i => (
         <div 
          key={i}
          className={`rounded-full transition-all duration-200`}
          style={{
            width: height * 0.12,
            height: height * 0.12,
            backgroundColor: flash && active ? '#ffffff' : (active ? theme.on : theme.off),
            opacity: active ? 1 : 0.05,
            boxShadow: flash && active ? `0 0 20px ${theme.on}` : (active ? `0 0 15px ${theme.glow}` : 'none'),
            filter: flash && active ? 'brightness(2)' : 'none'
          }}
         />
       ))}
    </div>
  );
};

export default Separator;