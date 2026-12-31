'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STATS = [
  { value: 2007, label: 'The year we started', isYear: true },
  { value: 250000, label: 'Electric vehicles made' },
  { value: 150, label: 'Showrooms and outlets' },
  { value: 100, label: 'Distributors across India' },
];

const show = (value) => Math.round(value).toLocaleString('en-IN') + '+';
const scooter = '/scooter-running.webp';

function VehicleCard({ side, src, label, alt }) {
  const center = side === 'middle';
  return (
    <figure
      data-middle={center ? '' : undefined}
      data-side={center ? undefined : side}
      className={`group relative isolate m-0 overflow-hidden rounded-[20px] border motion-safe:transition-colors motion-safe:duration-500 lg:rounded-[28px] ${
        center
          ? 'z-10 aspect-[8/7] border-[#19FF66]/45 bg-[#09150D] shadow-[0_22px_60px_-28px_rgba(25,255,102,0.45)] max-md:order-first max-md:col-span-2 md:aspect-[4/5] lg:aspect-[14/13] lg:-translate-y-4'
          : 'aspect-[4/5] border-[#19FF66]/15 bg-[#0D1710] hover:border-[#19FF66]/50 sm:aspect-[7/5] md:aspect-[4/5] lg:aspect-[7/6]'
      }`}
    >
      <div aria-hidden="true" className="absolute inset-0" style={{
        background: center
          ? 'radial-gradient(ellipse at 50% 58%, #1f7a38 0%, #10351c 42%, transparent 78%)'
          : 'radial-gradient(ellipse at 50% 55%, #23382a, #14241A 48%, transparent 80%)',
      }} />
      <span aria-hidden="true" className="absolute inset-x-[10%] bottom-[19%] h-[8%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.8),transparent)]" />
      <div className="absolute inset-x-[6%] bottom-[22%] top-[5%]">
        <Image
          unoptimized
          src={src}
          alt={alt}
          fill
          sizes={center ? '(max-width: 767px) 92vw, 440px' : '(max-width: 767px) 46vw, 380px'}
          loading="eager"
          fetchPriority={center ? 'high' : 'auto'}
          className="object-contain object-bottom motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
        />
      </div>
      <figcaption className={`absolute bottom-2 right-2 flex min-h-8 max-w-[95%] items-center rounded-full px-3 text-[13px] font-bold sm:bottom-4 sm:right-4 sm:min-h-10 sm:px-4 sm:text-base ${
        center ? 'bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] text-black' : 'border border-[#19FF66]/25 bg-[#050805] text-neutral-100'
      }`}>
        {label}
      </figcaption>
    </figure>
  );
}

export default function AboutIntro({
  rickshawSrc = scooter,
  scooterSrc = scooter,
  loaderSrc = scooter,
}) {
  const root = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const select = gsap.utils.selector(root.current);
      gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } })
        .from(select('[data-middle]'), { y: 60, scale: 0.92, autoAlpha: 0 })
        .from(select('[data-side="left"]'), { xPercent: 60, rotation: 5, autoAlpha: 0 }, 0.3)
        .from(select('[data-side="right"]'), { xPercent: -60, rotation: -5, autoAlpha: 0 }, 0.3);

      const counters = select('[data-count]');
      counters.forEach((element) => {
        const count = { value: 0 };
        gsap.to(count, {
          value: Number(element.dataset.count),
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: () => { element.textContent = show(count.value); },
          scrollTrigger: {
            trigger: element, start: 'top 92%', once: true,
            onEnter: () => { element.textContent = show(0); },
          },
        });
      });
      return () => counters.forEach((el) => { el.textContent = show(Number(el.dataset.count)); });
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <section ref={root} aria-labelledby="about-title"
      className="overflow-x-clip bg-[radial-gradient(ellipse_65%_38%_at_50%_0%,rgba(25,255,102,0.12),transparent),linear-gradient(135deg,#050805_0%,#09150D_50%,#050805_100%)] text-white">
      <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-12 sm:px-8 lg:px-12 lg:pb-24 lg:pt-20">
        <div className="text-center">
          <h2 id="about-title" className="mx-auto my-0 max-w-[13em] text-balance text-[clamp(38px,5vw,68px)] font-extrabold leading-[1.02] tracking-[-0.045em] [font-stretch:108%]">
            Made in <span className="bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] bg-clip-text text-transparent">Delhi</span> for the roads you ride
          </h2>
          <p className="mx-auto mb-0 mt-5 max-w-[50ch] text-balance text-lg leading-relaxed text-neutral-300">
            Elesco began in 2007 as a small company with one job: making electric vehicles people can rely on every day.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-[1fr_1.12fr_1fr] md:items-center lg:mt-14 lg:gap-7">
          <VehicleCard side="left" src={rickshawSrc} alt={rickshawSrc === scooter ? '' : 'Elesco e-rickshaw'} label="E-rickshaws" />
          <VehicleCard side="middle" src={scooterSrc} alt="Elesco electric scooter" label="Scooters" />
          <VehicleCard side="right" src={loaderSrc} alt={loaderSrc === scooter ? '' : 'Elesco electric loader'} label="Loaders" />
        </div>

        <p className="mx-auto mb-0 mt-12 max-w-[34em] text-balance text-center text-[clamp(22px,2.5vw,32px)] leading-[1.35] tracking-[-0.02em] text-neutral-400 lg:mt-14">
          We design, make and deliver <strong className="font-bold text-white">our own electric vehicles</strong>, and use <strong className="font-bold text-white">what riders tell us</strong> to improve the next one.
        </p>

        <dl className="m-0 mt-10 grid grid-cols-2 gap-y-8 rounded-[20px] border border-solid border-[#19FF66]/15 bg-[linear-gradient(145deg,#14241A_0%,#0D1710_100%)] py-8 lg:mt-14 lg:grid-cols-4 lg:rounded-[28px] lg:py-10">
          {STATS.map(({ value, label, isYear }, i) => (
            <div key={label} className={`flex flex-col-reverse justify-end border-[#19FF66]/15 px-3 text-center ${i % 2 ? 'border-l' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
              <dt className="mt-2 text-sm leading-snug text-neutral-300 sm:text-base">{label}</dt>
              <dd className="m-0 text-[clamp(20px,6.4vw,34px)] font-extrabold leading-none tracking-[-0.04em] text-[#19FF66] tabular-nums [font-stretch:108%] lg:text-[clamp(32px,3.7vw,48px)]">
                {isYear ? value : (
                  <>
                    <span className="sr-only">{show(value)}</span>
                    <span aria-hidden="true" data-count={value}>{show(value)}</span>
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 text-center">
          <Link href="/products" className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] px-7 text-base font-bold text-black no-underline transition-[filter] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#19FF66]">
            See our scooters
            <ArrowRight aria-hidden="true" size={20} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
