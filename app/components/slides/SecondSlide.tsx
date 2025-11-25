import React from 'react';
import Image from 'next/image';
import { SLIDE_TEXT_STYLES } from './slideStyles';

export default function SecondSlide() {
  return (
    <div className="text-center max-w-3xl px-8">
      {/* Upper text */}
      <p className={`${SLIDE_TEXT_STYLES.subtitle} mb-8 md:mb-16`}>
        Quise apropiarme de esa idea que me quedó resonando y convertirla en mi casa: un lugar para las ideas, los encuentros y el disfrute.
      </p>
      <br />
      {/* Bottom section with image overlay */}
      <div className="relative flex items-center justify-center">
        {/* Centered text */}
        <div className="text-center space-y-1 z-10 mt-10 md:mt-14">
          <p className="text-lg md:text-xl text-brand-green/70">Como el almíbar,</p>
          <p className="text-lg md:text-xl text-brand-green font-semibold">lo que conserva,</p>
          <p className="text-lg md:text-xl text-brand-green font-semibold">lo que da brillo,</p>
          <p className="text-lg md:text-xl text-brand-green font-semibold">lo que hace durar</p>
          <p className="text-lg md:text-xl text-brand-green font-semibold">lo efímero.</p>
        </div>

        {/* Jar image overlaying on top of text */}
        <div className="absolute flex items-center justify-center pointer-events-none">
          <div className="relative w-[150px] h-[210px] md:w-[200px] md:h-[280px]">
            <Image
              src="/images/object_1.png"
              alt="Jar"
              fill
              className="object-contain drop-shadow-sm"
              sizes="(max-width: 768px) 150px, 200px"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

