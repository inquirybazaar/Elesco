'use client';

import { useEffect, useRef, useState } from 'react';
import { Archivo } from 'next/font/google';
import Icon from '../Layout/Icon';
import AnimatedHeading from '../Layout/AnimatedHeading';

// Dark Elesco theme: near-black surfaces, #8DC63F and #34cf3a accents.
const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], display: 'swap' });

const BOLT = 'M13 2 5 13.5h6L10 22l9-12.5h-6.5Z';
// The same starting values as the savings calculator.
const PETROL_PRICE = 100;
const PETROL_MILEAGE = 45;
const COST_PER_KM = 0.15;
const PETROL_PER_KM = PETROL_PRICE / PETROL_MILEAGE;

const GROW = 'origin-left transition-transform duration-700 ease-out motion-reduce:transition-none';

function CostBars({ on }) {
  const rows = [
    { name: 'Petrol', cost: PETROL_PER_KM, colour: 'bg-[#686F68]' },
    { name: 'Elesco', cost: COST_PER_KM, colour: 'bg-[#34cf3a]' },
  ];
  return (
    <div>
      <dl className="m-0 flex flex-col gap-2">
        {rows.map(({ name, cost, colour }) => (
          <div key={name} className="grid grid-cols-[52px_1fr_48px] items-center gap-2 text-[15px] font-semibold">
            <dt>{name}</dt>
            <dd aria-hidden="true" className="m-0 h-3 overflow-hidden rounded-full bg-[#303730]">
              <div className={`h-full rounded-full ${colour} ${GROW} ${on ? '' : 'scale-x-0'}`} style={{ width: `${(cost / PETROL_PER_KM) * 100}%` }} />
            </dd>
            <dd className="m-0 text-right tabular-nums">₹{cost.toFixed(2)}</dd>
          </div>
        ))}
      </dl>
      <p className="m-0 mt-2 text-[13px] text-neutral-400">Per km, with petrol at ₹{PETROL_PRICE} a litre and {PETROL_MILEAGE} km a litre</p>
    </div>
  );
}

function ChargeLevel({ on }) {
  return (
    <div>
      <div aria-hidden="true" className="flex items-center gap-1">
        <div className="h-9 flex-1 rounded-xl border-2 border-solid border-[#596759] bg-[#101510] p-1">
          <div className={`h-full w-4/5 rounded-md bg-[#34cf3a] ${GROW} ${on ? '' : 'scale-x-[0.12]'}`} />
        </div>
        <div className="h-4 w-1.5 rounded-r-full bg-[#596759]" />
      </div>
      <p className="m-0 mt-2 text-[15px] font-semibold">G Classic: 70 to 80% in 4 hours</p>
    </div>
  );
}

function BatteryTypes({ on }) {
  return (
    <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0">
      {['Graphene', 'Lead acid'].map((name, i) => (
        <li key={name} style={{ transitionDelay: on ? `${i * 150}ms` : '0ms' }} className={`flex items-center gap-2 rounded-xl px-3 py-3 text-[15px] font-semibold transition-colors duration-500 motion-reduce:transition-none ${on ? 'bg-[#27391C] text-[#DDF2CB]' : 'bg-[#252B25] text-neutral-300'}`}>
          <Icon path={BOLT} size={16} className={`shrink-0 ${on ? 'text-[#8DC63F]' : 'text-neutral-400'}`} />
          {name}
        </li>
      ))}
    </ul>
  );
}

function WarrantyYears({ on }) {
  return (
    <div aria-hidden="true" className="grid grid-cols-5 gap-1.5">
      {[1, 2, 3, 4, 5].map((year) => (
        <span key={year} style={{ transitionDelay: on ? `${year * 90}ms` : '0ms' }} className={`flex h-11 items-center justify-center rounded-xl text-base font-bold tabular-nums transition-colors duration-300 motion-reduce:transition-none ${on ? 'bg-[#34cf3a] text-black' : 'bg-[#252B25] text-neutral-400'}`}>
          {year}
        </span>
      ))}
    </div>
  );
}

// Facts come from www.elesco.co.in. `place` sets where the card sits along the route on large screens.
const REASONS = [
  {
    title: 'Low running cost', tag: '10 to 15 paise', icon: 'M7 5h11M7 10h11M7 5h3.5a5 5 0 0 1 0 10H7l7 5',
    text: 'Charging costs about 10 to 15 paise for each kilometre you ride.',
    Visual: CostBars, place: '',
  },
  {
    title: 'Charge at home', tag: 'Normal socket', icon: 'M4 11 12 4l8 7M6 9.5V20h12V9.5M12.5 11 10 14.5h4L11.5 18',
    text: 'Plug in where you park. There is no petrol pump queue to stand in.',
    Visual: ChargeLevel, place: 'lg:ml-[50%] lg:-mt-16',
  },
  {
    title: 'Pick your battery', tag: '2 choices', icon: 'M4 8h13v8H4ZM20 11v2M8 8v8M12 8v8',
    text: 'We build on graphene and lead-acid batteries, so you can choose what suits your ride.',
    Visual: BatteryTypes, place: 'lg:ml-[12%] lg:mt-14',
  },
  {
    title: 'Backed for years', tag: '5 years', icon: 'M12 3 5 6v5c0 4.6 2.9 8 7 10 4.1-2 7-5.4 7-10V6ZM9 12l2.2 2.2L15.2 10',
    text: 'A 5 year warranty, from a Delhi company building electric vehicles since 2007.',
    Visual: WarrantyYears, place: 'lg:ml-[62%] lg:-mt-16',
  },
];

const clamp = (n) => Math.min(1, Math.max(0, n));

/** The route from one card to the next: out of the side and down, or straight down when stacked. */
function routeBetween(from, to) {
  const endX = to.offsetLeft + to.offsetWidth / 2;
  const endY = to.offsetTop - 8;
  if (from.offsetLeft === to.offsetLeft) {
    const startY = from.offsetTop + from.offsetHeight + 6;
    return { d: `M${endX} ${startY}V${endY}`, startY, endX, endY };
  }
  const right = to.offsetLeft > from.offsetLeft;
  const side = right ? 1 : -1;
  const startX = right ? from.offsetLeft + from.offsetWidth + 10 : from.offsetLeft - 10;
  const startY = from.offsetTop + (right ? 56 : from.offsetHeight / 2);
  const bend = 28;
  return { d: `M${startX} ${startY}H${endX - side * bend}Q${endX} ${startY} ${endX} ${startY + bend}V${endY}`, startY, endX, endY };
}

/** Why choose us. A route draws itself between four reasons as the page scrolls. */
export default function WhyChooseUs() {
  const [routes, setRoutes] = useState([]);
  const [reached, setReached] = useState(0);
  const [pointed, setPointed] = useState(null);
  const stage = useRef(null);
  const cards = useRef([]);
  const lines = useRef([]);
  const rider = useRef(null);

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      setRoutes(cards.current.slice(1).map((card, i) => routeBetween(cards.current[i], card)));
    });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!routes.length) return undefined;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const at = calm ? Infinity : window.innerHeight * 0.62 - stage.current.getBoundingClientRect().top;
      let arrived = 0;
      let riding = null;
      routes.forEach(({ startY, endY }, i) => {
        const done = clamp((at - startY) / (endY - startY));
        lines.current[i].style.strokeDashoffset = 1 - done;
        if (done === 1) arrived = i + 1;
        else if (done > 0) riding = lines.current[i].getPointAtLength(lines.current[i].getTotalLength() * done);
      });
      if (riding) rider.current.setAttribute('transform', `translate(${riding.x} ${riding.y})`);
      rider.current.style.opacity = riding ? 1 : 0;
      setReached(arrived);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [routes]);

  const active = pointed ?? reached;

  return (
   <section
  id="why-us"
  aria-labelledby="why-title"
  className={`${archivo.className} relative isolate overflow-hidden bg-[linear-gradient(135deg,#050805_0%,#09150D_50%,#050805_100%)] leading-normal text-white`}
>
  {/* Background Gradient */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(25,255,102,0.13)_0%,transparent_48%),radial-gradient(ellipse_at_bottom_left,rgba(25,255,102,0.09)_0%,transparent_45%)]"
  />

  <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
    <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-10">
      {/* Heading */}
      <div className="max-w-[680px]">
        <p className="m-0 inline-block rounded-full bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] px-4 py-1 text-[15px] font-bold text-black">
          Why choose us
        </p>

        <AnimatedHeading
          as="h2"
          id="why-title"
          stagger={0.025}
          delay={0.1}
          className="m-0 mt-5 text-balance text-[clamp(38px,5.2vw,64px)] font-bold leading-[1.04] tracking-[-0.035em] [font-stretch:106%] [&>span:last-child]:text-[#19FF66]"
        >
          Four good reasons to ride an Elesco
        </AnimatedHeading>

        <p className="m-0 mt-5 max-w-[46ch] text-lg text-neutral-400">
          Cheap to run, easy to charge and built in Delhi for everyday
          Indian roads.
        </p>
      </div>

      {/* Statistics */}
      <div className="flex w-full items-end gap-2 sm:w-auto">
        <p className="m-0 flex h-[84px] flex-1 flex-col justify-end rounded-2xl border border-[#19FF66]/15 bg-[linear-gradient(145deg,#17231B_0%,#101612_100%)] p-4 leading-tight text-white sm:w-[150px] sm:flex-none">
          <strong className="text-xl tabular-nums">2007</strong>

          <span className="text-[15px] text-neutral-400">
            Started in Delhi
          </span>
        </p>

        <p className="m-0 flex h-[168px] flex-1 flex-col justify-end rounded-2xl bg-[linear-gradient(135deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] p-4 leading-tight text-black shadow-[0_15px_50px_-20px_rgba(25,255,102,0.35)] sm:w-[180px] sm:flex-none">
          <strong className="text-[28px] tabular-nums tracking-[-0.02em]">
            2,50,000+
          </strong>

          <span className="text-[15px]">
            Vehicles made so far
          </span>
        </p>
      </div>
    </div>

    {/* Animation Stage */}
    <div ref={stage} className="relative mt-14 lg:mt-20">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {routes.map(({ d, endX, endY }, i) => (
          <g key={i}>
            {/* Inactive Route */}
            <path
              d={d}
              stroke="#34483A"
              strokeDasharray="6 8"
            />

            {/* Animated Route */}
            <path
              ref={(el) => {
                lines.current[i] = el;
              }}
              d={d}
              pathLength="1"
              stroke="#19FF66"
              strokeDasharray="1 1"
              style={{ strokeDashoffset: 1 }}
              strokeLinecap="butt"
            />

            {/* Route Arrow */}
            <path
              d={`M${endX - 7} ${endY - 8}L${endX} ${endY}L${
                endX + 7
              } ${endY - 8}`}
              stroke={reached > i ? "#19FF66" : "#34483A"}
              className="transition-[stroke] duration-300"
            />
          </g>
        ))}

        {/* Moving Electric Bolt */}
        <g
          ref={rider}
          style={{ opacity: 0 }}
          className="transition-opacity duration-200"
        >
          <circle
            r="17"
            fill="#19FF66"
            stroke="#101510"
            strokeWidth="2"
            className="drop-shadow-[0_0_8px_rgba(25,255,102,0.45)]"
          />

          <path
            d={BOLT}
            fill="#101510"
            transform="translate(-9.6 -9.6) scale(0.8)"
          />
        </g>
      </svg>

      {/* Reason Cards */}
      <ul className="m-0 list-none p-0 max-lg:flex max-lg:flex-col max-lg:gap-14">
        {REASONS.map(
          ({ title, tag, icon, text, Visual, place }, i) => {
            const current = active === i;
            const on = i <= reached || current;

            return (
              <li
                key={title}
                ref={(el) => {
                  cards.current[i] = el;
                }}
                onPointerEnter={() => setPointed(i)}
                onPointerLeave={() => setPointed(null)}
                className={`relative isolate flex min-h-[248px] gap-4 overflow-hidden rounded-[28px] border p-4 transition-[background-color,border-color,box-shadow] duration-500 motion-reduce:transition-none sm:gap-5 lg:w-[38%] ${place} ${
                  current
                    ? "border-[#19FF66]/50 bg-[#102719] shadow-[0_20px_55px_-24px_rgba(25,255,102,0.28)]"
                    : "border-[#28382E] bg-[#111813]"
                }`}
              >
                {/* Card Background Gradient */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(25,255,102,0.12)_0%,rgba(25,255,102,0.02)_60%,transparent_100%)] transition-opacity duration-500 ${
                    current ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Vertical Tag */}
                <div
                  className={`flex w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-500 motion-reduce:transition-none ${
                    current
                      ? "bg-[linear-gradient(180deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] text-black"
                      : "bg-[#202E25] text-neutral-300"
                  }`}
                >
                  <span className="rotate-180 whitespace-nowrap text-[15px] font-bold [writing-mode:vertical-rl]">
                    {tag}
                  </span>
                </div>

                {/* Card Content */}
                <div className="flex min-w-0 flex-1 flex-col py-1 pr-1">
                  <div className="flex items-center gap-3">
                    {/* Icon */}
                    <span
                      className={`flex size-11 shrink-0 items-center justify-center rounded-full transition-colors duration-500 motion-reduce:transition-none ${
                        current
                          ? "bg-[linear-gradient(135deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] text-black shadow-[0_0_20px_rgba(25,255,102,0.2)]"
                          : "bg-[#202E25] text-[#19FF66]"
                      }`}
                    >
                      <Icon path={icon} size={22} />
                    </span>

                    {/* Card Title */}
                    <h3 className="m-0 text-[clamp(21px,2vw,26px)] font-bold leading-tight tracking-[-0.02em] [font-stretch:106%]">
                      {title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="m-0 mb-5 mt-3 text-base leading-relaxed text-neutral-300">
                    {text}
                  </p>

                  {/* Animated Visual */}
                  <div className="mt-auto">
                    <Visual on={on} />
                  </div>
                </div>
              </li>
            );
          }
        )}
      </ul>
    </div>
  </div>
</section>
  );
}
