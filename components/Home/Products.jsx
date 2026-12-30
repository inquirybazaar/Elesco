'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Archivo } from 'next/font/google';
import ProductView, { ARROW_LEFT, ARROW_RIGHT, ON_DARK, RoundButton } from '../Products/ProductView';
import { GROUPS, PRODUCTS, groupName, priceText } from '../Products/products';

// Theme: black, #8DC63F and #34cf3a.
const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], display: 'swap' });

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
          unoptimized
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
