'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { preload } from 'react-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';
import ScooterParts from './ScooterParts';

gsap.registerPlugin(useGSAP);

// Hidden until GSAP brings it in. Visible without scripts or with reduced motion.
const ENTERS = 'motion-safe:[@media(scripting:enabled)]:invisible';

/** Top of the about page: a short message beside a scooter that comes apart. */
export default function AboutHero() {
  const root = useRef(null);
  preload('/story/g-classic-parts.webp', { as: 'image' });

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .set('[data-enter]', { visibility: 'visible' })
        .from('[data-word]', { yPercent: 115, duration: 0.9, stagger: 0.1 })
        .from('[data-rise]', { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.1 }, 0.35);
    });
  }, { scope: root });

  return (
    <section ref={root} id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#050805_0%,#09150D_50%,#050805_100%)] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_60%_at_72%_55%,rgba(25,255,102,0.24)_0%,rgba(98,232,36,0.09)_50%,transparent_100%),radial-gradient(ellipse_at_bottom_left,rgba(25,255,102,0.08)_0%,transparent_45%)]" />
      <div className="mx-auto grid max-w-[1400px] items-center gap-x-10 gap-y-8 px-5 pb-10 pt-12 sm:px-8 lg:min-h-[calc(100svh-var(--navbar-height))] lg:grid-cols-[1fr_1.25fr] lg:px-12 lg:py-10">
      <div data-enter className={`relative z-10 ${ENTERS}`}>
  {/* Eyebrow */}
  <div data-rise className="mb-6 flex items-center gap-3">
    <span className="h-[2px] w-10 bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)]" />

    <p className="m-0 text-xs font-bold uppercase tracking-[0.24em] bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] bg-clip-text text-transparent md:text-sm">
      About Elesco
    </p>
  </div>

  {/* Hero Heading */}
  <h1
    id="hero-title"
    className="m-0 text-[clamp(44px,5.3vw,82px)] font-extrabold leading-[1.02] tracking-[-0.055em] [font-stretch:106%]"
  >
    {[
      {
        text: "We know",
        style: "text-white",
      },
      {
        text: "every part",
        style: "w-fit pr-[0.06em] bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] bg-clip-text text-transparent",
      },
      {
        text: "of your ride.",
        style:
          "text-transparent [-webkit-text-stroke:1.5px_#ffffff]",
      },
    ].map((line) => (
      <span
        key={line.text}
        className="-mb-[0.32em] block overflow-hidden pb-[0.18em]"
      >
        <span data-word className={`block ${line.style}`}>
          {line.text}
        </span>
      </span>
    ))}
  </h1>

  {/* Description */}
  <div
    data-rise
    className="relative mt-8 max-w-[460px] border-l-2 border-[#19FF66]/60 pl-5"
  >
    <p className="m-0 text-[16px] font-normal  text-neutral-300 md:text-[18px]">
      We design and build our own electric scooters in Delhi.
      Watch the{" "}
      <strong className="font-semibold text-white">
        G Classic
      </strong>{" "}
      come apart and discover what goes into every ride.
    </p>
  </div>

  {/* CTA */}
  <div data-rise className="mt-9 flex flex-wrap items-center gap-5">
    <Link
      href="/products"
      className="group inline-flex min-h-[58px] items-center gap-5 rounded-full bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] py-1.5 pl-7 pr-1.5 text-base font-bold text-black no-underline transition-all duration-300 hover:brightness-110 hover:shadow-[0_8px_30px_rgba(25,255,102,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#19FF66]"
    >
      Find your scooter

      <span
        aria-hidden="true"
        className="flex size-11 items-center justify-center rounded-full bg-black text-[#19FF66] transition-transform duration-300 group-hover:-rotate-45"
      >
        <ArrowRight size={21} strokeWidth={2.2} />
      </span>
    </Link>
  </div>

  {/* Brand Highlights */}
  <div
    data-rise
    className="mt-10 flex max-w-[440px] items-center gap-7 border-t border-white/15 pt-6 md:gap-10"
  >
    <div>
      <p className="m-0 text-[24px] font-extrabold leading-none tracking-tight text-white md:text-[30px]">
        2007
      </p>

      <p className="mb-0 mt-2 text-sm text-neutral-400">
        Established
      </p>
    </div>

    <div className="h-12 w-px bg-white/15" />

    <div>
      <p className="m-0 text-[24px] font-extrabold leading-none tracking-tight text-white md:text-[30px]">
        2.5 Lakh
        <span className="text-[#19FF66]">+</span>
      </p>

      <p className="mb-0 mt-2 text-sm text-neutral-400">
        Vehicles manufactured
      </p>
    </div>
  </div>
</div>
        <ScooterParts />
      </div>
    </section>
  );
}
