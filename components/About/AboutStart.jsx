'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Bike, Store, Truck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const WAYS = [
  { title: 'For everyday riders', text: 'Scooters that charge at home and cost about 10 to 15 paise for each kilometre.', href: '/products', Icon: Bike },
  { title: 'For your business', text: 'E‑rickshaws for passengers and loaders for goods. See which one suits your route.', href: '/products', Icon: Truck },
  { title: 'For dealers', text: 'Bring Elesco to your city. Tell us where you are and we will talk it through.', href: '/contact', Icon: Store },
];

const FOCUS = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px]';

/** A wide banner with the scooter line-up, and three cards that overlap its lower edge. */
export default function AboutStart() {
  const root = useRef(null);

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-rise]', { y: 36, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 72%', once: true } });
      // The line-up rolls forward as the page scrolls.
      gsap.fromTo('[data-lineup]', { xPercent: 9, scale: 0.94 }, { xPercent: -3, scale: 1.03, ease: 'none', scrollTrigger: { trigger: '[data-lineup]', start: 'top bottom', end: 'bottom 25%', scrub: 0.6 } });
      gsap.from('[data-card]', { y: 80, autoAlpha: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '[data-cards]', start: 'top 94%', once: true } });
    });
  }, { scope: root });

  return (
    <section ref={root} aria-labelledby="start-title" className="overflow-x-clip bg-[#050805] text-white">
      <div className="bg-[radial-gradient(ellipse_50%_42%_at_50%_68%,rgba(25,255,102,0.3),rgba(98,232,36,0.09)_55%,transparent),linear-gradient(180deg,#050805_0%,#09150D_55%,#050805_100%)] px-5 pb-28 pt-16 text-center sm:px-8 lg:pb-36 md:pt-15">
        <h2 id="start-title" data-rise className="mx-auto my-0 max-w-[16ch] text-balance text-[clamp(38px,5.6vw,56px)] font-extrabold leading-none tracking-[-0.045em] [font-stretch:108%]">
          Come and <span className="bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] bg-clip-text text-transparent">ride electric</span> with us
        </h2>
        <p data-rise className="mx-auto mb-0 mt-5 max-w-[50ch] text-lg leading-relaxed text-neutral-300">
          Tell us how you travel and we will help you find the right Elesco, or show you one near your home.
        </p>
        <div data-rise className="mt-7">
          <Link href="/contact" className={`inline-flex min-h-13 items-center rounded-full bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] px-8 text-base font-bold text-black no-underline transition-[filter] hover:brightness-110 focus-visible:outline-white ${FOCUS}`}>
            Talk to us
          </Link>
        </div>
        <Image
          unoptimized
          data-lineup
          src="/faq.png"
          alt="Five Elesco electric scooters side by side, with the white and orange G Classic in front"
          width={1862}
          height={845}
          sizes="(max-width: 1100px) 96vw, 1060px"
          className="mx-auto mt-8 block h-auto w-full max-w-[880px]"
        />
      </div>

      <div data-cards className="relative mx-auto -mt-20 grid max-w-[1280px] gap-4 px-5 pb-16 sm:px-8 md:grid-cols-3 lg:-mt-24 lg:gap-5 lg:px-12 lg:pb-24">
        {WAYS.map(({ title, text, href, Icon }) => (
          <div key={title} data-card>
            <Link href={href} className={`group flex h-full flex-col rounded-[28px] border border-solid border-[#19FF66]/15 bg-[linear-gradient(145deg,#14241A_0%,#0D1710_100%)] p-6 text-white no-underline shadow-[0_24px_50px_-20px_rgba(0,0,0,0.65)] transition-[border-color,box-shadow] duration-300 hover:border-[#19FF66]/50 hover:shadow-[0_16px_50px_-24px_rgba(25,255,102,0.5)] focus-visible:outline-white lg:p-8 ${FOCUS}`}>
              <span className="flex items-center justify-between">
                <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-2xl bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] text-black"><Icon size={27} /></span>
                <ArrowUpRight size={24} aria-hidden="true" className="text-[#19FF66] transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none" />
              </span>
              <strong className="mt-6 text-2xl font-bold leading-tight tracking-[-0.02em] [font-stretch:106%]">{title}</strong>
              <span className="mt-2 text-base leading-relaxed text-neutral-300">{text}</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
