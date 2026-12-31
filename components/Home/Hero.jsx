'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Archivo } from 'next/font/google';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Icon, { ICONS } from '../Layout/Icon';

gsap.registerPlugin(useGSAP);

// Theme: black, #8DC63F and #34cf3a.
const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], display: 'swap' });

const RUNNING_COST = 'Charges at home and costs about 10 to 15 paise for each kilometre.';

// Measured in pixels on each photo.
// wheel: the front rim. `squash` is its width over its height, `tilt` is in degrees.
// tread: the front tyre, for photos that show it head on.
// stand: an outline around the parking stand, which is hidden while the scooter runs.
const MODELS = [
  { name: 'G Classic', detail: 'White and orange', text: '80 km/h top speed and 140 km range in Eco mode.', src: '/scooter-running.webp', width: 1025, height: 752,
    wheel: { x: 141, y: 614, size: 168, squash: 0.9, tilt: 0 } },
  { name: 'Thunder Pro', detail: 'Maroon', text: RUNNING_COST, src: '/scooters/thunder-pro.webp', width: 567, height: 712,
    tread: { x: 52, y: 630, width: 74, height: 160, tilt: 17 },
    stand: [[430, 448], [505, 448], [505, 516], [430, 516]] },
  { name: 'Eroyal', detail: 'Red', text: RUNNING_COST, src: '/scooters/eroyal.webp', width: 733, height: 631,
    wheel: { x: 109, y: 516, size: 172, squash: 0.56, tilt: 22 },
    stand: [[498, 455], [546, 455], [552, 475], [575, 495], [605, 505], [625, 505], [625, 562], [498, 562]] },
  { name: 'Broch', detail: 'Orange', text: RUNNING_COST, src: '/scooters/broch.webp', width: 492, height: 666,
    tread: { x: 86, y: 598, width: 72, height: 130, tilt: 7 },
    stand: [[383, 428], [403, 428], [410, 438], [490, 444], [490, 502], [383, 502]] },
  { name: 'Big Show', detail: 'With load deck', text: '1.5 hour fast charge and a 5 year warranty.', src: '/scooters/big-show.webp', width: 792, height: 570,
    wheel: { x: 168, y: 465, size: 164, squash: 0.52, tilt: 24 },
    stand: [[550, 415], [597, 410], [606, 418], [625, 427], [650, 429], [650, 486], [550, 486]] },
];

const STAGE_RATIO = 1025 / 752;
const DASH = 130; // px, one road marking and its gap
const SKYLINE = 1200; // px, one repeat of the skyline
// Lines of wind: height up the panel, length, and seconds to cross it.
const WIND = [['24%', 170, 0.9], ['38%', 260, 0.7], ['51%', 120, 1.05], ['63%', 210, 0.8], ['76%', 150, 0.62]];

const FOCUS = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white';
const BADGE = 'inline-flex h-[0.86em] w-[0.66em] rotate-[24deg] items-center justify-center rounded-[50%]';
const NOTCH = 'absolute hidden bg-black lg:block';
const CORNER = 'absolute size-9'; // rounds the green panel where a notch meets its edge

const percent = (n, of) => `${((n / of) * 100).toFixed(2)}%`;

/** A clip path that keeps the whole photo except the parking stand. */
function withoutStand({ stand, width, height }) {
  if (!stand) return undefined;
  const hole = [...stand, stand[0]].map(([x, y]) => `${percent(x, width)} ${percent(y, height)}`);
  return `polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, ${hole.join(', ')}, 0% 0%)`;
}

/** Blurred spokes, or tread, that turn over the still wheel in the photo. */
function MovingWheel({ item }) {
  const { wheel, tread, width, height } = item;
  if (wheel) {
    return (
      <span
        aria-hidden="true"
        data-blur
        className="absolute aspect-square overflow-hidden rounded-full opacity-0"
        style={{ left: percent(wheel.x, width), top: percent(wheel.y, height), height: percent(wheel.size, height), transform: `translate(-50%, -50%) rotate(${wheel.tilt}deg) scaleX(${wheel.squash})` }}
      >
        <span data-spin className="absolute inset-0 rounded-full bg-[repeating-conic-gradient(rgba(255,255,255,0.5)_0_5deg,rgba(10,12,14,0.72)_22deg_50deg,rgba(255,255,255,0.5)_72deg)] [mask-image:radial-gradient(closest-side,transparent_26%,#000_40%_88%,transparent_98%)]" />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      data-blur
      className="absolute overflow-hidden rounded-[50%] opacity-0 [mask-image:radial-gradient(closest-side,#000_55%,transparent)]"
      style={{ left: percent(tread.x, width), top: percent(tread.y, height), width: percent(tread.width, width), height: percent(tread.height, height), transform: `translate(-50%, -50%) rotate(${tread.tilt}deg)` }}
    >
      <span data-tread className="absolute inset-x-0 -top-6 bottom-0 bg-[repeating-linear-gradient(rgba(0,0,0,0.75)_0_7px,rgba(255,255,255,0.22)_12px,rgba(0,0,0,0.75)_24px)]" />
    </span>
  );
}

/**
 * Homepage hero with model picker. Sits under the sticky Navbar.
 *
 * @param {string} whatsappNumber  country code and number, digits only
 */
export default function Hero({ whatsappNumber = '919910426104' }) {
  const [active, setActive] = useState(0);
  const photos = useRef([]);
  const moved = useRef(false);
  const panel = useRef(null);
  const body = useRef(null);
  const ride = useRef(null);

  const count = MODELS.length;
  const model = MODELS[active];
  const nearby = [-1, 0, 1].map((offset) => (active + offset + count) % count);

  const go = (step) => {
    moved.current = true;
    setActive((i) => (i + step + count) % count);
  };

  // The scooter stays in the centre while the road, skyline and wind run past it.
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const loop = { repeat: -1, ease: 'none' };
      const sway = { repeat: -1, yoyo: true, ease: 'sine.inOut' };
      const running = gsap.timeline();
      running
        .fromTo('[data-dashes]', { x: 0 }, { x: DASH, duration: 0.2, ...loop }, 0)
        .fromTo('[data-skyline]', { x: 0 }, { x: SKYLINE, duration: 16, ...loop }, 0)
        .fromTo('[data-spin]', { rotation: 0 }, { rotation: -360, duration: 0.75, ...loop }, 0)
        .fromTo('[data-tread]', { y: 0 }, { y: 24, duration: 0.14, ...loop }, 0)
        .to(body.current, { y: -3, duration: 0.17, ...sway }, 0)
        .to(body.current, { rotation: 0.45, duration: 0.61, ...sway }, 0);
      gsap.utils.toArray('[data-wind]').forEach((line, i) => {
        running.fromTo(line, { left: '-20%' }, { left: '110%', duration: WIND[i][2], repeatDelay: 0.05 + i * 0.05, ...loop }, i * 0.21);
      });

      // Pull away from standstill: the front lifts, then settles as it gets up to speed.
      running.timeScale(0);
      gsap.to(running, { timeScale: 1, duration: 1.8, delay: 0.3, ease: 'power2.in' });
      gsap.to('[data-blur]', { opacity: 1, duration: 0.8, delay: 1.1 });
      gsap.timeline({ delay: 0.3 })
        .to('[data-lift]', { rotation: 2.2, x: -14, duration: 0.6, ease: 'power2.out' })
        .to('[data-lift]', { rotation: 0, x: 0, duration: 1.1, ease: 'power2.inOut' });

      ride.current = running;
      const watcher = new IntersectionObserver(([entry]) => running.paused(!entry.isIntersecting));
      watcher.observe(panel.current);
      return () => {
        watcher.disconnect();
        ride.current = null;
      };
    });
  }, { scope: panel });

  // A newly chosen scooter rides in from behind with a burst of speed.
  useGSAP(() => {
    if (!moved.current || !ride.current) return;
    gsap.fromTo(photos.current[active], { x: 260, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity' });
    gsap.timeline({ defaults: { overwrite: 'auto' } })
      .to(ride.current, { timeScale: 2, duration: 0.25 })
      .to(ride.current, { timeScale: 1, duration: 0.9, ease: 'power2.out' });
  }, { dependencies: [active], scope: panel, revertOnUpdate: true });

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
          <div ref={panel} className="relative mt-[14cqw] h-[66cqw] rounded-[28px] bg-[#8DC63F] sm:mt-[8cqw] sm:h-[54cqw] lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-[136px] lg:mt-0 lg:h-auto lg:rounded-[36px]">
            <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[inherit]">
              <svg data-skyline className="absolute bottom-[13%] h-[min(200px,42%)] max-w-none fill-[#7fb634]" style={{ left: -SKYLINE, width: SKYLINE * 3 }} viewBox="0 0 3600 200" preserveAspectRatio="none">
                {[0, 1, 2].map((n) => (
                  <path key={n} transform={`translate(${n * SKYLINE})`} d="M0 200V120H60V84H128V200ZM150 200V104H236V200ZM292 200V150a34 34 0 1 1 10 0V200ZM372 200V160a27 27 0 1 1 9 0V200ZM440 200V70H508V46H560V200ZM580 200V112H668V200ZM724 200V148a36 36 0 1 1 10 0V200ZM800 200V96H860V130H930V200ZM986 200V158a28 28 0 1 1 9 0V200ZM1050 200V60H1118V104H1172V200Z" />
                ))}
              </svg>
              <div className="absolute inset-x-0 bottom-0 h-[13%] bg-[#6fa329]">
                <div data-dashes className="absolute right-0 top-[52%] h-1.5 bg-[repeating-linear-gradient(90deg,#fff_0_70px,transparent_70px_130px)]" style={{ left: -DASH }} />
              </div>
              {WIND.map(([top, width]) => (
                <span key={top} data-wind className="absolute left-[-40%] h-1 rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.95))]" style={{ top, width }} />
              ))}
            </div>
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
              <div data-lift className="absolute inset-0 origin-[84%_90%]">
                <div ref={body} className="absolute inset-0 origin-[50%_95%]">
                  {MODELS.map((item, i) => (
                    <div
                      key={item.name}
                      ref={(el) => { photos.current[i] = el; }}
                      className={`absolute inset-x-0 bottom-0 mx-auto ${i === active ? '' : 'invisible'}`}
                      style={{ width: `${Math.min(1, item.width / item.height / STAGE_RATIO) * 100}%`, aspectRatio: `${item.width} / ${item.height}` }}
                    >
                      <Image
                        unoptimized
                        src={item.src}
                        alt={i === active ? `Elesco ${item.name} electric scooter` : ''}
                        aria-hidden={i !== active}
                        width={item.width}
                        height={item.height}
                        sizes="(max-width: 1023px) 94vw, 53vw"
                        loading={i === 0 ? 'eager' : 'lazy'}
                        fetchPriority={i === 0 ? 'high' : 'low'}
                        className="block h-full w-full max-w-none rotate-3 motion-safe:[clip-path:var(--no-stand)]"
                        style={{ '--no-stand': withoutStand(item) }}
                      />
                      {/* <MovingWheel item={item} /> */}
                    </div>
                  ))}
                </div>
              </div>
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
                    <Image unoptimized src={item.src} alt="" width={item.width} height={item.height} sizes="64px" className="h-full w-full object-contain" />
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
                  <Image unoptimized src={MODELS[i].src} alt="" width={MODELS[i].width} height={MODELS[i].height} sizes="48px" className="h-full w-full object-contain" />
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
