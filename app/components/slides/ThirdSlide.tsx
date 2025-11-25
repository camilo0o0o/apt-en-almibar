import React from 'react';
import Image from 'next/image';
import { SLIDE_TEXT_STYLES } from './slideStyles';

export default function ThirdSlide() {
  return (
    <div className="text-center max-w-3xl px-8 flex flex-col items-center gap-6">
      {/* object_2.png at the top */}
      <div className="relative w-[43px] h-[45px] md:w-[57px] md:h-[60px]">
        <Image
          src="/images/object_2.png"
          alt="Object 2"
          fill
          className="object-contain drop-shadow-sm/50"
          sizes="(max-width: 768px) 43px, 57px"
        />
      </div>

      {/* Main text content in the middle */}
      <div className="text-center space-y-3">
        <p className={SLIDE_TEXT_STYLES.subtitle}>
          Ahora esa casa se abre.
        </p>
        <p className={SLIDE_TEXT_STYLES.subtitle}>
          El <span className="font-bold">30 de noviembre</span> quiero celebrarla con quienes han sido parte de mi camino.
        </p>
        <p className={SLIDE_TEXT_STYLES.subtitle}>
          Este sitio es la invitación,
        </p>
        <p className="text-xl md:text-2xl text-brand-green font-bold leading-relaxed">
          una forma de entrar antes de entrar.
        </p>
      </div>

      {/* Book cover at the bottom */}
      <div className="relative w-[49px] h-[80px] md:w-[65px] md:h-[106px]">
        <Image
          src="/images/object_3.png"
          alt="Philosophy of the Home book cover"
          fill
          className="object-contain drop-shadow-sm/50"
          sizes="(max-width: 768px) 49px, 65px"
        />
      </div>
    </div>
  );
}

