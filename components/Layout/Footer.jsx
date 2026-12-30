'use client';

import { useEffect, useRef, useState } from 'react';
import { Archivo } from 'next/font/google';

// Theme: black, #8DC63F and #34cf3a.
const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], display: 'swap' });

const EXPLORE = [
  { label: 'Scooters', href: '#range' },
  { label: 'Savings calculator', href: '#savings' },
  { label: 'About us', href: 'https://www.elesco.co.in/company-profile.html' },
];

const SOCIAL = [
  { label: 'Instagram', href: 'https://www.instagram.com/elesco.co.in/' },
  { label: 'Facebook', href: 'https://www.facebook.com/elescoev' },
  { label: 'YouTube', href: 'https://www.youtube.com/@ElescoEVehicle' },
];

// The Elesco logo letters as clean shapes. Each one is 106 wide and 170 high.
const E = 'M26 0H106V43H43V63H90L72 85 90 107H43V127H106V170H26Q0 170 0 144V26Q0 0 26 0ZM106 63V107L83 85Z';
const L = 'M0 0H43V127H90L72 148.5 90 170H26Q0 170 0 144ZM106 127V170L83 148.5Z';
const S = 'M26 0H90L72 21.5 90 43H43V63H80Q106 63 106 89V144Q106 170 80 170H0V127H63V107H26Q0 107 0 81V26Q0 0 26 0ZM106 0V43L83 21.5Z';
const C = 'M26 0H90L72 21.5 90 43H43V127H106V170H26Q0 170 0 144V26Q0 0 26 0ZM106 0V43L83 21.5Z';
const O = 'M26 0H80Q106 0 106 26V144Q106 170 80 170H26Q0 170 0 144V26Q0 0 26 0ZM43 43V127H63V43Z';
const LETTER_STEP = 122;

// Where the arrow and the edge that uncovers the letters sit when closed and open.
const ARROW = { closed: 122, open: 732 };
const EDGE = { closed: 70, open: 728 };
const DURATION = 950;
// How much of the green panel must be showing before the name opens, and closes again.
const OPEN_AT = 0.7;
const CLOSE_AT = 0.6;

const between = ({ closed, open }, amount) => closed + (open - closed) * amount;
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

const FOCUS = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white';
const LINK = `inline-flex min-h-10 items-center rounded text-base text-neutral-300 no-underline transition-colors hover:text-[#34cf3a] ${FOCUS}`;

/** The Elesco name. The arrow drives to the right and uncovers the letters behind it. */
function Wordmark({ open }) {
  const arrow = useRef(null);
  const edge = useRef(null);
  const time = useRef(0);

  useEffect(() => {
    const target = open ? 1 : 0;
    const draw = () => {
      const lead = ease(time.current);
      arrow.current.setAttribute('transform', `translate(${between(ARROW, lead)} 0)`);
      // The letters follow a little behind the arrow on the way out and hide first on the way back.
      edge.current.setAttribute('transform', `translate(${between(EDGE, lead ** 1.35)} 0)`);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      time.current = 1;
      draw();
      return undefined;
    }

    let last;
    let frame = requestAnimationFrame(function run(now) {
      const passed = (now - (last ?? now)) / DURATION;
      last = now;
      time.current = open ? Math.min(target, time.current + passed) : Math.max(target, time.current - passed);
      draw();
      if (time.current !== target) frame = requestAnimationFrame(run);
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);

  return (
    <svg role="img" aria-label="Elesco" viewBox="0 0 1048 170" fill="currentColor" fillRule="evenodd" className="block h-auto w-full">
      <defs>
        <clipPath id="elesco-name-edge">
          <path ref={edge} transform={`translate(${EDGE.closed} 0)`} d="M-1000 -2H0L46 85 0 172H-1000Z" />
        </clipPath>
      </defs>
      <g transform="translate(24.2 0) skewX(-8.1)">
        <path d={E} />
        <g clipPath="url(#elesco-name-edge)">
          {[L, E, S, C, O].map((letter, i) => (
            <path key={i} d={letter} transform={`translate(${LETTER_STEP * (i + 1)} 0)`} />
          ))}
        </g>
        <path ref={arrow} transform={`translate(${ARROW.closed} 0)`} d="M0 0H46L92 85 46 170H0L46 85Z" />
      </g>
    </svg>
  );
}

function Column({ title, children, className = '' }) {
  return (
    <div className={className}>
      <h2 className="m-0 mb-1 text-base font-bold text-white">{title}</h2>
      {children}
    </div>
  );
}

function LinkList({ links }) {
  return (
    <ul className="m-0 list-none p-0">
      {links.map(({ label, href }) => (
        <li key={label}>
          <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} className={LINK}>{label}</a>
        </li>
      ))}
    </ul>
  );
}

/**
 * Footer. The links slide up off a green panel, then the Elesco name opens.
 *
 * @param {number} year            copyright year, read on the server
 * @param {string} whatsappNumber  country code and number, digits only
 * @param {string} phone           phone number as shown
 * @param {string} email           sales email address
 */
export default function Footer({ year, whatsappNumber = '919910426104', phone = '+91 99104 26104', email = 'sales.elesco@gmail.com' }) {
  const [open, setOpen] = useState(false);
  const footer = useRef(null);
  const panel = useRef(null);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const covered = footer.current.getBoundingClientRect().bottom - window.innerHeight;
      const showing = 1 - covered / panel.current.offsetHeight;
      setOpen((was) => showing > (was ? CLOSE_AT : OPEN_AT));
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);

  const whatsapp = (text) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

  const askNearest = (event) => {
    event.preventDefault();
    const city = new FormData(event.currentTarget).get('city').trim();
    if (city) window.open(whatsapp(`Hello Elesco, I am in ${city}. Where can I see your scooters near me?`), '_blank', 'noopener,noreferrer');
  };

  return (
    <footer ref={footer} id="contact" className={`${archivo.className} relative bg-[#34cf3a] leading-normal`}>
      <div className="relative z-10 bg-black text-white">
        <div className="px-5 pb-5 md:pb-2 pt-14 sm:px-8 md:px-12 md:pt-10">
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-4 xl:grid-cols-[1fr_0.8fr_1.5fr_1.3fr_1.8fr]">
            <Column title="Explore"><LinkList links={EXPLORE} /></Column>
            <Column title="Follow us"><LinkList links={SOCIAL} /></Column>
            <Column title="Visit us" className="max-sm:col-span-2">
              <address className="mt-2.5 max-w-[270px] text-base not-italic leading-relaxed text-neutral-300">
                Khasra No. 85, near Ganga International School, Hiran Kudna, Mundka, New Delhi 110041
              </address>
              <a href="https://www.google.com/maps/search/?api=1&query=Elesco%20Khasra%20No%2085%20Hiran%20Kudna%20Mundka%20New%20Delhi%20110041" target="_blank" rel="noopener noreferrer" className={`${LINK} mt-1 font-semibold !text-[#8DC63F] hover:!text-[#34cf3a]`}>
                Open in Maps
              </a>
            </Column>
            <Column title="Get in touch" className="max-sm:col-span-2">
              <LinkList
                links={[
                  { label: phone, href: `tel:${phone.replace(/\s/g, '')}` },
                  { label: email, href: `mailto:${email}` },
                  { label: 'Chat on WhatsApp', href: whatsapp('Hello Elesco, I have a question.') },
                ]}
              />
            </Column>
            <Column title="See one near you" className="col-span-2 lg:col-span-4 xl:col-span-1">
              <p className="m-0 mt-2.5 max-w-[420px] text-base leading-relaxed text-neutral-300">Tell us your city and we will reply on WhatsApp with where to go.</p>
              <form onSubmit={askNearest} className="mt-3 max-w-[420px]">
               <button type="submit" className={`mt-5 md:mt-2 min-h-10 cursor-pointer rounded-lg border-0 bg-[#8DC63F] px-5 text-base font-bold text-black transition-colors hover:bg-[#34cf3a] ${FOCUS}`}>
                  Ask on WhatsApp
                </button>
                
               
              </form>
            </Column>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-1 md:mt-10">
            <p className="m-0 text-[15px] text-neutral-400">© {year} Elesco. All rights reserved.</p>
            <div className="flex flex-wrap gap-x-7">
              <a href={whatsapp('Hello Elesco, I want to become a dealer.')} target="_blank" rel="noopener noreferrer" className={LINK}>Become a dealer</a>
              <a href="#top" className={LINK}>Back to top</a>
            </div>
          </div>
        </div>
      </div>

      {/* Pinned to the bottom of the screen, so the black links slide up and uncover it. */}
      <div ref={panel} className="sticky bottom-0 z-0 flex min-h-[clamp(270px,32vh,400px)] flex-col justify-end gap-5 overflow-hidden bg-[#34cf3a] px-5 pb-6 pt-6 text-black sm:px-8 md:min-h-[clamp(200px,50vh,480px)] md:px-12 md:pb-5 md:pt-2">
        <p className="m-0 text-[clamp(32px,5vw,46px)] font-normal leading-[1.05] tracking-[-0.03em] [font-stretch:104%]">Made in Delhi <span className="block">since 2007</span></p>
        <Wordmark open={open} />
      </div>
    </footer>
  );
}
