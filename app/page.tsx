'use client';

import { useEffect, useState } from 'react';
import DotGridBackground from "./components/DotGridBackground";
import ContentCard from "./components/ContentCard";
import ScreenSizeGuard from "./components/ScreenSizeGuard";
import Header from "./components/Header";
import WelcomeSlide from "./components/slides/WelcomeSlide";
import SecondSlide from "./components/slides/SecondSlide";
import ThirdSlide from "./components/slides/ThirdSlide";
import FourthSlide from "./components/slides/FourthSlide";
import ApartmentCanvas from "./components/ApartmentCanvas";
import { useSlideshow } from "./hooks/useSlideshow";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function Home() {
  const slideDurations = [5000, 8000, 8000, 7000];
  const { currentSlide, isVisible, pauseAutoAdvance } = useSlideshow({
    totalSlides: 4,
    slideDurations,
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
        <div className="relative h-screen overflow-hidden flex flex-col">
          {/* Persistent header from slide 2 onwards */}
          <Header 
            isVisible={headerVisible || (currentSlide >= 1 && isVisible)}
          />

          {/* ContentCard centered with space reserved for header and footer */}
          <div className="flex-1 flex items-center justify-center px-4 py-2 min-h-0">
            {hasEnteredApartment ? (
              <div 
                className={`w-full h-full flex items-center justify-center transition-opacity duration-1000 ease-in-out ${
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

          {/* Footer buttons - only visible when in apartment view, always at bottom */}
          {hasEnteredApartment && apartmentVisible && (
            <div className="shrink-0 w-full pb-4 px-4 flex flex-col items-center gap-1 z-20">
              <div className="w-full max-w-xl flex flex-col items-center gap-1">
                <p className="text-xs text-brand-green text-center">
                  cuando esté lista tu composición no olvides
                </p>
                <div className="flex gap-2 items-center">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <a
                        href="https://mywishlist.online/w/hwfdbh/daniels-wishlist"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-1.5 rounded border border-brand-green text-brand-green bg-gray-100 opacity-80 hover:opacity-100 transition-opacity font-medium text-sm shrink-0"
                      >
                        Wishlist
                      </a>
                    </TooltipTrigger>
                    <TooltipContent>
                      Los que pueden venir contigo ese dia
                    </TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <a
                        href="https://www.icloud.com/invites/088gVyWmZvrOjsFacNvt1qziQ"
                        target="_blank"
                        rel="noopener noreferrer"
                  className="px-4 py-1.5 bg-gray-700 text-white rounded opacity-70 hover:opacity-100 transition-opacity font-medium text-sm shrink-0"
                >
                  RSVP
                      </a>
                    </TooltipTrigger>
                    <TooltipContent>
                      Confirma tu asistencia
                    </TooltipContent>
                  </Tooltip>
                </div>
              </div>
            </div>
          )}
        </div>
      </DotGridBackground>
    </ScreenSizeGuard>
  );
}
