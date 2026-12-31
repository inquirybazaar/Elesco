'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Archivo } from 'next/font/google';

// Theme: black, #8DC63F and #34cf3a. The darker greens are those two mixed with black.
const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], display: 'swap' });

const NUMBER =
  'grid whitespace-nowrap font-extrabold leading-[0.95] tracking-[-0.04em] [font-stretch:114%] ' +
  'text-[clamp(46px,max(min(10.5cqw,20cqh),min(17cqw,10cqh)),140px)] [&>*]:[grid-area:1/1]';
const LABEL = 'mt-2 text-[clamp(16px,2.6cqh,20px)] text-white';
const CITY = 'absolute right-0 bottom-[var(--road)] h-[clamp(200px,44cqh,360px)] w-auto will-change-transform';
const WIND = 'absolute h-1 rounded-full bg-[#34cf3a]';

const TRIP = 80; // km covered by the scroll
const PX_PER_KM = 44; // how far the road moves for each km
const ARRIVE = 0.93; // the last part of the scroll holds the final numbers
const SIGNS = [25, 50, 75];

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const wrap = (n, size) => ((n % size) + size) % size;

/**
 * Pinned section: scrolling rides the scooter while distance and cost climb.
 *
 * @param {number} costPerKm      charging cost in rupees per km
 * @param {number} petrolPrice    petrol price in rupees per litre
 * @param {number} petrolMileage  km per litre of the petrol scooter compared against
 * @param {number} headerHeight   height in px of your sticky header, 0 if none
 */
export default function ScrollRide({
  costPerKm = 0.15,
  petrolPrice = 100,
  petrolMileage = 45,
  headerHeight = 0,
}) {
  const ride = useRef(null);
  const stage = useRef(null);
  const bike = useRef(null);
  const body = useRef(null);
  const wheel = useRef(null);
  const spin = useRef(null);
  const wind = useRef(null);
  const beam = useRef(null);
  const far = useRef(null);
  const near = useRef(null);
  const metro = useRef(null);
  const dash = useRef(null);
  const hint = useRef(null);
  const signs = useRef([]);
  const kmText = useRef(null);
  const costText = useRef(null);
  const petrolText = useRef(null);

  const petrolPerKm = petrolPrice / petrolMileage;

  // Written straight to the DOM: one React render per frame would make scrolling stutter.
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let tile = 1;
    let bikeWidth = 1;
    let metroWidth = 0;
    let raf = 0;
    let last = 0;
    let pos = null;
    let speed = 0;

    const moveX = (el, px) => {
      el.style.transform = `translate3d(${px.toFixed(1)}px,0,0)`;
    };

    const scrollProgress = () => {
      const room = ride.current.offsetHeight - stage.current.offsetHeight;
      const top = ride.current.getBoundingClientRect().top;
      return room > 0 ? clamp((headerHeight - top) / room, 0, 1) : 1;
    };

    const draw = (progress) => {
      const trip = Math.min(1, progress / ARRIVE) * TRIP;
      const road = trip * PX_PER_KM;
      const km = Math.round(trip);
      const bikeX = (0.5 - trip / TRIP) * width * (width < 700 ? 0.2 : 0.46);
      const fast = clamp(Math.abs(speed) / 1400, 0, 1);

      kmText.current.textContent = km;
      costText.current.textContent = (km * costPerKm).toFixed(2);
      petrolText.current.textContent = Math.round(km * petrolPerKm);
      ride.current.toggleAttribute('data-done', km === TRIP);
      hint.current.style.opacity = trip > 1 ? 0 : 1;

      dash.current.style.backgroundPositionX = `${wrap(road, 100).toFixed(1)}px`;
      moveX(near.current, wrap(road * 0.4, tile));
      moveX(far.current, wrap(road * 0.1, tile));
      moveX(metro.current, width + 40 - clamp((trip - 26) / 44, 0, 1) * (width + metroWidth + 80));
      SIGNS.forEach((at, i) => moveX(signs.current[i], bikeX + (trip - at) * PX_PER_KM));

      moveX(bike.current, bikeX - bikeWidth / 2);
      const bob = Math.sin(road / 26) * 1.6 * fast;
      const lean = clamp(speed / 1400, -1, 1) * 1.1;
      body.current.style.transform = `translateY(${bob.toFixed(2)}px) rotate(${lean.toFixed(2)}deg)`;
      if (spin.current) spin.current.style.transform = `rotate(${((-road / (bikeWidth * 0.115)) * 57.3).toFixed(1)}deg)`;
      if (wheel.current) wheel.current.style.opacity = (fast * 0.6).toFixed(2);
      wind.current.style.opacity = (speed > 0 ? fast * 0.85 : 0).toFixed(2);
      beam.current.style.opacity = (fast * 0.7).toFixed(2);
    };

    const frame = (time) => {
      raf = 0;
      const goal = scrollProgress();
      const dt = last ? clamp((time - last) / 1000, 0.001, 0.05) : 0.016;
      last = time;
      if (pos === null) pos = goal;
      const before = pos;
      pos += (goal - pos) * (1 - Math.exp(-dt * 9)); // glide, so wheel clicks don't jerk
      if (Math.abs(goal - pos) < 0.0003) pos = goal;
      const current = ((pos - before) * TRIP * PX_PER_KM) / dt;
      speed += (current - speed) * (1 - Math.exp(-dt * 8));
      if (pos === goal && Math.abs(speed) < 4) speed = 0;
      draw(pos);
      if (pos !== goal || speed) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    const wake = () => {
      if (!raf && !calm.matches) raf = requestAnimationFrame(frame);
    };

    const setup = () => {
      width = stage.current.clientWidth;
      tile = far.current.getBoundingClientRect().height * 4; // one city repeat is 1200 x 300 units
      bikeWidth = bike.current.offsetWidth;
      metroWidth = metro.current.getBoundingClientRect().width;
      if (calm.matches) {
        cancelAnimationFrame(raf);
        raf = 0;
        speed = 0;
        pos = null;
        draw(1);
      } else {
        wake();
      }
    };

    const observer = new ResizeObserver(setup);
    observer.observe(stage.current);
    window.addEventListener('scroll', wake, { passive: true });
    calm.addEventListener('change', setup);
    setup();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('scroll', wake);
      calm.removeEventListener('change', setup);
    };
  }, [costPerKm, petrolPerKm, headerHeight]);

  const paise = Math.round(costPerKm * 100);
  const fullCost = (TRIP * costPerKm).toFixed(2);

  return (
    <section
      ref={ride}
      className={`${archivo.className} group relative bg-black leading-[1.4] [--road:clamp(64px,11cqh,84px)] motion-safe:h-[calc(100svh-var(--header)+2600px)]`}
      style={{ '--header': `${headerHeight}px` }}
      aria-label="What a ride costs"
    >
      <p className="sr-only">
        {`A ${TRIP} km ride costs ₹${fullCost} in charging at ${paise} paise a km. The same ride costs about ₹${Math.round(TRIP * petrolPerKm)} in petrol.`}
      </p>

      <div ref={stage} className="sticky top-[var(--header)] h-[calc(100svh-var(--header))] min-h-[320px] overflow-clip bg-black [container-type:size]" aria-hidden="true">
        <svg ref={far} className={`${CITY} fill-[#22300F]`} width="4800" height="300" viewBox="0 0 4800 300">
          <g id="elesco-ride-far">
            <path d="M0 300V180H70V140H130V300ZM150 300V110H215V300ZM235 300V170H330V300ZM600 300V190H680V150H740V300ZM1080 300V160H1130V205H1200V300Z" />
            <path d="M380 300V122H392V104H548V122H560V300H512V210a42 42 0 0 0-84 0V300Z" />
            <path d="M770 300V222H798a72 78 0 0 1 68-76V122H874V146a72 78 0 0 1 68 76H970V300Z" />
            <path d="M1004 300L1014 70H1010V60H1016L1020 38L1024 60H1030V70H1026L1036 300ZM1006 150H1034V158H1006ZM1002 220H1038V228H1002Z" />
          </g>
          <use href="#elesco-ride-far" x="1200" />
          <use href="#elesco-ride-far" x="2400" />
          <use href="#elesco-ride-far" x="3600" />
        </svg>
        <svg ref={metro} className="absolute left-0 bottom-[calc(var(--road)+clamp(200px,44cqh,360px)*0.346)] h-[clamp(28px,6.2cqh,50px)] w-auto will-change-transform" width="620" height="44" viewBox="0 0 620 44">
          <path fill="#8DC63F" d="M34 0H150V40H6Q0 40 3 32L14 12Q20 0 34 0ZM156 0H302V40H156ZM308 0H454V40H308ZM460 0H606Q614 0 614 8V40H460Z" />
          <path fill="#000000" d="M24 9H42V22H15ZM54 9H78V22H54ZM86 9H110V22H86ZM118 9H142V22H118ZM164 9H190V22H164ZM199 9H225V22H199ZM234 9H260V22H234ZM269 9H294V22H269ZM316 9H342V22H316ZM351 9H377V22H351ZM386 9H412V22H386ZM421 9H446V22H421ZM468 9H494V22H468ZM503 9H529V22H503ZM538 9H564V22H538ZM573 9H602V22H573Z" />
          <path fill="#34cf3a" d="M20 40H600V44H20Z" />
        </svg>
        <svg ref={near} className={`${CITY} fill-[#165718]`} width="4800" height="300" viewBox="0 0 4800 300">
          <g id="elesco-ride-near">
            <path d="M0 196H1200V214H0ZM70 214H130L114 236V300H86V236ZM370 214H430L414 236V300H386V236ZM670 214H730L714 236V300H686V236ZM970 214H1030L1014 236V300H986V236Z" />
            <path d="M206 300V268a34 34 0 1 1 10 0V300ZM262 300V276a26 26 0 1 1 8 0V300ZM530 300V262a38 38 0 1 1 10 0V300ZM826 300V272a30 30 0 1 1 9 0V300ZM882 300V264a36 36 0 1 1 10 0V300ZM1120 300V270a32 32 0 1 1 9 0V300Z" />
          </g>
          <use href="#elesco-ride-near" x="1200" />
          <use href="#elesco-ride-near" x="2400" />
          <use href="#elesco-ride-near" x="3600" />
        </svg>

        <div className="relative z-[5] mx-auto flex max-w-[1376px] flex-wrap justify-between gap-x-10 gap-y-3 px-[clamp(20px,4cqw,48px)] pt-[clamp(18px,min(4cqw,6cqh),52px)] tabular-nums">
          <div>
            <div className={`${NUMBER} text-[#8DC63F]`}>
              <span className="invisible">{TRIP} km</span>
              <span><span ref={kmText}>0</span> km</span>
            </div>
            <div className={LABEL}>on the road</div>
          </div>
          <div>
            <div className={`${NUMBER} text-[#34cf3a]`}>
              <span className="invisible">₹{fullCost}</span>
              <span>₹<span ref={costText}>0.00</span></span>
            </div>
            <div className={LABEL}>in charging, at {paise} paise a km</div>
            <div className="mt-3 inline-block origin-left rounded-md bg-[#8DC63F] px-3.5 py-2 text-[clamp(15px,2.5cqh,19px)] font-semibold text-black transition-transform duration-300 group-data-[done]:scale-105">
              Same ride on petrol: <b className="font-extrabold">₹<span ref={petrolText}>0</span></b>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-[var(--road)] bg-[#8DC63F]">
          <div ref={dash} className="absolute inset-x-0 top-[38%] h-1 bg-[linear-gradient(90deg,#000_0_46px,transparent_46px)] bg-[length:100px_4px] bg-repeat-x" />
        </div>

        {SIGNS.map((at, i) => (
          <div key={at} ref={(el) => { signs.current[i] = el; }} className="absolute left-1/2 bottom-[calc(var(--road)-6px)] z-[2] h-[42cqh] w-0 will-change-transform">
            <div className="absolute inset-y-0 -left-1 w-2 bg-[#34cf3a]" />
            <div className="absolute left-0 top-0 -translate-x-1/2 whitespace-nowrap rounded-lg border-4 border-[#34cf3a] bg-black px-[18px] pb-[9px] pt-2.5 text-center text-[clamp(20px,3.6cqh,30px)] font-extrabold leading-[1.05] text-[#34cf3a] [font-stretch:112%]">
              {at} km
              <small className="mt-1 block text-[0.58em] font-semibold text-white [font-stretch:100%]">₹{(at * costPerKm).toFixed(2)} so far</small>
            </div>
          </div>
        ))}

        <div ref={bike} className="absolute left-1/2 bottom-[calc(var(--road)-20px)] z-[3] aspect-[1025/752] w-[min(78cqw,calc(46cqh*1.363),620px)] will-change-transform">
          <div className="absolute -inset-[22%] bg-[radial-gradient(closest-side,rgba(52,207,58,0.5),transparent)]" />
          <div className="absolute bottom-[-1.5%] left-[3%] right-[5%] h-[7%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.75),transparent)]" />
          <div ref={wind} className="absolute left-[88%] top-[22%] h-[56%] w-[58%] opacity-0">
            <i className={`${WIND} left-[12%] top-0 w-[52%]`} />
            <i className={`${WIND} left-[26%] top-[34%] w-[74%]`} />
            <i className={`${WIND} left-[20%] top-[64%] w-[40%]`} />
            <i className={`${WIND} left-[16%] top-full w-[66%]`} />
          </div>
          <div ref={body} className="absolute inset-0 origin-[25%_95%] will-change-transform">
            <div ref={beam} className="absolute right-[77%] top-[1%] h-[46%] w-[62%] bg-[linear-gradient(to_left,rgba(141,198,63,0.9),rgba(141,198,63,0))] opacity-0 [clip-path:polygon(100%_17%,100%_31%,0_100%,0_14%)]" />
            <Image
              unoptimized
              src="/scooter-running.webp"
              alt=""
              width={1025}
              height={752}
              sizes="(max-width: 700px) 78vw, 620px"
              className="relative block h-full rotate-[4.5deg] w-full max-w-none"
            />
            {/* <div ref={wheel} className="absolute left-[6.4%] top-[70.6%] h-[22.6%] w-[14.2%] overflow-hidden rounded-[50%] opacity-0">
              <i
                ref={spin}
                className="absolute -inset-[10%] rounded-[50%] bg-[repeating-conic-gradient(rgba(255,255,255,0.55)_0_7deg,rgba(0,0,0,0.55)_16deg_38deg,rgba(255,255,255,0.55)_45deg)] [mask-image:radial-gradient(closest-side,transparent_24%,#000_34%_84%,transparent_92%)]"
              />
            </div> */}
          </div>
        </div>

        <p className="absolute inset-x-0 bottom-2 z-[4] m-0 px-5 text-center text-[13px] font-medium text-black">Petrol at ₹{petrolPrice} a litre and {petrolMileage} km a litre</p>
        <div ref={hint} className="absolute bottom-[calc(var(--road)+22px)] left-[clamp(20px,4cqw,48px)] z-[4] flex items-center gap-2.5 rounded-md bg-[#34cf3a] px-4 py-[11px] text-base font-bold text-black transition-opacity duration-300 motion-reduce:hidden max-[700px]:bottom-[calc(var(--road)+47cqh)] max-[700px]:left-1/2 max-[700px]:-translate-x-1/2">
          Scroll to ride
          <svg className="animate-bounce" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M8 2v11M3 8.5l5 5 5-5" />
          </svg>
        </div>
      </div>
    </section>
  );
}
