'use client';

import Image from 'next/image';

interface HeaderProps {
  isVisible: boolean;
}

export default function Header({ isVisible }: HeaderProps) {
  return (
    <div 
      className={`absolute top-4 sm:top-6 md:top-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 sm:gap-1.5 transition-opacity duration-1000 ease-in-out ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-20 lg:h-20">
        <Image
          src="/images/plaque_logo.png"
          alt="Logo"
          fill
          className="object-contain drop-shadow-sm/50"
          sizes="(max-width: 640px) 40px, (max-width: 768px) 48px, (max-width: 1024px) 56px, 80px"
        />
      </div>
      <div className="text-left">
        <h1 className="text-sm sm:text-base md:text-xl lg:text-2xl font-regular text-brand-green tracking-wide leading-none">
          apartamento
        </h1>
        <p className="text-[8px] sm:text-[9px] md:text-[10px] lg:text-xs text-brand-green leading-none">en</p>
        <h2 className="text-sm sm:text-base md:text-xl lg:text-2xl font-regular text-brand-green tracking-wide leading-none">
          almíbar
        </h2>
      </div>
    </div>
  );
}


