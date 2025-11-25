'use client';

import { useEffect, useState } from 'react';

export type ScreenMode = 'full' | 'medium' | 'portrait';

export function useScreenMode(): ScreenMode | null {
  const [screenMode, setScreenMode] = useState<ScreenMode | null>(null);

  useEffect(() => {
    const checkScreenMode = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      // Portrait mode: height > width (mobile/vertical orientation)
      if (height > width) {
        setScreenMode('portrait');
      }
      // Full mode: width >= 1280px
      else if (width >= 1280) {
        setScreenMode('full');
      }
      // Medium mode: width < 1280px and landscape
      else {
        setScreenMode('medium');
      }
    };

    // Initial check
    checkScreenMode();

    // Listen for resize events
    window.addEventListener('resize', checkScreenMode);

    return () => {
      window.removeEventListener('resize', checkScreenMode);
    };
  }, []);

  return screenMode;
}

interface ScreenSizeGuardProps {
  children: React.ReactNode;
}

export default function ScreenSizeGuard({ 
  children
}: ScreenSizeGuardProps) {
  return <>{children}</>;
}

