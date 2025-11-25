import { useState, useEffect, useCallback } from 'react';

interface UseSlideshowOptions {
  totalSlides: number;
  slideDelay?: number;
  slideDurations?: number[];
  fadeDuration?: number;
  autoStart?: boolean;
}

interface UseSlideshowReturn {
  currentSlide: number;
  isVisible: boolean;
  goToSlide: (index: number) => void;
  nextSlide: () => void;
  previousSlide: () => void;
  pauseAutoAdvance: () => void;
  resumeAutoAdvance: () => void;
}

export function useSlideshow({
  totalSlides,
  slideDelay = 5000,
  slideDurations,
  fadeDuration = 1000,
  autoStart = true
}: UseSlideshowOptions): UseSlideshowReturn {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(!autoStart);

  // Fade in on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Handle slide transitions
  const transitionToSlide = useCallback((nextIndex: number) => {
    // Fade out
    setIsVisible(false);
    
    // Wait for fade out, then change slide and fade in
    setTimeout(() => {
      setCurrentSlide(nextIndex);
      setTimeout(() => {
        setIsVisible(true);
      }, 100);
    }, fadeDuration);
  }, [fadeDuration]);

  // Auto-advance to next slide
  useEffect(() => {
    if (isPaused || currentSlide >= totalSlides - 1) {
      return;
    }

    const activeDelay = slideDurations?.[currentSlide] ?? slideDelay;

    const timer = setTimeout(() => {
      transitionToSlide(currentSlide + 1);
    }, activeDelay);

    return () => clearTimeout(timer);
  }, [currentSlide, isPaused, slideDelay, slideDurations, totalSlides, transitionToSlide]);

  const goToSlide = useCallback((index: number) => {
    if (index >= 0 && index < totalSlides && index !== currentSlide) {
      transitionToSlide(index);
    }
  }, [currentSlide, totalSlides, transitionToSlide]);

  const nextSlide = useCallback(() => {
    if (currentSlide < totalSlides - 1) {
      transitionToSlide(currentSlide + 1);
    }
  }, [currentSlide, totalSlides, transitionToSlide]);

  const previousSlide = useCallback(() => {
    if (currentSlide > 0) {
      transitionToSlide(currentSlide - 1);
    }
  }, [currentSlide, transitionToSlide]);

  const pauseAutoAdvance = useCallback(() => {
    setIsPaused(true);
  }, []);

  const resumeAutoAdvance = useCallback(() => {
    setIsPaused(false);
  }, []);

  return {
    currentSlide,
    isVisible,
    goToSlide,
    nextSlide,
    previousSlide,
    pauseAutoAdvance,
    resumeAutoAdvance
  };
}

