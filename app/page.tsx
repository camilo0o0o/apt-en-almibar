'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import DotGridBackground from "./components/DotGridBackground";
import ContentCard from "./components/ContentCard";
import ScreenSizeGuard from "./components/ScreenSizeGuard";
import WelcomeSlide from "./components/slides/WelcomeSlide";
import SecondSlide from "./components/slides/SecondSlide";
import ThirdSlide from "./components/slides/ThirdSlide";
import FourthSlide from "./components/slides/FourthSlide";
import ApartmentCanvas from "./components/ApartmentCanvas";
import { useSlideshow } from "./hooks/useSlideshow";

export default function Home() {
  const { currentSlide, isVisible, pauseAutoAdvance } = useSlideshow({
    totalSlides: 4,
    slideDelay: 5000, // 5 seconds per slide
    fadeDuration: 1000 // 1 second fade transition
  });

  // Track if header should be permanently visible (once slide 2 is reached)
  const [headerVisible, setHeaderVisible] = useState(false);
  
  // Track if user has entered the apartment interactive view
  const [hasEnteredApartment, setHasEnteredApartment] = useState(false);
  const [apartmentVisible, setApartmentVisible] = useState(false);

  // Set header to permanently visible when reaching slide 2
  useEffect(() => {
    if (currentSlide >= 1 && isVisible) {
      setHeaderVisible(true);
    }
  }, [currentSlide, isVisible]);

  // Array of slide components for easy management
  const slides = [
    <WelcomeSlide key="welcome" />,
    <SecondSlide key="second" />,
    <ThirdSlide key="third" />,
    <FourthSlide key="fourth" />
  ];

  // Pause auto-advance when reaching the final slide
  useEffect(() => {
    if (currentSlide === 3) {
      pauseAutoAdvance();
    }
  }, [currentSlide, pauseAutoAdvance]);

  const handleEnterApartment = () => {
    // Fade out current content first
    pauseAutoAdvance();
    
    // After fade out, switch to apartment view
    setTimeout(() => {
      setHasEnteredApartment(true);
      // Small delay to ensure state update, then fade in
      setTimeout(() => {
        setApartmentVisible(true);
      }, 50);
    }, 1000); // Match fadeDuration
  };

  return (
    <ScreenSizeGuard>
      <DotGridBackground>
        <div className="relative min-h-screen">
          {/* Persistent header from slide 2 onwards - positioned absolutely at top */}
          <div 
            className={`absolute top-4 md:top-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 md:gap-4 transition-opacity duration-1000 ease-in-out ${
              headerVisible 
                ? 'opacity-100' // Permanently visible after first appearance
                : (currentSlide >= 1 && isVisible 
                    ? 'opacity-100' // Fade in with content on slide 2
                    : 'opacity-0')  // Hidden before slide 2
            }`}
          >
            <div className="relative w-20 h-20 md:w-30 md:h-30">
              <Image
                src="/images/plaque_logo.png"
                alt="Logo"
                fill
                className="object-contain drop-shadow-sm/50"
                sizes="(max-width: 768px) 80px, 120px"
              />
            </div>
            <div className="text-left">
              <h1 className="text-2xl md:text-4xl font-regular text-brand-green tracking-wide leading-tight">
                apartamento
              </h1>
              <p className="text-xs md:text-sm text-brand-green -mt-2">en</p>
              <h2 className="text-2xl md:text-4xl font-regular text-brand-green tracking-wide leading-tight -mt-3.5">
                almíbar
              </h2>
            </div>
          </div>

          {/* ContentCard always centered in the middle of the screen */}
          <div className="flex min-h-screen items-center justify-center p-8">
            {hasEnteredApartment ? (
              <div 
                className={`w-full transition-opacity duration-1000 ease-in-out ${
                  apartmentVisible ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <ApartmentCanvas />
              </div>
            ) : (
              <ContentCard 
                isVisible={isVisible} 
                showButton={currentSlide === 3 && !hasEnteredApartment}
                onButtonClick={handleEnterApartment}
                hideChildren={false}
              >
                {slides[currentSlide]}
              </ContentCard>
            )}
          </div>
        </div>
      </DotGridBackground>
    </ScreenSizeGuard>
  );
}
