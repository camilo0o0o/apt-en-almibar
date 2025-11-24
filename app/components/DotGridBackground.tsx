'use client';

import React, { useEffect, useState } from 'react';

interface DotGridBackgroundProps {
  children?: React.ReactNode;
}

const DotGridBackground: React.FC<DotGridBackgroundProps> = ({ children }) => {
  const [mounted, setMounted] = useState(false);
  const [gridConfig, setGridConfig] = useState({
    spacing: 128,
    size: 24,
    color: '#454441',
    opacity: 0.8
  });

  useEffect(() => {
    // Read CSS variables from the document
    const root = document.documentElement;
    const computedStyle = getComputedStyle(root);
    
    const spacing = parseInt(computedStyle.getPropertyValue('--dot-grid-spacing')) || 128;
    const size = parseInt(computedStyle.getPropertyValue('--dot-grid-size')) || 24;
    const color = computedStyle.getPropertyValue('--dot-grid-color').trim() || '#454441';
    const opacity = parseFloat(computedStyle.getPropertyValue('--dot-grid-opacity')) || 0.8;

    setGridConfig({ spacing, size, color, opacity });
    setMounted(true);
  }, []);

  const centerPoint = gridConfig.spacing / 2;

  return (
    <div className="relative w-full min-h-screen bg-brand-beige overflow-hidden">
      {/* SVG Dot Grid Pattern */}
      {mounted && (
        <svg 
          className="absolute inset-0 w-full h-full" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern 
              id="dotGrid" 
              width={gridConfig.spacing} 
              height={gridConfig.spacing} 
              patternUnits="userSpaceOnUse"
            >
              <circle 
                cx={centerPoint} 
                cy={centerPoint} 
                r={gridConfig.size}
                fill={gridConfig.color}
                opacity={gridConfig.opacity}
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dotGrid)" />
        </svg>
      )}

      {/* Content Layer */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default DotGridBackground;

