import React from 'react';
import Image from 'next/image';

interface ContentCardProps {
  children: React.ReactNode;
  isVisible: boolean;
  showButton?: boolean;
  onButtonClick?: () => void;
  buttonLabel?: string;
  hideChildren?: boolean;
  useApartmentBackground?: boolean;
  rotateBackground?: boolean;
}

export default function ContentCard({ 
  children, 
  isVisible, 
  showButton = false, 
  onButtonClick,
  buttonLabel = "Entrar al apartamento",
  hideChildren = false,
  useApartmentBackground = false,
  rotateBackground = false
}: ContentCardProps) {
  return (
    <main className={`relative w-[60vw] min-w-[320px] sm:min-w-[480px] md:min-w-[768px] max-w-[1200px] flex items-center justify-center ${
      rotateBackground ? 'aspect-3/4' : 'aspect-4/3'
    }`}>
      {/* Background Image */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className={`w-full h-full ${rotateBackground ? 'transform rotate-90 origin-center' : ''}`}>
          <Image
            src={useApartmentBackground ? "/images/apt_with_bg.png" : "/images/bg_image.png"}
            alt={useApartmentBackground ? "Apartment background" : "Background texture"}
            fill
            className="object-contain opacity-70 drop-shadow-sm/50"
            priority
            sizes="60vw"
          />
        </div>
      </div>

      {/* Content with fade transition */}
      {hideChildren ? (
        <div className="relative z-10 w-full h-full p-4 md:p-6">
          {children}
        </div>
      ) : (
        <div 
          className={`relative z-10 flex flex-col items-center justify-center gap-6 px-6 md:px-12 py-8 md:py-16 transition-opacity duration-1000 ease-in-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {children}
        </div>
      )}

      {/* Button at bottom center border of ContentCard */}
      {showButton && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-20">
          <button 
            onClick={onButtonClick}
            className="px-2 py-2 bg-brand-green text-brand-beige rounded-lg opacity-70 hover:opacity-100 transition-opacity font-medium cursor-pointer"
          >
            {buttonLabel}
          </button>
        </div>
      )}
    </main>
  );
}

