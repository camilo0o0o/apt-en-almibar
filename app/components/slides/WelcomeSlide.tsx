import React from 'react';
import Image from 'next/image';
import { SLIDE_TEXT_STYLES } from './slideStyles';

export default function WelcomeSlide() {
  return (
    <>
      {/* Plaque Logo */}
      <div className="relative w-[200px] h-[200px] md:w-[280px] md:h-[280px]">
        <Image
          src="/images/plaque_logo.png"
          alt="Apartamento en Almíbar logo"
          fill
          className="object-contain drop-shadow-sm/50"
          sizes="(max-width: 768px) 200px, 280px"
        />
      </div>

      {/* Text Logo */}
      <div className="text-center">
        <h1 className="text-3xl md:text-5xl font-regular text-brand-green tracking-wide">
          apartamento
        </h1>
        <p className="text-sm md:text-md font-regular text-brand-green -mt-2">en</p>
        <h2 className="text-3xl md:text-5xl font-regular text-brand-green tracking-wide -mt-2">
          almíbar
        </h2>
      </div>

      {/* Subtitle */}
      <div className="text-center">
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

