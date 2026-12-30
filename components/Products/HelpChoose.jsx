'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ON_LIGHT } from './ProductView';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Asks how far someone rides and opens WhatsApp with the question filled in.
 *
 * @param {string} whatsappNumber  country code and number, digits only
 */
export default function HelpChoose({ whatsappNumber = '919910426104' }) {
  const root = useRef(null);

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-panel]', { y: 70, scale: 0.95, autoAlpha: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 85%', once: true } });
    });
  }, { scope: root });

  const ask = (event) => {
    event.preventDefault();
    const km = new FormData(event.currentTarget).get('km');
    const message = `Hello Elesco, I ride about ${km} km a day. Which model would suit me?`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section ref={root} aria-labelledby="help-title" className="bg-black px-3 pb-12 text-black sm:px-5 lg:pb-16">
      <div data-panel className="mx-auto grid max-w-[1400px] items-end gap-x-16 gap-y-10 rounded-[28px] bg-[#8DC63F] px-6 py-10 sm:px-10 lg:grid-cols-[1.3fr_1fr] lg:px-12 lg:py-14">
        <div>
          <h2 id="help-title" className="m-0 text-[clamp(38px,5.2vw,72px)] font-extrabold leading-none tracking-[-0.045em] [font-stretch:108%]">
            Not sure which <span className="block">one fits you?</span>
          </h2>
          <form onSubmit={ask} className="mt-8 flex max-w-[460px] items-center rounded-full bg-black p-1.5 pl-6 text-white focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-[3px] focus-within:outline-black">
            <label htmlFor="help-km" className="shrink-0 text-base">I ride</label>
            <input id="help-km" name="km" type="number" inputMode="numeric" min="1" max="500" required placeholder="30" aria-describedby="help-unit" className="min-w-0 flex-1 border-0 bg-transparent px-2 text-center text-xl font-bold text-[#8DC63F] outline-none [appearance:textfield] placeholder:text-neutral-500 [&::-webkit-inner-spin-button]:appearance-none" />
            <span id="help-unit" className="mr-4 shrink-0 text-base">km a day</span>
            <button type="submit" className={`min-h-12 shrink-0 cursor-pointer rounded-full border-0 bg-[#34cf3a] px-6 text-base font-bold text-black transition-colors hover:bg-[#8DC63F] ${ON_LIGHT}`}>Ask us</button>
          </form>
        </div>
        <div className="max-w-[420px] lg:justify-self-end">
          <p className="m-0 text-xl font-bold">We will help you pick</p>
          <p className="m-0 mt-2 text-lg leading-relaxed">Tell us how far you go each day and we will reply on WhatsApp with the model and battery that suit your ride.</p>
        </div>
      </div>
    </section>
  );
}
