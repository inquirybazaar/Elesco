'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Archivo } from 'next/font/google';

// Theme: black, #8DC63F and #34cf3a.
const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], display: 'swap' });

const BATTERIES = ['Graphene', 'Lead acid'];
const EVERYDAY = [['Running cost', '10 to 15 paise per km'], ['Charging', 'At home']];

// Set `price` to a number in rupees to show it. While it is null the card says "Get price".
const PRODUCTS = [
  {
    name: 'G Classic', group: 'scooter', short: '80 km/h, 140 km range', price: null,
    src: '/scooter-running.webp', width: 1025, height: 752,
    text: 'A classic shape with keyless entry, five ride modes and a reserve that gets you home.',
    colours: [
      { name: 'White and orange', swatch: 'linear-gradient(90deg,#F4F1EA 50%,#EE5A1B 50%)', photo: '/scooters/g-classic-white.webp' },
      { name: 'Blue', swatch: '#2F8FA5', photo: '/scooters/g-classic-blue.webp' },
      { name: 'Black', swatch: '#0B0C10', photo: '/scooters/g-classic-black.webp' },
    ],
    specs: [
      ['Top speed', '80 km/h'],
      ['Range', '140 km in Eco mode'],
      ['Charging', '70 to 80% in 4 hours'],
      ['Ride modes', 'Eco, City, Sports, Reverse, Cruise'],
      ['Rescue reserve', '5 to 6 km'],
    ],
  },
  { name: 'Thunder Pro', group: 'scooter', short: 'Maroon', price: null, src: '/scooter-running.webp', width: 567, height: 712, text: 'A rounded retro scooter in deep maroon.', specs: EVERYDAY },
  { name: 'Thunder', group: 'scooter', short: 'Navy', price: null, src: '/scooter-running.webp', width: 383, height: 671, text: 'A sharp-fronted scooter in navy.', specs: EVERYDAY },
  { name: 'Eroyal', group: 'scooter', short: 'Red', price: null, src: '/scooter-running.webp', width: 733, height: 631, text: 'A full-size commuter in red with a long seat.', specs: EVERYDAY },
  { name: 'Eroyal Pro', group: 'scooter', short: 'Grey', price: null, src: '/scooter-running.webp', width: 522, height: 637, text: 'The Eroyal shape in grey with gold striping.', specs: EVERYDAY },
  { name: 'Broch', group: 'scooter', short: 'Orange', price: null, src: '/scooter-running.webp', width: 492, height: 666, text: 'A sporty scooter in bright orange and black.', specs: EVERYDAY },
  { name: 'Craze', group: 'scooter', short: 'Dark blue', price: null, src: '/scooter-running.webp', width: 622, height: 634, text: 'Dark blue bodywork with red accents.', specs: EVERYDAY },
  { name: 'Aqua', group: 'scooter', short: 'Brown', price: null, src: '/scooter-running.webp', width: 535, height: 634, text: 'A clean-lined scooter in brown with a matching seat.', specs: EVERYDAY },
  { name: 'Classic', group: 'scooter', short: 'Pale blue', price: null, src: '/scooter-running.webp', width: 542, height: 626, text: 'A light two-tone scooter in pale blue and black.', specs: EVERYDAY },
  { name: 'Etorq', group: 'scooter', short: 'Black', price: null, src: '/scooter-running.webp', width: 651, height: 666, text: 'An all-black scooter with an angular front.', specs: EVERYDAY },
  {
    name: 'Big Show', group: 'scooter', short: '1.5 hour fast charge', price: null, src: '/scooter-running.webp', width: 792, height: 570,
    text: 'Front basket and a long load deck, made for carrying more.',
    specs: [['Fast charge', '1.5 hours'], ['Warranty', '5 years'], ['Running cost', '10 to 15 paise per km']],
  },
  { name: 'E-Rickshaw ER1', group: 'rto', short: 'Passenger', price: null, src: '/scooter-running.webp', width: 502, height: 648, text: 'A covered passenger e-rickshaw with a roof rack.', specs: [['Use', 'Passengers'], ['Colour', 'Red']] },
  { name: 'E-Loader CE1', group: 'rto', short: 'Cargo', price: null, src: '/scooter-running.webp', width: 638, height: 682, text: 'A covered cab in front and an open cargo bed behind.', specs: [['Use', 'Cargo'], ['Colour', 'Blue']] },
  { name: 'Elesco V1', group: 'rto', short: 'Grey', price: null, src: '/scooter-running.webp', width: 631, height: 721, text: 'An RTO model scooter in grey with twin mirrors.', specs: [['Use', 'Daily riding'], ['Colour', 'Grey']] },
  { name: 'Elesco V2', group: 'rto', short: 'Dark grey', price: null, src: '/scooter-running.webp', width: 644, height: 687, text: 'An RTO model scooter in dark grey with twin mirrors.', specs: [['Use', 'Daily riding'], ['Colour', 'Dark grey']] },
];

const GROUPS = [
  { key: 'scooter', label: 'Scooters', single: 'Scooter' },
  { key: 'rto', label: 'RTO models', single: 'RTO model' },
];

const ARROW_LEFT = 'M19 12H5M11 6l-6 6 6 6';
const ARROW_RIGHT = 'M5 12h14M13 6l6 6-6 6';
const FOCUS = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px]';
const ON_DARK = `${FOCUS} focus-visible:outline-white`;
const ON_LIGHT = `${FOCUS} focus-visible:outline-black`;

const priceText = (price) => (price ? `₹${price.toLocaleString('en-IN')}` : 'Get price');
const groupName = (key) => GROUPS.find((group) => group.key === key).single;

function RoundButton({ label, path, className, ...props }) {
  return (
    <button type="button" aria-label={label} className={`flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 transition-colors ${className}`} {...props}>
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
    </button>
  );
}

function ProductCard({ product, onOpen }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onOpen}
      className={`group relative flex h-[216px] w-full cursor-pointer flex-col overflow-hidden rounded-[24px] border-0 bg-white p-5 text-left sm:p-6 text-black ${ON_DARK}`}
    >
      <span className="text-sm text-neutral-600">{groupName(product.group)}</span>
      <span className="relative z-[1] mt-1 max-w-[60%] text-[23px] sm:text-[25px] font-bold leading-[1.1] tracking-[-0.02em] [font-stretch:106%]">{product.name}</span>
      <span className="relative z-[1] mt-auto max-w-[42%] text-[15px] leading-snug text-neutral-600">{product.short}</span>
      <span className="relative z-[1] mt-1.5 text-lg font-bold underline sm:text-xl decoration-[#34cf3a] decoration-[3px] underline-offset-[6px] [font-stretch:106%]">{priceText(product.price)}</span>
      <span className="absolute bottom-4 right-4 top-4 flex w-[50%] items-end justify-end">
        <Image
          src={product.src}
          alt=""
          width={product.width}
          height={product.height}
          sizes="290px"
          className="max-h-full w-auto max-w-full object-contain object-right-bottom transition-transform duration-300 ease-out group-hover:-translate-x-2 motion-reduce:transition-none"
        />
      </span>
    </button>
  );
}

function ProductView({ product, onStep, onClose, whatsappNumber }) {
  const dialog = useRef(null);
  const [colour, setColour] = useState(0);
  const [battery, setBattery] = useState(0);
  const chosen = product.colours?.[colour];
  const hasBattery = product.group === 'scooter';

  useEffect(() => {
    const element = dialog.current;
    const page = document.documentElement;
    const opener = document.activeElement;
    const before = page.style.overflow;
    element.showModal();
    page.style.overflow = 'hidden';
    return () => {
      page.style.overflow = before;
      element.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  const options = [chosen && `in ${chosen.name.toLowerCase()}`, hasBattery && `with a ${BATTERIES[battery].toLowerCase()} battery`].filter(Boolean).join(' ');
  const message = `Hello Elesco, please send me the price of the ${product.name}${options && ` ${options}`}.`;

  const step = (by) => {
    setColour(0);
    setBattery(0);
    onStep(by);
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="product-view-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === dialog.current && onClose()}
      className="m-auto max-h-[calc(100dvh-24px)] w-[calc(100%-24px)] max-w-[1120px] overflow-y-auto overscroll-contain rounded-[28px] border-0 bg-white p-0 text-black backdrop:bg-black/80"
    >
      <div className="sticky top-0 z-10 flex h-0 justify-end pr-4">
        <RoundButton label="Close" path="M6 6l12 12M18 6 6 18" onClick={onClose} className={`mt-4 bg-black text-white hover:text-[#34cf3a] ${ON_LIGHT}`} />
      </div>
      <div className="grid lg:min-h-[620px] lg:grid-cols-[1.1fr_1fr]">
        <div className="relative h-[clamp(240px,74vw,420px)] bg-[#8DC63F] md:h-[200px]">
          {chosen ? (
            <Image key={chosen.photo} src={chosen.photo} alt={`${product.name} in ${chosen.name.toLowerCase()}`} fill sizes="(max-width: 1023px) 100vw, 590px" className="object-cover" />
          ) : (
            <Image key={product.src} src={product.src} alt={`Elesco ${product.name}`} fill sizes="(max-width: 1023px) 100vw, 590px" className="object-contain p-8 pb-16 lg:p-14 lg:pb-20" />
          )}
          <div className="absolute bottom-4 left-4 flex gap-2">
            <RoundButton label="Previous model" path={ARROW_LEFT} onClick={() => step(-1)} className={`bg-black text-white hover:text-[#34cf3a] ${ON_DARK}`} />
            <RoundButton label="Next model" path={ARROW_RIGHT} onClick={() => step(1)} className={`bg-black text-white hover:text-[#34cf3a] ${ON_DARK}`} />
          </div>
        </div>

        <div className="flex flex-col px-6 pt-6 sm:px-9 sm:pt-9 lg:pb-9">
          <div aria-live="polite" className="lg:pr-14">
            <p className="m-0 text-base text-neutral-600">{groupName(product.group)}</p>
            <h3 id="product-view-title" className="m-0 mt-1 text-[clamp(34px,4.4vw,50px)] font-extrabold leading-none tracking-[-0.03em] [font-stretch:110%]">{product.name}</h3>
          </div>
          <p className="mb-0 mt-4 text-lg leading-snug text-neutral-700">{product.text}</p>

          {product.colours && (
            <div role="group" aria-label="Colour" className="mt-6">
              <p className="m-0 text-base">Colour: <strong>{chosen.name}</strong></p>
              <div className="mt-2.5 flex gap-3">
                {product.colours.map((item, i) => (
                  <button key={item.name} type="button" aria-label={item.name} aria-pressed={i === colour} onClick={() => setColour(i)} className={`size-12 cursor-pointer rounded-full border-[3px] border-solid bg-white p-1 ${i === colour ? 'border-black' : 'border-neutral-300'} ${ON_LIGHT}`}>
                    <span className="block size-full rounded-full border border-solid border-black/25" style={{ background: item.swatch }} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {hasBattery && (
            <div role="group" aria-label="Battery" className="mt-6">
              <p className="m-0 text-base">Battery: <strong>{BATTERIES[battery]}</strong></p>
              <div className="mt-2.5 flex gap-2">
                {BATTERIES.map((item, i) => (
                  <button key={item} type="button" aria-pressed={i === battery} onClick={() => setBattery(i)} className={`min-h-11 cursor-pointer rounded-lg border-2 border-solid px-5 text-base font-bold transition-colors ${i === battery ? 'border-black bg-black text-white' : 'border-neutral-300 bg-white text-black hover:border-black'} ${ON_LIGHT}`}>
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          <dl className="m-0 mt-7 border-0 border-t-2 border-solid border-black">
            {product.specs.map(([term, value]) => (
              <div key={term} className="flex justify-between gap-6 border-0 border-b border-solid border-neutral-300 py-3 text-base">
                <dt className="text-neutral-600">{term}</dt>
                <dd className="m-0 text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="sticky bottom-0 -mx-6 mt-auto bg-white px-6 pb-5 pt-5 sm:-mx-9 sm:px-9 lg:static lg:pb-0 lg:pt-7">
            {product.price && <p className="mb-4 mt-0 text-3xl font-extrabold [font-stretch:110%]">{priceText(product.price)}</p>}
            <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className={`flex min-h-14 items-center justify-center rounded-xl bg-[#34cf3a] px-5 py-3 text-center text-lg font-bold text-black no-underline transition-colors hover:bg-[#8DC63F] ${ON_LIGHT}`}>
              {product.price ? 'Book on WhatsApp' : 'Get price on WhatsApp'}
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );    
}

/**
 * Product cards in a carousel. Clicking a card opens the product view.
 *
 * @param {string} whatsappNumber  country code and number, digits only
 */
export default function Products({ whatsappNumber = '919910426104' }) {
  const [group, setGroup] = useState('scooter');
  const [showAll, setShowAll] = useState(false);
  const [openName, setOpenName] = useState(null);
  const [ends, setEnds] = useState({ start: true, end: false });
  const list = useRef(null);

  const products = PRODUCTS.filter((product) => product.group === group);
  const openIndex = products.findIndex((product) => product.name === openName);

  const measure = useCallback(() => {
    const { scrollLeft, scrollWidth, clientWidth } = list.current;
    setEnds({ start: scrollLeft < 8, end: scrollLeft + clientWidth > scrollWidth - 8 });
  }, []);

  useEffect(() => {
    list.current.scrollLeft = 0;
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [group, showAll, measure]);

  const slide = (direction) => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const card = list.current.firstElementChild.offsetWidth + 20;
    const perView = Math.max(1, Math.floor((list.current.clientWidth + 20) / card));
    list.current.scrollBy({ left: direction * card * perView, behavior: calm ? 'auto' : 'smooth' });
  };

  const arrow = 'bg-[#34cf3a] text-black hover:bg-[#8DC63F] disabled:pointer-events-none disabled:bg-neutral-900 disabled:text-neutral-500';

  return (
    <section id="range" aria-labelledby="range-title" className={`${archivo.className} bg-black leading-normal text-white`}>
      <div className="mx-auto max-w-full px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <h2 id="range-title" className="m-0 text-balance text-[clamp(34px,4.2vw,56px)] font-bold leading-[1.05] tracking-[-0.03em] [font-stretch:106%]">
          Find the one that fits your day
        </h2>

        <div className="mb-6 mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <div role="group" aria-label="Filter models" className="flex gap-6">
            {GROUPS.map((item) => (
              <button
                key={item.key}
                type="button"
                aria-pressed={group === item.key}
                onClick={() => setGroup(item.key)}
                className={`min-h-11 cursor-pointer border-0 border-b-[3px] border-solid bg-transparent px-0 text-lg font-semibold transition-colors ${group === item.key ? 'border-[#34cf3a] text-white' : 'border-transparent text-neutral-400 hover:text-white'} ${ON_DARK}`}
              >
                {item.label} ({PRODUCTS.filter((product) => product.group === item.key).length})
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 max-sm:w-full max-sm:justify-between">
            <button type="button" aria-expanded={showAll} onClick={() => setShowAll((all) => !all)} className={`min-h-11 cursor-pointer border-0 bg-transparent px-0 text-base font-semibold text-white underline decoration-2 underline-offset-[6px] hover:text-[#8DC63F] sm:mr-3 ${ON_DARK}`}>
              {showAll ? 'Show fewer' : `View all ${products.length}`}
            </button>
            {!showAll && (
              <div className="flex gap-2">
                <RoundButton label="Previous models" path={ARROW_LEFT} disabled={ends.start} onClick={() => slide(-1)} className={`${arrow} ${ON_DARK}`} />
                <RoundButton label="More models" path={ARROW_RIGHT} disabled={ends.end} onClick={() => slide(1)} className={`${arrow} ${ON_DARK}`} />
              </div>
            )}
          </div>
        </div>

        <ul
          ref={list}
          onScroll={measure}
          className={`m-0 list-none gap-5 p-0 ${
            showAll
              ? 'grid sm:grid-cols-2 lg:grid-cols-3'
              : '-mx-5 flex snap-x snap-mandatory scroll-px-5 overflow-x-auto px-5 py-1.5 [scrollbar-width:none] sm:-mx-1.5 sm:scroll-px-1.5 sm:px-1.5 [&::-webkit-scrollbar]:hidden'
          }`}
        >
          {products.map((product) => (
            <li key={product.name} className={showAll ? 'min-w-0' : 'w-[88%] max-w-[400px] shrink-0 snap-start sm:w-[calc((100%-20px)/2)] sm:max-w-none lg:w-[calc((100%-40px)/3)]'}>
              <ProductCard product={product} onOpen={() => setOpenName(product.name)} />
            </li>
          ))}
        </ul>
      </div>

      {openIndex >= 0 && (
        <ProductView
          product={products[openIndex]}
          onStep={(by) => setOpenName(products[(openIndex + by + products.length) % products.length].name)}
          onClose={() => setOpenName(null)}
          whatsappNumber={whatsappNumber}
        />
      )}
    </section>
  );
}
