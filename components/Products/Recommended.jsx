'use client';

import { useEffect, useRef, useState } from 'react';
import ProductTile from './ProductTile';
import ProductView, { ARROW_LEFT, ARROW_RIGHT, ON_DARK, RoundButton } from './ProductView';
import { PRODUCTS } from './products';

const PICKS = ['G Classic', 'Big Show', 'Eroyal', 'Thunder Pro', 'Broch'].map((name) => PRODUCTS.find((product) => product.name === name));

/**
 * A row of models to start with.
 *
 * @param {string} whatsappNumber  country code and number, digits only
 */
export default function Recommended({ whatsappNumber = '919910426104' }) {
  const [openIndex, setOpenIndex] = useState(null);
  const [ends, setEnds] = useState({ start: true, end: false });
  const row = useRef(null);

  const measure = () => {
    const { scrollLeft, scrollWidth, clientWidth } = row.current;
    setEnds({ start: scrollLeft < 8, end: scrollLeft + clientWidth > scrollWidth - 8 });
  };

  useEffect(() => {
    const observer = new ResizeObserver(measure);
    observer.observe(row.current);
    return () => observer.disconnect();
  }, []);

  const slide = (direction) => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.current.scrollBy({ left: direction * (row.current.firstElementChild.offsetWidth + 20), behavior: calm ? 'auto' : 'smooth' });
  };
  const arrow = `bg-[#19FF66] text-black hover:bg-[#A5FA00] disabled:pointer-events-none disabled:bg-[#12301D] disabled:text-neutral-500 ${ON_DARK}`;

  return (
    <section aria-labelledby="picks-title" className="overflow-hidden bg-[#050805] text-white">
      <div className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <div className="mb-6 flex items-end justify-between gap-6">
          <h2 id="picks-title" className="m-0 text-balance text-[clamp(32px,4.2vw,56px)] font-bold leading-[1.05] tracking-[-0.035em] [font-stretch:106%]">Good ones to start with</h2>
          <div className="flex shrink-0 gap-2">
            <RoundButton label="Previous models" path={ARROW_LEFT} disabled={ends.start} onClick={() => slide(-1)} className={arrow} />
            <RoundButton label="More models" path={ARROW_RIGHT} disabled={ends.end} onClick={() => slide(1)} className={arrow} />
          </div>
        </div>
        {/* The row runs to the right edge of the screen. */}
        <ul ref={row} onScroll={measure} className="m-0 -mr-[calc((100vw-min(100vw,1440px))/2+48px)] flex list-none snap-x snap-mandatory gap-5 overflow-x-auto p-1.5 pl-0 pr-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {PICKS.map((product, i) => (
            <li key={product.name} className="w-[84%] max-w-[400px] shrink-0 snap-start sm:w-[380px]">
              <ProductTile product={product} onOpen={() => setOpenIndex(i)} whatsappNumber={whatsappNumber} />
            </li>
          ))}
        </ul>
      </div>

      {openIndex !== null && (
        <ProductView
          product={PICKS[openIndex]}
          onStep={(by) => setOpenIndex((openIndex + by + PICKS.length) % PICKS.length)}
          onClose={() => setOpenIndex(null)}
          whatsappNumber={whatsappNumber}
        />
      )}
    </section>
  );
}
