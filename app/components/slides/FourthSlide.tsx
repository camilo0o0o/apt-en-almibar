import React from 'react';
import { SLIDE_TEXT_STYLES } from './slideStyles';

export default function FourthSlide() {
  return (
    <div className="h-full flex flex-col items-center justify-center">
      {/* Centered text content */}
      <div className="text-center space-y-4 z-10">
        <p className={SLIDE_TEXT_STYLES.bodyLight}>
          Aquí puedes explorar los objetos que habitan el apartamento y los que aún están por llegar.
        </p>
        <p className={SLIDE_TEXT_STYLES.bodyLight}>
          Muévelos, combínalos, juega con ellos. Algunos ya viven aquí; otros pueden venir contigo ese día.
        </p>
        <p className={SLIDE_TEXT_STYLES.bodyLight}>
          Así quiero que se sienta este lugar: como el almíbar,
        </p>
        <p className="text-xl md:text-2xl text-brand-green font-semibold leading-relaxed">
          algo que conserva, <br />
          que da brillo, <br />
          que hace durar <br />
          lo efímero.
        </p>
      </div>
    </div>
  );
}
