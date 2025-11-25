import React from 'react';
import Image from 'next/image';

export default function FourthSlide() {
  return (
    <div className="h-full flex flex-col items-center justify-center px-4 sm:px-6 md:px-12 lg:px-20">
      {/* Centered text content with smaller font */}
      <div className="text-center space-y-2 sm:space-y-3 z-10 mb-4 sm:mb-6">
        <p className="text-xs sm:text-sm md:text-base lg:text-lg font-light text-brand-green leading-relaxed">
          Aquí puedes explorar los objetos que habitan el apartamento y los que aún están por llegar.
        </p>
        <p className="text-xs sm:text-sm md:text-base lg:text-lg font-light text-brand-green leading-relaxed">
          Muévelos, combínalos, juega con ellos. Algunos ya viven aquí; otros pueden venir contigo ese día.
        </p>
        <p className="text-xs sm:text-sm md:text-base lg:text-lg font-light text-brand-green leading-relaxed">
          Así quiero que se sienta este lugar: como el almíbar,
        </p>
        <p className="text-sm sm:text-base md:text-lg text-brand-green font-semibold leading-relaxed">
          algo que conserva, <br />
          que da brillo, <br />
          que hace durar <br />
          lo efímero.
        </p>
      </div>

      {/* Images below text */}
      <div className="flex items-center justify-between gap-2 sm:gap-4 md:gap-8 w-full">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-48 lg:h-48 shrink-0">
          <Image
            src="/images/objects_group_left.png"
            alt="Objects group left"
            fill
            className="object-contain"
            sizes="(max-width: 640px) 80px, (max-width: 768px) 96px, (max-width: 1024px) 128px, 192px"
          />
        </div>
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-48 lg:h-48 shrink-0">
          <Image
            src="/images/objects_group_right.png"
            alt="Objects group right"
            fill
            className="object-contain"
            sizes="(max-width: 640px) 80px, (max-width: 768px) 96px, (max-width: 1024px) 128px, 192px"
          />
        </div>
      </div>
    </div>
  );
}
