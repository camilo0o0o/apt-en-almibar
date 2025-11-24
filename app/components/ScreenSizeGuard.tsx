'use client';

import { useEffect, useState } from 'react';

interface ScreenSizeGuardProps {
  children: React.ReactNode;
  minWidth?: number;
  minHeight?: number;
}

export default function ScreenSizeGuard({ 
  children, 
  minWidth = 1280, 
  minHeight = 832 
}: ScreenSizeGuardProps) {
  const [isValidSize, setIsValidSize] = useState<boolean | null>(null);

  useEffect(() => {
    const checkSize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      setIsValidSize(width >= minWidth && height >= minHeight);
    };

    // Initial check
    checkSize();

    // Listen for resize events
    window.addEventListener('resize', checkSize);

    return () => {
      window.removeEventListener('resize', checkSize);
    };
  }, [minWidth, minHeight]);

  // Don't render anything until we've checked the size (prevents flash)
  if (isValidSize === null) {
    return null;
  }

  if (!isValidSize) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-beige p-8">
        <div className="text-center max-w-2xl">
          <p className="text-xl md:text-2xl text-brand-green leading-relaxed">
            Este sitio requiere una pantalla más grande para una experiencia completa. Por favor, accede desde un dispositivo con pantalla de al menos 1280x832 píxeles.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

