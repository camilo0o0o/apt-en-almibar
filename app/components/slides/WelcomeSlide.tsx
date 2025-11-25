import React from 'react';
import Image from 'next/image';
import { SLIDE_TEXT_STYLES } from './slideStyles';

export default function WelcomeSlide() {
  return (
    <>
      {/* Plaque Logo */}
      <div className="relative w-[120px] h-[120px] sm:w-[160px] sm:h-[160px] md:w-[200px] md:h-[200px] lg:w-[280px] lg:h-[280px]">
        <Image
          src="/images/plaque_logo.png"
          alt="Apartamento en Almíbar logo"
          fill
          className="object-contain drop-shadow-sm/50"
          sizes="(max-width: 640px) 120px, (max-width: 768px) 160px, (max-width: 1024px) 200px, 280px"
        />
      </div>

      {/* Text Logo */}
      <div className="text-center">
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-regular text-brand-green tracking-wide">
          apartamento
        </h1>
        <p className="text-xs sm:text-sm md:text-md font-regular text-brand-green -mt-2">en</p>
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-regular text-brand-green tracking-wide -mt-2">
          almíbar
        </h2>
      </div>

      {/* Subtitle */}
      <div className="text-center sm: max-w-[80%] mx-auto">
        <p className={SLIDE_TEXT_STYLES.subtitle}>
          El concepto nació en una conversación entre amigos.
        </p>
        <p className={SLIDE_TEXT_STYLES.subtitle}>
          Camilín & Migue
        </p>
      </div>
    </>
  );
}

