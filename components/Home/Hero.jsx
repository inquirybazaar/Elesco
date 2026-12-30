'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Archivo } from 'next/font/google';
import Icon, { ICONS } from '../Layout/Icon';

// Theme: black, #8DC63F and #34cf3a.
const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], display: 'swap' });

const RUNNING_COST = 'Charges at home and costs about 10 to 15 paise for each kilometre.';

const MODELS = [
  { name: 'G Classic', detail: 'White and orange', text: '80 km/h top speed and 140 km range in Eco mode.', src: '/scooter-running.webp', width: 1025, height: 752 },
  { name: 'Thunder Pro', detail: 'Maroon', text: RUNNING_COST, src: '/scooters/thunder-pro.webp', width: 567, height: 712 },
  { name: 'Eroyal', detail: 'Red', text: RUNNING_COST, src: '/scooters/eroyal.webp', width: 733, height: 631 },
  { name: 'Broch', detail: 'Orange', text: RUNNING_COST, src: '/scooters/broch.webp', width: 492, height: 666 },
  { name: 'Big Show', detail: 'With load deck', text: '1.5 hour fast charge and a 5 year warranty.', src: '/scooters/big-show.webp', width: 792, height: 570 },
];

const FOCUS = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white';
const BADGE = 'inline-flex h-[0.86em] w-[0.66em] rotate-[24deg] items-center justify-center rounded-[50%]';
const NOTCH = 'absolute hidden bg-black lg:block';
const CORNER = 'absolute size-9'; // rounds the green panel where a notch meets its edge

/**
 * Homepage hero with model picker. Sits under the sticky Navbar.
 *
 * @param {string} whatsappNumber  country code and number, digits only
 */
export default function Hero({ whatsappNumber = '919910426104' }) {
  const [active, setActive] = useState(0);
  const photos = useRef([]);
  const moved = useRef(0); // 1 next, -1 previous, 0 before the first change

  const count = MODELS.length;
  const model = MODELS[active];
  const nearby = [-1, 0, 1].map((offset) => (active + offset + count) % count);

  const go = (step) => {
    moved.current = step;
    setActive((i) => (i + step + count) % count);
  };

  // The chosen scooter rides in from the side.
  useEffect(() => {
    if (!moved.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ride = photos.current[active].animate(
      [{ transform: `translateX(${moved.current * 140}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
      { duration: 550, easing: 'cubic-bezier(.16,1,.3,1)' },
    );
    return () => ride.cancel();
  }, [active]);

  const whatsapp = (text) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

  return (
    <div id="top" className={`${archivo.className} bg-black leading-normal text-white`}>
      <div className="mx-auto flex max-w-[1600px] flex-col px-5 pb-8 lg:h-[calc(100svh-var(--navbar-height))] lg:max-h-[840px] lg:min-h-[560px] lg:pb-5">
        <section id="range" aria-label="Elesco electric scooters" className="relative flex flex-1 flex-col [container-type:inline-size] lg:block lg:[container-type:size]">
          <h1 className="relative z-[4] m-0 pt-5 text-[clamp(32px,11.8cqw,64px)] font-bold leading-[1.12] tracking-[-0.03em] [font-stretch:106%] lg:absolute lg:left-4 lg:top-0 lg:pt-4 lg:text-[clamp(44px,min(4.5cqw,9.6cqh),68px)]">
            <span className="flex items-center gap-[0.3em] whitespace-nowrap">
              Super fast
              <span aria-hidden="true" className="flex">
                <span className={`${BADGE} bg-white text-black`}>
                  <svg viewBox="0 0 24 24" className="w-[0.4em] -rotate-[24deg]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v5M16 2v5M5 7h14v4a7 7 0 0 1-14 0ZM12 18v4" /></svg>
                </span>
                <span className={`${BADGE} bg-[#34cf3a] text-black`}>
                  <svg viewBox="0 0 24 24" className="w-[0.46em] -rotate-[24deg]" fill="currentColor"><path d="M14 1 4 14h7l-1 9 10-13h-7Z" /></svg>
                </span>
              </span>
            </span>
            <span className="block whitespace-nowrap">electric scooter</span>
          </h1>

          {/* Green panel. The black notches cut its shape on large screens. */}
          <div className="relative mt-[14cqw] h-[66cqw] rounded-[28px] bg-[#8DC63F] sm:mt-[8cqw] sm:h-[54cqw] lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-[136px] lg:mt-0 lg:h-auto lg:rounded-[36px]">
            <div aria-hidden="true" className={`${NOTCH} -left-px -top-px h-[clamp(58px,calc(19.2cqh-80px),76px)] w-[calc(100%-290px)] rounded-br-[28px]`}>
              <span className="absolute left-full top-0 size-7 bg-[radial-gradient(circle_at_100%_100%,transparent_27.5px,#000_28px)]" />
              <span className={`${CORNER} left-0 top-full bg-[radial-gradient(circle_at_100%_100%,transparent_35.5px,#000_36px)]`} />
            </div>
            <div aria-hidden="true" className={`${NOTCH} -bottom-px -left-px h-[236px] w-[272px] rounded-tr-[36px]`}>
              <span className={`${CORNER} bottom-full left-0 bg-[radial-gradient(circle_at_100%_0%,transparent_35.5px,#000_36px)]`} />
              <span className={`${CORNER} bottom-0 left-full bg-[radial-gradient(circle_at_100%_0%,transparent_35.5px,#000_36px)]`} />
            </div>

            <div className="absolute bottom-[4%] left-1/2 z-[2] aspect-[1025/752] w-[94%] -translate-x-1/2 sm:w-[76%] lg:bottom-4 lg:left-[53.5%] lg:w-[min(51cqw,calc(82cqh*1.363))]">
              <div className="absolute bottom-0 left-[6%] right-[8%] h-[9%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.5),transparent)]" />
              {MODELS.map((item, i) => (
                <Image
                  key={item.name}
                  ref={(el) => { photos.current[i] = el; }}
                  src={item.src}
                  alt={i === active ? `Elesco ${item.name} electric scooter` : ''}
                  aria-hidden={i !== active}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 1023px) 94vw, 53vw"
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  className={`absolute inset-0 h-full w-full max-w-none object-contain object-bottom ${i === active ? '' : 'opacity-0'}`}
                />
              ))}
            </div>
          </div>

          <div className="z-[4] mt-6 flex items-end justify-between gap-5 lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:h-[236px] lg:w-[272px] lg:items-start lg:pl-4 lg:pr-5 lg:pt-7">
            <div aria-live="polite" className="min-w-0">
              <h2 className="m-0 text-[34px] font-bold leading-tight tracking-[-0.02em] [font-stretch:106%]">{model.name}</h2>
              <p className="m-0 text-base text-[#8DC63F]">{model.detail}</p>
              <p className="mb-0 mt-4 max-w-[44ch] text-base text-neutral-200">{model.text}</p>
            </div>
            <a
              href={whatsapp(`Hello Elesco, please send me the price of the ${model.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Get the ${model.name} price on WhatsApp`}
              title={`Get the ${model.name} price on WhatsApp`}
              className={`flex size-[72px] shrink-0 items-center justify-center rounded-full bg-[#34cf3a] text-black transition-transform hover:scale-105 motion-reduce:transition-none lg:absolute lg:-right-[52px] lg:bottom-3 lg:box-content lg:border-[6px] lg:border-solid lg:border-black ${FOCUS}`}
            >
              <Icon path={ICONS.arrow} size={28} />
            </a>
          </div>

          <div role="group" aria-label="Choose a scooter" className="z-[4] mt-7 flex items-center gap-1.5 sm:gap-2 lg:absolute lg:bottom-6 lg:right-5 lg:mt-0 lg:w-[clamp(168px,15cqw,216px)] lg:flex-col">
            <button type="button" aria-label="Previous scooter" onClick={() => go(-1)} className={`flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-neutral-900 text-white transition-colors hover:text-[#34cf3a] max-[379px]:hidden lg:bg-black ${FOCUS}`}>
              <Icon path={ICONS.up} className="-rotate-90 lg:rotate-0" />
            </button>
            {nearby.map((index, slot) => {
              const item = MODELS[index];
              const current = slot === 1;
              return (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={current}
                  onClick={() => !current && go(slot - 1)}
                  className={`flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-2xl border-2 border-solid p-1.5 text-left sm:p-2 transition-colors max-lg:flex-col max-lg:text-center lg:w-full lg:flex-none ${
                    current ? 'border-[#34cf3a] bg-black text-white' : 'border-transparent bg-neutral-900 text-neutral-200 hover:text-white lg:bg-black/80'
                  } ${FOCUS}`}
                >
                  <span className="flex h-12 w-full max-w-16 shrink-0 items-center justify-center rounded-xl sm:h-14 lg:w-16 bg-[#8DC63F] p-1">
                    <Image src={item.src} alt="" width={item.width} height={item.height} sizes="64px" className="h-full w-full object-contain" />
                  </span>
                  <span className="w-full min-w-0 text-[13px] sm:text-[15px] font-bold leading-tight">{item.name}</span>
                </button>
              );
            })}
            <button type="button" aria-label="Next scooter" onClick={() => go(1)} className={`flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-neutral-900 text-white transition-colors hover:text-[#34cf3a] max-[379px]:hidden lg:bg-black ${FOCUS}`}>
              <Icon path={ICONS.down} className="-rotate-90 lg:rotate-0" />
            </button>
          </div>

          <div className="mt-8 flex items-center gap-4 lg:absolute lg:right-0 lg:top-2 lg:mt-0 lg:w-[270px] lg:flex-col lg:items-start lg:gap-2">
            <div aria-hidden="true" className="flex shrink-0">
              {[0, 2, 4].map((i) => (
                <span key={i} className="-ml-3 flex size-12 items-center justify-center overflow-hidden rounded-full border-[3px] border-solid border-black bg-[#8DC63F] p-1 first:ml-0">
                  <Image src={MODELS[i].src} alt="" width={MODELS[i].width} height={MODELS[i].height} sizes="48px" className="h-full w-full object-contain" />
                </span>
              ))}
            </div>
            <p className="m-0 text-base leading-snug text-neutral-200">
              <strong className="text-lg text-white">2,50,000+</strong> electric vehicles made since 2007
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
