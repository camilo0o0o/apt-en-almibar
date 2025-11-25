import React from 'react';
import Image from 'next/image';
import { SLIDE_TEXT_STYLES } from './slideStyles';

export default function ThirdSlide() {
  return (
    <div className="text-center max-w-3xl px-4 sm:px-6 md:px-8 flex flex-col items-center gap-3 sm:gap-4 md:gap-6">
      {/* object_2.png at the top */}
      <div className="relative w-[30px] h-[32px] sm:w-[36px] sm:h-[38px] md:w-[43px] md:h-[45px] lg:w-[57px] lg:h-[60px]">
        <Image
          src="/images/object_2.png"
          alt="Object 2"
          fill
          className="object-contain drop-shadow-sm/50"
          sizes="(max-width: 640px) 30px, (max-width: 768px) 36px, (max-width: 1024px) 43px, 57px"
        />
      </div>

      {/* Main text content in the middle */}
      <div className="text-center space-y-2 sm:space-y-3">
        <p className={SLIDE_TEXT_STYLES.subtitle}>
          Ahora esa casa se abre.
        </p>
        <p className={SLIDE_TEXT_STYLES.subtitle}>
          El <span className="font-bold">30 de noviembre</span> quiero celebrarla con quienes han sido parte de mi camino.
        </p>
        <p className={SLIDE_TEXT_STYLES.subtitle}>
          Este sitio es la invitación,
        </p>
        <p className="text-sm sm:text-base md:text-xl lg:text-2xl text-brand-green font-bold leading-relaxed">
          una forma de entrar antes de entrar.
        </p>
      </div>

      {/* Book cover at the bottom */}
      <div className="relative w-[35px] h-[57px] sm:w-[42px] sm:h-[68px] md:w-[49px] md:h-[80px] lg:w-[65px] lg:h-[106px]">
        <Image
          src="/images/object_3.png"
          alt="Philosophy of the Home book cover"
          fill
          className="object-contain drop-shadow-sm/50"
          sizes="(max-width: 640px) 35px, (max-width: 768px) 42px, (max-width: 1024px) 49px, 65px"
        />
      </div>
    </div>
  );
}

