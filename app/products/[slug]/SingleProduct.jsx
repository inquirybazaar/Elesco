'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Archivo } from 'next/font/google';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, BatteryCharging, Bike, Gauge, House, KeyRound } from 'lucide-react';
import {  Route, IndianRupee } from "lucide-react";
import {
 
 
  ShieldCheck,
 
  Zap,
  
  Settings2,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], display: 'swap' });

// Facts come from www.elesco.co.in.
const PRICE = null; // Ex-showroom price in rupees, for example 95000. While it is null the page asks people to message for it.

// photo: null until there is a picture of that colour. The page then keeps the first one and says so.
const COLOURS = [
    { name: 'White and orange', swatch: 'linear-gradient(90deg,#f4f1ea 50%,#ee5a1b 50%)', photo: '/story/g-classic.webp' },
    { name: 'Black', swatch: '#0b0c10', photo: null },
    { name: 'Blue', swatch: '#2f8fa5', photo: null },
];
const BATTERIES = ['Graphene', 'Lead acid'];

// speed: how fast the city passes, in pixels a second. shift and lean: how the scooter sits on screen.
const MODES = [
    { name: 'Eco', text: 'Gentle power that makes each charge last longest.', speed: 150, shift: 4, lean: 0 },
    { name: 'City', text: 'Everyday pace for traffic, signals and short trips.', speed: 300, shift: 0, lean: 0 },
    { name: 'Sports', text: 'The strongest pull, for when the road opens up.', speed: 1000, shift: -5, lean: 1.6 },
    { name: 'Reverse', text: 'Backs you out of a tight parking spot.', speed: -110, shift: 8, lean: 0 },
    { name: 'Cruise', text: 'Holds a steady speed so your wrist can rest.', speed: 520, shift: 0, lean: 0 },
];

// at: where the part sits in the photo, in percent.
const PARTS = [
    { name: 'LED headlamp', text: 'Ringed by a daytime light, with light strips on the front panel.', at: [26, 23.5] },
    { name: 'Long seat with grab rail', text: 'Room for two, and a metal rail for the pillion to hold.', at: [67, 39] },
    { name: 'Flat footboard', text: 'Space for your feet, or a shopping bag.', at: [47, 63] },
    { name: 'Airbag-assisted suspension', text: 'Hydraulic suspension that softens broken roads.', at: [24, 61] },
    { name: 'Front disc brake', text: 'A drilled disc on a black alloy wheel.', at: [16, 73] },
];

const EXTRAS = [
    ['Keyless entry', 'Walk up and ride, with no key to turn.'],
    ['Anti-theft technology', 'Built in to help protect the scooter when it is parked.'],
    ['Side-stand sensor', 'A safety check for the stand before you set off.'],
    ['USB port', 'Charge your phone as you ride.'],
];

// Rows without a value stay off the page. Fill them in when the figures are confirmed.
const SPECS = [
    ['Top speed', '80 km/h'],
    ['Range', '140 km in Eco mode'],
    ['0 to 40 km/h', null],
    ['Motor power', null],
    ['Battery type', 'Graphene or lead acid'],
    ['Battery capacity', null],
    ['Charging', '70 to 80% in 4 hours'],
    ['Ride modes', 'Eco, City, Sports, Reverse and Cruise control'],
    ['Suspension', 'Airbag-assisted hydraulic'],
    ['Front brake', 'Disc'],
    ['Rescue reserve', '5 to 6 km'],
    ['Weight', null],
    ['Warranty', null],
].filter(([, value]) => value);

const MORE = [
    { name: 'Thunder Pro', src: '/scooters/thunder-pro.webp', width: 567, height: 712 },
    { name: 'Eroyal', src: '/scooters/eroyal.webp', width: 733, height: 631 },
    { name: 'Broch', src: '/scooters/broch.webp', width: 492, height: 666 },
    { name: 'Big Show', src: '/scooters/big-show.webp', width: 792, height: 570 },
];
const KEY_FEATURES = [
    {
        icon: KeyRound,
        title: "Keyless Entry",
    },
    {
        icon: Gauge,
        title: "5 Modes",
    },
    {
        icon: BatteryCharging,
        title: "Reserve Mode",
    },
    {
        icon: Bike,
        title: "Classic Design",
    },
];

// The Delhi skyline and the metro line, each a strip that repeats sideways.
const strip = (width, height, shapes) => ({
    backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${shapes}</svg>`)}")`,
    left: -width,
    right: -width,
});
const SKYLINE = strip(1200, 260, `<g fill="#12241a">
  <path d="M60 260 66 90h4l2-34h8l2 34h4l6 170ZM62 128h28v7H62ZM60 176h32v7H60Z"/>
  <path d="M150 260V150h64v110ZM222 260V120h52v140Z"/>
  <path d="M330 260v-74h14c2-44 26-62 52-66v-14h4v14c26 4 50 22 52 66h14v74Z"/>
  <path d="M520 260V166h40v94ZM566 260V136h58v124Z"/>
  <path d="M680 260V112h10v-12h20V88h60v12h20v12h10v148h-32v-70a28 28 0 0 0-56 0v70Z"/>
  <path d="M850 260V176h70v84ZM926 260v-108h44v108Z"/>
  <path d="M1010 260v-60h20c4-34 24-48 44-50v-12h4v12c20 2 40 16 44 50h20v60ZM1000 260V130h7v130ZM1145 260V130h7v130Z"/>
</g>`);
const METRO = strip(640, 150, `<g fill="#1b3626"><path d="M0 34h640v15H0Z"/><path d="M86 49h50l-12 16v85H98V65ZM406 49h50l-12 16v85h-26V65Z"/></g>
<g fill="#24502f"><circle cx="230" cy="98" r="27"/><circle cx="262" cy="110" r="20"/><path d="M228 110h5v40h-5ZM260 118h4v32h-4Z"/><circle cx="560" cy="100" r="25"/><path d="M558 110h5v40h-5Z"/></g>`);
const ROAD = strip(144, 6, '<path fill="#fff" d="M0 0h72v6H0Z"/>');

const WRAP = 'mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12';
const HEADING = 'm-0 text-balance text-[clamp(38px,4.2vw,56px)] font-extrabold leading-[1.02] tracking-[-0.04em] [font-stretch:110%]';
const FOCUS = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px]';
const ON_DARK = `${FOCUS} focus-visible:outline-white`;
const BUTTON = 'inline-flex min-h-14 items-center justify-center rounded-full px-7 text-center text-base font-bold no-underline transition-colors';
// Hidden until GSAP brings it in. Visible without scripts or with reduced motion.
const ENTERS = 'motion-safe:[@media(scripting:enabled)]:invisible';

/**
 * The complete G Classic product page.
 *
 * @param {string} whatsappNumber  country code and number, digits only
 * @param {string} phone           phone number as shown
 * @param {string} email           sales email address
 * @param {number} headerHeight    height in pixels of a fixed site header, or 0
 */
export default function SingleProduct({ whatsappNumber = '919910426104', phone = '+91 99104 26104', email = 'sales.elesco@gmail.com', headerHeight = 74 }) {
    const root = useRef(null);
    const partsPin = useRef(null); // the closer look, while scrolling drives it
    const speed = useRef(MODES[0].speed);
    const [colour, setColour] = useState(0);
    const [battery, setBattery] = useState(0);
    const [mode, setMode] = useState(0);
    const [part, setPart] = useState(-1); // -1 shows the whole scooter

    const KEY_FEATURES = [
        {
            icon: KeyRound,
            title: "Keyless Entry",
        },
        {
            icon: Gauge,
            title: "5 Modes",
        },
        {
            icon: BatteryCharging,
            title: "Reserve Mode",
        },
        {
            icon: Bike,
            title: "Classic Design",
        },
    ];

    useGSAP((context) => {
        const find = context.selector;
        gsap.matchMedia().add({ moves: '(prefers-reduced-motion: no-preference)', tall: '(min-height: 640px)' }, ({ conditions: { moves, tall } }) => {
            if (!moves) return undefined;

            gsap.timeline({ defaults: { ease: 'power3.out' } })
                .set('[data-enter]', { visibility: 'visible' })
                .from('[data-photo]', { clipPath: 'inset(0% 0% 100% 0% round 28px)', duration: 1, ease: 'power3.inOut', clearProps: 'clipPath' })
                .from('[data-buy] > *', { y: 26, autoAlpha: 0, duration: 0.6, stagger: 0.07 }, 0.25);

            // Numbers count up once.
            find('[data-count]').forEach((element) => {
                const count = { value: 0 };
                gsap.to(count, {
                    value: Number(element.dataset.count),
                    duration: 1.4,
                    ease: 'power2.out',
                    onUpdate: () => { element.textContent = Math.round(count.value); },
                    scrollTrigger: { trigger: element, start: 'top 92%', once: true },
                });
            });

            // Scrolling steps through the parts.
            if (tall) {
                const steps = PARTS.length + 1;
                partsPin.current = ScrollTrigger.create({
                    trigger: '[data-pin]',
                    start: `top top+=${headerHeight}`,
                    end: () => `+=${window.innerHeight * steps * 0.45}`,
                    pin: true,
                    onUpdate: ({ progress }) => setPart(Math.min(steps - 1, Math.floor(progress * steps)) - 1),
                });
            }

            // The city, the road and the front wheel move at the speed of the chosen mode.
            const scene = find('[data-scene]')[0];
            const layers = [['[data-skyline]', 0.12, 1200], ['[data-metro]', 0.38, 640], ['[data-road]', 1, 144]].map(([name, depth, width]) => ({ element: find(name)[0], depth, width }));
            const wheel = find('[data-wheel]')[0];
            const streaks = find('[data-streaks]')[0];
            let now = 0;
            let distance = 0;
            const drive = (time, delta) => {
                if (!ScrollTrigger.isInViewport(scene)) return;
                now += (speed.current - now) * Math.min(1, delta / 350);
                distance += (now * delta) / 1000;
                layers.forEach(({ element, depth, width }) => { element.style.transform = `translate3d(${(distance * depth) % width}px,0,0)`; });
                if (wheel) wheel.style.transform = `rotate(${-distance * 0.6}deg)`;
                streaks.style.opacity = Math.max(0, (now - 560) / 440);
            };
            gsap.ticker.add(drive);

            // The battery fills as it moves up the screen.
            gsap.fromTo('[data-charge]', { scaleX: 0.04 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '[data-battery]', start: 'top 88%', end: 'top 32%', scrub: 0.4 } });
            gsap.from('[data-charged]', { autoAlpha: 0, y: 10, duration: 0.4, scrollTrigger: { trigger: '[data-battery]', start: 'top 34%', toggleActions: 'play none none reverse' } });

            // The scooter gets home on its reserve.
            gsap.fromTo('[data-home]', { left: '100%', xPercent: -100 }, { left: '0%', xPercent: 0, ease: 'none', scrollTrigger: { trigger: '[data-home]', start: 'top 92%', end: 'top 38%', scrub: 0.5 } });

            // Rows and cards arrive one after another.
            find('[data-list]').forEach((list) => {
                gsap.from(list.children, { y: 34, autoAlpha: 0, duration: 0.6, ease: 'power3.out', stagger: 0.06, clearProps: 'all', scrollTrigger: { trigger: list, start: 'top 84%', once: true } });
            });

            document.fonts?.ready.then(() => ScrollTrigger.refresh());
            return () => {
                gsap.ticker.remove(drive);
                partsPin.current = null;
            };
        });
    }, { scope: root, dependencies: [headerHeight], revertOnUpdate: true });

    // The scooter moves up, drops back or leans with the mode.
    useGSAP(() => {
        speed.current = MODES[mode].speed;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        gsap.to('[data-rider]', { xPercent: MODES[mode].shift, rotation: MODES[mode].lean, duration: 1, ease: 'power2.out', overwrite: true });
    }, { scope: root, dependencies: [mode] });

    // A part's button scrolls to its step while the section is pinned. Otherwise it shows the part directly.
    const showPart = (i) => {
        const pin = partsPin.current;
        if (pin) window.scrollTo({ top: pin.start + ((i + 1.5) / (PARTS.length + 1)) * (pin.end - pin.start), behavior: 'smooth' });
        else setPart(i === part ? -1 : i);
    };

    const whatsapp = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello Elesco, please send me the price of the G Classic in ${COLOURS[colour].name.toLowerCase()} with a ${BATTERIES[battery].toLowerCase()} battery.`)}`;
    const shown = COLOURS[colour].photo ? COLOURS[colour] : COLOURS[0];
    const [x, y] = PARTS[part]?.at ?? [50, 50];
    const zoom = part < 0 ? 1 : 1.75;
    const pan = (at) => Math.max(-(zoom - 1) * 50, Math.min((zoom - 1) * 50, (50 - at) * zoom));

    return (
        <main ref={root} className={`${archivo.className} overflow-x-clip bg-[#050805] leading-normal text-white`}>
            {/* Choose and buy */}
            <section aria-labelledby="product-title" className={`${WRAP} pb-12 pt-5 lg:pb-16`}>
                <nav aria-label="Breadcrumb" className="text-[15px]">
                    <ol className="m-0 flex list-none gap-2 p-0">
                        <li><Link href="/" className={`inline-block py-2 text-neutral-300 underline underline-offset-4 ${ON_DARK}`}>Home</Link></li>
                        <li aria-hidden="true" className="py-2 text-neutral-400">/</li>
                        <li><Link href="/products" className={`inline-block py-2 text-neutral-300 underline underline-offset-4 ${ON_DARK}`}>Scooters</Link></li>
                        <li aria-hidden="true" className="py-2 text-neutral-400">/</li>
                        <li aria-current="page" className="py-2 text-neutral-300">G Classic</li>
                    </ol>
                </nav>

                <div data-enter className={`mt-3 grid items-center gap-x-14 gap-y-8 lg:grid-cols-2 ${ENTERS}`}>
                    <div data-photo className="relative aspect-square w-full overflow-hidden rounded-[28px] border border-solid border-[#19FF66]/20 bg-[radial-gradient(circle_at_50%_52%,rgba(25,255,102,0.42)_0%,rgba(98,232,36,0.14)_40%,transparent_68%),linear-gradient(145deg,#14241A_0%,#0D1710_100%)] max-lg:aspect-[5/4] lg:max-w-[calc(100svh-140px)] lg:rounded-[40px]">
                        <span aria-hidden="true" className="absolute inset-x-[14%] bottom-[13%] h-[7%] rounded-[50%]  max-lg:bottom-[6%]" />
                        {COLOURS.map(({ name, photo }) => photo && (
                            <Image  unoptimized key={name} src={photo} alt={photo === shown.photo ? `Elesco G Classic in ${name.toLowerCase()}` : ''} aria-hidden={photo !== shown.photo} fill sizes="(max-width: 1023px) 92vw, 680px" loading="eager" className={`object-contain p-[5%] transition-opacity duration-500 motion-reduce:transition-none ${photo === shown.photo ? '' : 'opacity-0'}`} />
                        ))}
                        {shown.name !== COLOURS[colour].name && <p className="absolute inset-x-4 top-4 m-0 text-center text-base font-bold lg:top-6">Photo shows {shown.name.toLowerCase()}</p>}
                    </div>

                    <div data-buy>
                        {/* Product Heading */}
                        <h1
                            id="product-title"
                            className="m-0 text-[clamp(48px,6.4vw,88px)] font-extrabold leading-[0.95] tracking-[-0.05em] [font-stretch:112%]"
                        >
                            G Classic
                        </h1>

                        {/* Description */}
                        <p className="m-0 mt-5 max-w-[44ch] text-lg leading-relaxed text-neutral-300">
                            A timeless classic design meets modern electric mobility
                            with convenient keyless entry, five versatile riding modes
                            and a dedicated reserve mode to help you get home with
                            confidence, even when the battery runs low.
                        </p>

                        {/* Key Features */}
                   <div className="mt-8 grid max-w-[580px] grid-cols-4 divide-x divide-white/15 border-y border-white/15 py-6">
  {KEY_FEATURES.map(({ icon: Icon, title }) => (
    <div
      key={title}
      className="group flex flex-col items-center justify-start gap-3 px-1 text-center sm:px-3"
    >
      {/* Gradient Icon Background */}
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-105 group-hover:brightness-110 sm:h-14 sm:w-14">
        <Icon
          strokeWidth={1.6}
          className="h-6 w-6 text-black transition-transform duration-300 group-hover:scale-110 sm:h-7 sm:w-7"
        />
      </div>

      {/* Feature Title */}
      <h3 className="m-0 text-[12px] font-semibold leading-[1.4] text-white transition-colors duration-300 group-hover:text-[#19FF66] sm:text-[15px]">
        {title}
      </h3>
    </div>
  ))}
</div>

                        {/* Price */}
                        {PRICE && (
                            <p className="m-0 mt-6 text-3xl font-extrabold tracking-[-0.03em]">
                                ₹{PRICE.toLocaleString("en-IN")}

                                <span className="mt-1 block text-base font-normal tracking-normal text-neutral-300">
                                    ex-showroom, Delhi
                                </span>
                            </p>
                        )}

                        {/* CTA Buttons */}
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href={whatsapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${BUTTON}  text-black bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] transition-all duration-300 hover:brightness-110 max-sm:w-full ${ON_DARK}`}
                            >
                                {PRICE ? "Book on WhatsApp" : "Get price on WhatsApp"}
                            </a>

                            <a
                                href={`tel:${phone.replace(/\s/g, "")}`}
                                className={`${BUTTON} border-2 border-solid border-[#19FF66]/60 text-[#19FF66] hover:border-[#19FF66] hover:bg-[#19FF66] hover:text-black max-sm:w-full ${ON_DARK}`}
                            >
                                Call us
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main figures */}
         <section
  aria-label="Main figures"
  className="bg-[linear-gradient(135deg,#050805_0%,#09150D_50%,#050805_100%)] py-12 sm:py-12"
>
  <div className={WRAP}>
    <dl className="m-0 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 ">
      {[
        {
          icon: Gauge,
          number: 80,
          unit: "km/h",
          label: "Top Speed",
          description:
            "Experience smooth acceleration and confident performance on every ride.",
        },
        {
          icon: Route,
          number: 140,
          unit: "km",
          label: "Range in Eco Mode",
          description:
            "Travel further on a single charge with efficient electric mobility.",
        },
        {
          icon: IndianRupee,
          number: null,
          unit: "10 to 15 Paise",
          label: "Per Kilometre",
          description:
            "Enjoy economical everyday commuting with lower running costs.",
        },
      ].map(({ icon: Icon, number, unit, label, description }) => (
        <div
          key={label}
          className="group relative flex flex-col items-start overflow-hidden border border-solid border-[#19FF66]/15 bg-[linear-gradient(145deg,#14241A_0%,#0D1710_100%)] p-7 text-left transition-all duration-500 hover:-translate-y-1 hover:border-[#19FF66]/50 md:p-6"
        >
          {/* Feature Heading */}
          <dt className="contents">

            {/* Green Outline Icon */}
            <span className="mb-6 inline-flex items-center justify-center text-[#19FF66] transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-110 group-hover:text-[#19FF66] group-hover:drop-shadow-[0_0_12px_rgba(25,255,102,0.5)]">
              <Icon
                strokeWidth={1.3}
                className="h-12 w-12 lg:h-[54px] lg:w-[54px]"
              />
            </span>

            {/* Label */}
            <span className="order-2 mt-2 text-[18px] font-semibold leading-tight text-white transition-colors duration-300 group-hover:text-[#19FF66] ">
              {label}
            </span>
          </dt>

          {/* Specification Value */}
          <dd className="order-1 m-0 text-[clamp(28px,2.8vw,42px)] font-bold leading-tight tracking-[-0.035em] text-white tabular-nums">
            {number !== null && (
              <>
                <span className="sr-only">{number}</span>
                <span aria-hidden="true" data-count={number}>
                  {number}
                </span>{" "}
              </>
            )}
            {unit}
          </dd>

          {/* Description */}
          <dd className="order-3 m-0 mt-4 max-w-[340px] text-[16px] font-normal leading-[1.7] text-[#B8B8B8] ]">
            {description}
          </dd>

          {/* Bottom Green Hover Line */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] transition-transform duration-500 group-hover:scale-x-100"
          />
        </div>
      ))}
    </dl>
  </div>
</section>

            {/* Ride modes: the buttons change the mode and the city speeds up or slows down. */}
            <section aria-labelledby="modes-title" style={{ '--header': `${headerHeight}px` }} className="bg-[radial-gradient(ellipse_55%_50%_at_50%_72%,rgba(25,255,102,0.2),transparent)] flex h-[clamp(620px,calc(100svh-var(--header)),900px)] flex-col overflow-hidden">
                <div className={`${WRAP} grid w-full shrink-0 gap-x-14 gap-y-5 pt-10 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:pt-14`}>
                    <div>
                        <h2 id="modes-title" className={HEADING}>Pick a mode and&nbsp;watch it go</h2>
                        <div role="group" aria-label="Ride mode" className="mt-6 flex flex-wrap gap-1 sm:gap-2">
                            {MODES.map(({ name }, i) => (
                                <button key={name} type="button" aria-pressed={i === mode} onClick={() => setMode(i)} className={`min-h-12 cursor-pointer rounded-full border-2 border-solid px-3 text-[15px] font-bold transition-colors sm:px-4 sm:text-base xl:px-5 ${i === mode ? 'border-transparent [background-origin:border-box] bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] text-black' : 'border-[#19FF66]/20 bg-[#0D1710] text-white hover:border-[#19FF66]'} ${ON_DARK}`}>{name}</button>
                            ))}
                        </div>
                    </div>
                    <p className="m-0 min-h-[3.2em] max-w-[34ch] text-xl leading-relaxed text-neutral-200"><strong className="text-[#19FF66]">{MODES[mode].name}.</strong> {MODES[mode].text}</p>
                </div>

                <div data-scene className="relative mt-4 min-h-0 flex-1 overflow-hidden [container-type:size]">
                    <div data-skyline aria-hidden="true" style={SKYLINE} className="absolute bottom-[72px] h-[260px] bg-bottom bg-repeat-x" />
                    <div data-metro aria-hidden="true" style={METRO} className="absolute bottom-[72px] h-[150px] bg-bottom bg-repeat-x" />
                    <div data-streaks aria-hidden="true" className="absolute inset-0 opacity-0">
                        {[[12, 30, 26], [58, 44, 34], [30, 58, 20], [72, 66, 24]].map(([left, top, width]) => <span key={left} style={{ left: `${left}%`, top: `${top}%`, width: `${width}%` }} className="absolute h-[3px] rounded-full bg-[linear-gradient(90deg,transparent,#19FF66)]" />)}
                    </div>
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[72px] bg-black">
                        <div data-road style={ROAD} className="absolute top-[44px] h-1.5 bg-repeat-x" />
                    </div>
                    <div className="absolute bottom-[34px] left-1/2 aspect-[1025/752] w-[min(86cqw,calc((100cqh-44px)*1.363),680px)] -translate-x-1/2">
                        <div data-rider className="relative size-full origin-[82%_92%]">
                            <span aria-hidden="true" className="absolute inset-x-[3%] -bottom-[1%] h-[7%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.95),transparent)]" />
                            <Image unoptimized src="/scooter-running.webp" alt="White and orange Elesco G Classic riding past the Delhi skyline" fill sizes="(max-width: 767px) 86vw, 680px" className="object-contain" />
                            {/* Spinning light on the front rim */}

                        </div>
                    </div>
                </div>
            </section>

            {/* Closer look: scrolling zooms from part to part. */}
            <section data-pin aria-labelledby="parts-title" style={{ '--header': `${headerHeight}px` }} className="flex min-h-[calc(100svh-var(--header))] items-center bg-[linear-gradient(135deg,#050805_0%,#09150D_50%,#050805_100%)] py-8">
                <div className={`${WRAP} grid w-full items-center gap-x-14 gap-y-4 lg:grid-cols-2`}>
                    <h2 id="parts-title" className={`${HEADING} lg:self-end`}>Take a closer look</h2>
                    <div className="relative mx-auto aspect-square w-[min(100%,40svh)] min-w-[230px] overflow-hidden rounded-[28px] border border-solid border-[#19FF66]/20 bg-[radial-gradient(circle_at_50%_50%,rgba(25,255,102,0.34),rgba(25,255,102,0.05)_70%),linear-gradient(145deg,#14241A_0%,#0D1710_100%)] lg:col-start-2 lg:rounded-[40px] lg:row-span-2 lg:row-start-1 lg:w-[min(100%,calc(100svh-var(--header)-96px))]">
                        <div style={{ transform: `translate(${pan(x)}%,${pan(y)}%) scale(${zoom})` }} className="absolute inset-0 transition-transform duration-700 ease-out motion-reduce:transition-none">
                            <Image unoptimized src="/story/g-classic.webp" alt="White and orange Elesco G Classic with its main parts numbered" fill sizes="(max-width: 1023px) 80vw, 1000px" className="object-contain p-[5%]" />
                            {PARTS.map(({ name, at }, i) => (
                                <span key={name} aria-hidden="true" style={{ left: `${at[0]}%`, top: `${at[1]}%`, transform: `translate(-50%,-50%) scale(${(i === part ? 1.25 : 1) / zoom})` }} className={`absolute flex size-9 items-center justify-center rounded-full border-2 border-solid border-white text-base font-bold transition-[transform,background-color,color] duration-700 motion-reduce:transition-none ${i === part ? 'bg-[#19FF66] text-black' : 'bg-[#14532b] text-white'}`}>{i + 1}</span>
                            ))}
                        </div>
                    </div>
                    <ol className="m-0 list-none p-0 lg:self-start">
                        {PARTS.map(({ name, text }, i) => (
                            <li key={name} className="border-0 border-t border-solid border-[#19FF66]/15 first:border-t-0">
                                <button type="button" aria-pressed={i === part} onClick={() => showPart(i)} className={`flex w-full cursor-pointer gap-4 rounded-2xl border-0 px-3 py-2.5 text-left text-white transition-colors lg:px-4 lg:py-4 ${i === part ? 'bg-[#102F1C]' : 'bg-transparent hover:bg-[#0D1F14]'} ${ON_DARK}`}>
                                    <span aria-hidden="true" className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[15px] font-bold transition-colors ${i === part ? 'bg-[#19FF66] text-black' : 'bg-[#14532b] text-white'}`}>{i + 1}</span>
                                    <span>
                                        <span className="block text-[17px] font-bold leading-7 lg:text-lg lg:leading-7">{name}</span>
                                        <span className={`text-base leading-snug text-neutral-300 lg:block ${i === part ? 'block' : 'hidden'}`}>{text}</span>
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

         {/* Charging: the battery fills with the scroll. */}
<section
  aria-labelledby="charge-title"
  className={`${WRAP} pt-16 lg:pt-24`}
>
  <div className="rounded-[28px] bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] px-6 py-10 text-black sm:px-10 lg:rounded-[40px] lg:p-16">
    
    <div className="grid items-end gap-x-14 gap-y-5 lg:grid-cols-[1.2fr_1fr]">
      <h2
        id="charge-title"
        className={`${HEADING} max-w-[12em]`}
      >
        Charge at home while you get on with your day
      </h2>

      <p className="m-0 max-w-[44ch] text-lg leading-relaxed">
        Four hours on charge takes the battery to between 70 and 80%.
        It works with graphene and lead-acid batteries.
      </p>
    </div>

    {/* Battery Animation */}
    <div
      data-battery
      aria-hidden="true"
      className="mt-10 flex items-center gap-2 lg:mt-12"
    >
      <div className="relative h-[clamp(96px,14vw,184px)] flex-1 rounded-2xl border-[6px] border-solid border-black p-2 lg:rounded-[22px]">
        <div
          data-charge
          className="h-full w-3/4 origin-left rounded-lg bg-black"
        />
      </div>

      <span className="h-14 w-3 rounded-r-lg bg-black lg:h-20 lg:w-4" />
    </div>

    {/* Charging Information */}
    <div className="mt-4 flex w-[78%] justify-between gap-4 text-base font-bold sm:text-lg">
      <span className="whitespace-nowrap">
        Plugged in
      </span>

      <span data-charged className="text-right">
        70 to 80% after 4 hours
      </span>
    </div>

  </div>
</section>

            {/* Reserve and everyday features */}
          <section
  aria-labelledby="reserve-title"
  className="relative overflow-hidden bg-[linear-gradient(135deg,#050805_0%,#09150D_50%,#050805_100%)] py-14 md:py-12"
>
  <div
    className={`${WRAP} grid items-stretch gap-8 lg:grid-cols-2 lg:gap-0`}
  >
    {/* ====================================== */}
    {/* LEFT SIDE - RESERVE FEATURE */}
    {/* ====================================== */}

    <div className="relative isolate flex flex-col justify-center overflow-hidden bg-[#09150D] px-6 py-10  sm:px-10 lg:px-14 md:py-12">

      {/* Background Gradient */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(
              ellipse at 0% 100%,
              rgba(25, 255, 102, 0.22) 0%,
              transparent 65%
            ),
            linear-gradient(
              135deg,
              #14241A 0%,
              #0D1710 55%,
              #050805 100%
            )
          `,
        }}
      />

      {/* Background Green Circle */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[380px] w-[380px] rounded-full bg-[#19FF66]/[0.05]"
      />

      {/* Background Battery Icon */}

      <BatteryCharging
        aria-hidden="true"
        strokeWidth={0.7}
        className="pointer-events-none absolute -right-12 top-8 -z-10 h-[280px] w-[280px] -rotate-12 text-white/[0.035]"
      />

      {/* Subtitle */}

      <div className="mb-5 flex items-center gap-3">
        <Zap
          size={21}
          strokeWidth={1.8}
          className="text-[#19FF66]"
        />

        <span className="bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] bg-clip-text text-[16px] font-semibold text-transparent lg:text-[18px]">
          One-Touch Rescue
        </span>
      </div>

      {/* Main Heading */}

      <h2
        id="reserve-title"
        className="m-0 font-bold"
      >
        <span className="block w-fit whitespace-nowrap bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] bg-clip-text text-[clamp(68px,7vw,110px)] font-extrabold leading-[1] tracking-[-0.055em] text-transparent">
          5–6 km
        </span>

        <span className="mt-5 block max-w-[520px] text-[clamp(28px,2.6vw,42px)] font-bold leading-[1.2] tracking-[-0.035em] text-white">
          Kept in Reserve for the Ride Home
        </span>
      </h2>

      {/* Description */}

      <p className="m-0 mt-5 max-w-[500px] text-[16px] leading-[1.8] text-[#B8B8B8] lg:text-[18px]">
        Press the one-touch rescue button and the G Classic
        switches to its reserve, giving you additional range
        to reach home or a nearby charging station.
      </p>

      {/* ====================================== */}
      {/* SCOOTER RUNNING ANIMATION */}
      {/* ====================================== */}

      <div
        aria-hidden="true"
        className="relative mt-10 max-w-[560px] lg:mt-14"
      >
        <div className="flex items-end gap-4">

          {/* Home Icon */}

          <House
            size={56}
            strokeWidth={1.4}
            className="shrink-0 text-[#19FF66] drop-shadow-[0_0_10px_rgba(25,255,102,0.3)]"
          />

          {/* Running Scooter */}

          <div className="relative h-[90px] min-w-0 flex-1">
            <Image
              unoptimized
              data-home
              src="/scooter-running.webp"
              alt=""
              width={1025}
              height={752}
              sizes="115px"
              className="absolute bottom-0 left-0 h-auto w-[105px] object-contain sm:w-[115px]"
            />
          </div>
        </div>

        {/* Green Road Line */}

        <div className="relative mt-1 h-[3px] w-full overflow-hidden rounded-full bg-[#14532b]">
          <div className="absolute inset-0 bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)]" />

          {/* Running Light */}

          <div className="reserve-running-light absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white to-transparent" />
        </div>

        {/* Road Glow */}

        <div className="mt-1 h-[5px] w-full bg-[#19FF66]/30 blur-[6px]" />
      </div>
    </div>

    {/* ====================================== */}
    {/* RIGHT SIDE - FEATURE CARDS */}
    {/* ====================================== */}

    <dl
      data-list
      className="m-0 grid grid-cols-1 gap-px overflow-hidden bg-[#19FF66]/15 sm:grid-cols-2"
    >
      {EXTRAS.map(([name, text], index) => {
        const icons = [
          ShieldCheck,
          Gauge,
          KeyRound,
          BatteryCharging,
          Zap,
          Settings2,
        ];

        const Icon = icons[index % icons.length];

        return (
          <div
            key={name}
            className="group relative isolate flex min-h-[230px] flex-col justify-center overflow-hidden bg-[#0B140E] p-7 transition-colors duration-500 hover:bg-[#0F2016] sm:p-8 lg:min-h-[260px] lg:p-9"
          >
            {/* Green Hover Background */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_100%,rgba(25,255,102,0.16),transparent_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />

            {/* Green Glowing Left Border */}

            <span
              aria-hidden="true"
              className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-[#19FF66] opacity-0 shadow-[0_0_12px_2px_rgba(25,255,102,0.65)] transition-all duration-500 group-hover:scale-y-100 group-hover:opacity-100"
            />

            {/* Large Background Number */}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-5 top-4 select-none text-[52px] font-extrabold leading-none tracking-[-0.05em] text-white/[0.045] transition-colors duration-500 group-hover:text-[#19FF66]/10 lg:text-[66px]"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            {/* Feature Icon and Title */}

            <dt className="relative z-10">

              <span className="mb-6 inline-flex items-center justify-center text-[#19FF66] transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-110 group-hover:text-[#19FF66] group-hover:drop-shadow-[0_0_12px_rgba(25,255,102,0.45)]">
                <Icon
                  size={48}
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
              </span>

              <span className="block text-[21px] font-bold leading-[1.3] tracking-[-0.025em] text-white transition-colors duration-300 group-hover:text-[#19FF66] lg:text-[24px]">
                {name}
              </span>
            </dt>

            {/* Feature Description */}

            <dd className="relative z-10 m-0 mt-3 text-[15px] leading-[1.7] text-[#B8B8B8] lg:text-[17px]">
              {text}
            </dd>

            {/* Bottom Animated Border */}

            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] transition-transform duration-500 group-hover:scale-x-100"
            />
          </div>
        );
      })}
    </dl>
  </div>

  {/* ====================================== */}
  {/* GREEN RUNNING LIGHT ANIMATION */}
  {/* ====================================== */}

  <style jsx>{`
    .reserve-running-light {
      animation: reserveLight 2.5s linear infinite;
      box-shadow: 0 0 12px rgba(105, 255, 80, 0.8);
    }

    @keyframes reserveLight {
      0% {
        transform: translateX(350%);
      }

      100% {
        transform: translateX(-110%);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .reserve-running-light {
        animation: none;
      }
    }
  `}</style>
</section>

         {/* ====================================== */}
{/* SPECIFICATIONS SECTION */}
{/* ====================================== */}

<section
  aria-labelledby="specs-title"
  className="relative overflow-hidden bg-[linear-gradient(135deg,#050805_0%,#09150D_50%,#050805_100%)] py-14 md:py-12"
>
  <div className={WRAP}>

    {/* Section Heading */}
    <div className="mb-10 text-center lg:mb-14">
      <span className="inline-block bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] bg-clip-text text-[15px] font-semibold text-transparent lg:text-[17px]">
        Technical Details
      </span>

      <h2
        id="specs-title"
        className="m-0 mt-3 text-[clamp(34px,3.5vw,52px)] font-bold leading-[1.15] tracking-[-0.035em] text-white"
      >
        Product Specifications
      </h2>

      <p className="mx-auto mb-0 mt-4 max-w-[620px] text-[15px] leading-[1.7] text-[#B8B8B8] lg:text-[17px]">
        Explore the technical specifications, performance
        and features of the Elesco G Classic electric scooter.
      </p>
    </div>

    {/* Specifications Table */}
    <div className="relative overflow-hidden border border-[#19FF66]/20">

      {/* Top Gradient Line */}
      <div className="h-[3px] w-full bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)]" />

      {/* Table Header */}
      <div className="grid grid-cols-[1fr_1fr] border-b border-white/10 bg-[#102219] md:grid-cols-[2fr_3fr]">
        <div className="border-r border-white/10 px-4 py-5 sm:px-8 lg:px-10 lg:py-6">
          <span className="text-[16px] font-bold text-[#19FF66] lg:text-[21px]">
            Specifications
          </span>
        </div>

        <div className="px-4 py-5 sm:px-8 lg:px-10 lg:py-6">
          <span className="text-[16px] font-bold text-[#19FF66] lg:text-[21px]">
            Details
          </span>
        </div>
      </div>

      {/* Table Rows */}
      <dl data-list className="m-0">
        {SPECS.map(([name, value]) => (
          <div
            key={name}
            className="group relative grid grid-cols-[1fr_1fr] border-b border-white/[0.08] transition-colors duration-300 last:border-b-0 odd:bg-[#0D1710] even:bg-[#0A120D] hover:!bg-[#12301D] md:grid-cols-[2fr_3fr]"
          >
            {/* Green Hover Border */}
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 h-full w-[2px] origin-center scale-y-0 bg-[#19FF66] shadow-[0_0_10px_rgba(25,255,102,0.7)] transition-transform duration-300 group-hover:scale-y-100"
            />

            {/* Specification Name */}
            <dt className="flex min-w-0 items-center gap-3 border-r border-white/10 px-4 py-5 sm:px-8 lg:px-10 lg:py-6">

              {/* Green Indicator */}
              <span
                aria-hidden="true"
                className="hidden h-[7px] w-[7px] shrink-0 rounded-full bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] transition-all duration-300 group-hover:scale-125 group-hover:shadow-[0_0_10px_rgba(98,232,36,0.8)] sm:block"
              />

              <span className="text-[14px] font-medium leading-[1.5] text-[#C5C5C5] transition-colors duration-300 group-hover:text-white sm:text-[16px] lg:text-[18px]">
                {name}
              </span>
            </dt>

            {/* Specification Value */}
            <dd className="m-0 flex min-w-0 items-center px-4 py-5 text-[14px] font-semibold leading-[1.5] text-white transition-colors duration-300 group-hover:text-[#19FF66] sm:px-8 sm:text-[16px] lg:px-10 lg:py-6 lg:text-[18px]">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </div>
</section>

            {/* Other models */}
       <section
  aria-labelledby="more-title"
  className="w-full overflow-hidden bg-[#050805] py-12 md:py-0"
>
  <div className="mx-auto grid max-w-[1920px] grid-cols-1 lg:grid-cols-2">

    {/* ====================================== */}
    {/* LEFT SIDE BANNER */}
    {/* ====================================== */}

    <div className="group relative isolate flex min-h-[420px] items-center overflow-hidden sm:min-h-[500px] lg:min-h-[590px]">

      {/* Background Image */}
      <Image
        src="/elesco/4.webp"
        alt="Elesco Electric Scooter"
        fill
        unoptimized
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover object-[35%_center] transition-transform duration-[1500ms] ease-out group-hover:scale-105"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Green Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(
              35deg,
              rgba(10, 160, 65, 0.7) 0%,
              rgba(8, 90, 40, 0.40) 28%,
              rgba(0, 30, 30, 0.18) 60%,
              rgba(0, 0, 0, 0.25) 100%
            )
          `,
        }}
      />

      {/* Bottom Green Glow */}
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#19FF66]/15 blur-[130px]" />

      {/* Content */}
      <div className="relative z-10 w-full px-6 py-14 sm:px-12 md:px-16 lg:pl-[12%] lg:pr-10 xl:pl-[17%]">

        {/* Subtitle */}
        <span className="inline-block bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] bg-clip-text text-[16px] font-semibold text-transparent lg:text-[20px]">
          Ride Now
        </span>

        {/* Heading */}
        <h2
          id="more-title"
          className="m-0 mt-4 max-w-[650px] text-balance text-[34px] font-bold leading-[1.3] tracking-[-0.025em] text-white sm:text-[42px] lg:text-[44px] xl:text-[50px]"
        >
          Book Your E-Scooter Ride
          <br className="hidden xl:block" />
          {" "}In Just A Few Clicks!
        </h2>

        {/* Description */}
        <p className="m-0 mt-5 max-w-[540px] text-[16px] font-normal leading-[1.7] text-white/90 md:text-[18px] xl:text-[20px]">
          Discover the complete range of Elesco electric
          scooters and find the perfect ride for your
          everyday journeys.
        </p>

        {/* CTA Button */}
        <div className="mt-10 lg:mt-16">
          <Link
            href="/contact"
            className="inline-flex min-h-[54px] items-center justify-center rounded-full bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] px-10 py-4 text-[16px] font-semibold text-black no-underline transition-all duration-300 hover:-translate-y-1 hover:brightness-110 lg:min-h-[58px] lg:px-12 lg:text-[18px]"
          >
            Book Today
          </Link>
        </div>
      </div>
    </div>

    {/* ====================================== */}
    {/* RIGHT SIDE SCOOTER GRID */}
    {/* ====================================== */}

    <ul
      data-list
      role="list"
      className={`m-0 grid list-none gap-px bg-[#19FF66]/15 p-0 ${
        MORE.length <= 4
          ? "grid-cols-2"
          : "grid-cols-2 sm:grid-cols-3"
      }`}
    >
      {MORE.map(({ name, src, href }) => (
        <li
          key={name}
          className="relative min-h-[160px] overflow-hidden bg-[#0B140E] sm:min-h-[200px] lg:min-h-[195px]"
        >
          <Link
            href={href || "/products"}
            className={`group relative flex h-full min-h-[160px] w-full items-center justify-center overflow-hidden bg-[#0B140E] text-white no-underline sm:min-h-[200px] ${ON_DARK}`}
          >
            {/* Hover Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,#1f7a38_0%,#10351c_50%,#050805_100%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100" />

            {/* Scooter Image */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100 max-lg:opacity-40">
              <Image
                unoptimized
                src={src}
                alt={name}
                fill
                draggable={false}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="scale-90 object-contain p-3 transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none sm:p-5"
              />
            </div>

            {/* Dark Image Overlay */}
            <div className="absolute inset-0 bg-black/45 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />

            {/* Subtle Green Bottom Glow */}
            <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-[#19FF66]/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            {/* Scooter Name */}
            <div className="relative z-10 flex flex-col items-center justify-center px-3 text-center">
              <span className="text-[21px] font-extrabold leading-tight tracking-[-0.035em] text-white transition-all duration-500 group-hover:scale-105 sm:text-[28px] lg:text-[30px] xl:text-[38px]">
                {name}
              </span>
            </div>

            {/* Animated Bottom Green Line */}
            <span className="absolute inset-x-0 bottom-0 z-10 h-[2px] origin-left scale-x-0 bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] transition-transform duration-500 group-hover:scale-x-100" />
          </Link>
        </li>
      ))}
    </ul>
  </div>
</section>

            {/* Last step */}
            <section aria-labelledby="price-title" className={`${WRAP} pb-16 md:py-12`}>
                <div className="flex flex-col gap-8 rounded-[28px] border border-solid border-[#19FF66]/20 bg-[radial-gradient(ellipse_60%_120%_at_100%_0%,rgba(25,255,102,0.32),transparent),linear-gradient(135deg,#102219_0%,#0D1710_100%)] px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:rounded-[40px] lg:p-16">
                    <h2 id="price-title" className={`${HEADING} max-w-[11em]`}>Get the G Classic price for your city</h2>
                    <div className="flex shrink-0 flex-wrap gap-3">
                        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`${BUTTON} bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] text-black hover:brightness-110 max-sm:w-full ${ON_DARK}`}>Get price on WhatsApp</a>
                        <a href={`mailto:${email}`} className={`${BUTTON} border-2 border-solid border-[#19FF66]/60 bg-[#050805] text-[#19FF66] hover:border-[#19FF66] hover:bg-[#19FF66] hover:text-black max-sm:w-full ${ON_DARK}`}>Email us</a>
                    </div>
                </div>
            </section>
        </main>
    );
}
