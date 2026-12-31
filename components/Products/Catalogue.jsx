'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Bike, LayoutGrid, Search, Truck, X } from 'lucide-react';
import ProductTile from './ProductTile';
import ProductView, { ARROW_LEFT, ARROW_RIGHT, ON_DARK } from './ProductView';
import { GROUPS, PRODUCTS } from './products';

gsap.registerPlugin(useGSAP);

const PER_PAGE = 9;
const TITLE = 'Products';
const CATEGORIES = [
  { key: 'all', label: 'All products', Icon: LayoutGrid },
  { key: 'scooter', label: GROUPS[0].label, Icon: Bike },
  { key: 'rto', label: GROUPS[1].label, Icon: Truck },
];
const TONES = [
  { name: 'White', swatch: '#F4F1EA' },
  { name: 'Black', swatch: '#0B0C10' },
  { name: 'Grey', swatch: '#8b9094' },
  { name: 'Red', swatch: '#b3202c' },
  { name: 'Orange', swatch: '#EE5A1B' },
  { name: 'Brown', swatch: '#7a5236' },
  { name: 'Blue', swatch: '#2F6FA5' },
];

// Hidden until GSAP brings it in. Visible without scripts or with reduced motion.
const ENTERS = 'motion-safe:[@media(scripting:enabled)]:invisible';

function Arrow({ path }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>;
}

/**
 * Products page banner with search, then every model with filters and pages.
 *
 * @param {string} whatsappNumber  country code and number, digits only
 */
export default function Catalogue({ whatsappNumber = '919910426104' }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [tone, setTone] = useState(null);
  const [page, setPage] = useState(0);
  const [openName, setOpenName] = useState(null);
  const banner = useRef(null);
  const results = useRef(null);
  const grid = useRef(null);
  const first = useRef(true);

  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = PRODUCTS.filter((product) => {
    const about = `${product.name} ${product.short} ${product.text} ${product.tones.join(' ')}`.toLowerCase();
    return words.every((word) => about.includes(word)) && (!tone || product.tones.includes(tone));
  });
  const found = matches.filter((product) => category === 'all' || product.group === category);
  const pages = Math.ceil(found.length / PER_PAGE);
  const shown = found.slice(page * PER_PAGE, (page + 1) * PER_PAGE);
  const openIndex = found.findIndex((product) => product.name === openName);
  const filtered = Boolean(search || tone || category !== 'all');
  const shownKey = shown.map((product) => product.name).join();

  // The letters rise out of the bar, then the scooter rides in and parks on it.
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .set('[data-enter]', { visibility: 'visible' })
        .from('[data-letter]', { yPercent: 110, duration: 0.9, stagger: 0.05 })
        .from('[data-bar]', { y: 40, duration: 0.7 }, 0.1)
        .from('[data-scooter]', { x: () => window.innerWidth, duration: 1.4 }, 0.35)
        .to('[data-scooter]', { rotation: -2.5, duration: 0.25, ease: 'power2.out' }, 1.2)
        .to('[data-scooter]', { rotation: 0, duration: 0.8, ease: 'elastic.out(1, 0.45)' }, 1.45);
    });
  }, { scope: banner });

  // New results rise in one after another.
  useGSAP(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!shownKey || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(grid.current.children, { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out', clearProps: 'transform,opacity' });
  }, { dependencies: [shownKey], revertOnUpdate: true });

  const change = (update) => {
    update();
    setPage(0);
  };
  const clear = () => change(() => {
    setSearch('');
    setTone(null);
    setCategory('all');
  });
  const toResults = () => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    results.current.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  };
  const turnTo = (next) => {
    setPage(next);
    toResults();
  };

  const pageButton = `flex min-h-12 cursor-pointer items-center gap-2 rounded-full border-0 px-4 text-base font-bold transition-colors disabled:pointer-events-none disabled:text-neutral-600 ${ON_DARK}`;

  return (
    <>
      <section ref={banner} id="top" aria-labelledby="products-title" className="relative overflow-hidden bg-[radial-gradient(ellipse_45%_75%_at_68%_45%,rgba(25,255,102,0.26),rgba(98,232,36,0.08)_55%,transparent),linear-gradient(135deg,#050805_0%,#09150D_50%,#050805_100%)]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="relative flex h-[clamp(210px,31vw,430px)] items-end">
            <h1 id="products-title" data-enter aria-label="Range" className={`m-0 flex overflow-hidden whitespace-nowrap text-[clamp(48px,19vw,290px)] lg:text-[clamp(60px,20.5vw,290px)] font-extrabold leading-[0.8] tracking-[-0.06em] text-white [font-stretch:104%] ${ENTERS}`}>
              {[...TITLE].map((letter, i) => <span key={i} data-letter aria-hidden="true" className="block bg-[linear-gradient(180deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] bg-clip-text pr-[0.03em] pt-[0.06em] text-transparent">{letter}</span>)}
            </h1>
            <div data-enter data-scooter className={`absolute bottom-[13vw] right-[17%] lg:bottom-42 w-[clamp(140px,33vw,480px)] origin-[20%_100%] ${ENTERS}`}>
<Image
  unoptimized
  src="/scooter-running.webp"
  alt="Elesco electric scooter"
  width={350}
  height={257}
  sizes="(max-width: 768px) 70vw, 350px"
  loading="eager"
  className="mx-auto block h-auto w-[70%] max-w-[350px] rotate-3 object-contain"
/>            </div>
          </div>

          <div data-bar className="relative -mb-px flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-t-[28px] border border-b-0 border-solid border-[#19FF66]/20 bg-[#09150D] px-5 pb-5 pt-6 text-white sm:px-8">
            <p className="m-0 text-[clamp(24px,2.6vw,34px)] font-bold leading-tight tracking-[-0.03em] [font-stretch:106%]">Find the Elesco for you</p>
            <form role="search" onSubmit={(event) => { event.preventDefault(); toResults(); }} className="flex w-full items-center rounded-full border border-solid border-[#19FF66]/25 bg-[#050805] p-1.5 pl-5 focus-within:outline focus-within:outline-[3px] focus-within:outline-[#19FF66] md:w-[440px]">
              <Search size={20} aria-hidden="true" className="shrink-0 text-[#19FF66]" />
              <input
                type="search"
                value={search}
                onChange={(event) => change(() => setSearch(event.target.value))}
                aria-label="Search products"
                placeholder="Try “red” or “cargo”"
                className="min-w-0 flex-1 border-0 bg-transparent px-3 text-base text-white outline-none placeholder:text-neutral-400 [&::-webkit-search-cancel-button]:hidden"
              />
              <button type="submit" className={`min-h-11 cursor-pointer rounded-full border-0 bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] px-6 text-base font-bold text-black transition-[filter] hover:brightness-110 ${ON_DARK}`}>Search</button>
            </form>
          </div>
        </div>
      </section>

      <section ref={results} aria-labelledby="results-title" className="bg-[linear-gradient(180deg,#09150D_0%,#050805_100%)] text-white">
        <div className="mx-auto grid max-w-[1440px] gap-x-8 gap-y-8 px-5 pb-16 pt-8 sm:px-8 lg:grid-cols-[240px_1fr] lg:px-12 lg:pb-24 lg:pt-12">
          <aside aria-label="Filters" className="min-w-0 lg:sticky lg:top-[calc(var(--navbar-height)+24px)] lg:self-start">
            <h2 className="m-0 mb-3 text-xl font-bold max-lg:sr-only">Category</h2>
            <div role="group" aria-label="Category" className="flex gap-2 max-lg:-mx-5 max-lg:overflow-x-auto max-lg:px-5 max-lg:[scrollbar-width:none] sm:max-lg:-mx-8 sm:max-lg:px-8 lg:flex-col lg:gap-1">
              {CATEGORIES.map(({ key, label, Icon }) => {
                const current = category === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={current}
                    onClick={() => change(() => setCategory(key))}
                    className={`flex min-h-12 shrink-0 cursor-pointer items-center gap-3 rounded-2xl border-0 px-4 text-base font-semibold transition-colors ${current ? 'bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] text-black' : 'bg-[#0D1710] text-white hover:bg-[#12301D] lg:bg-transparent'} ${ON_DARK}`}
                  >
                    <Icon size={20} aria-hidden="true" />
                    {label}
                    <span className={`ml-auto min-w-7 rounded-lg px-1.5 py-0.5 text-center text-sm tabular-nums ${current ? 'bg-black text-white' : 'bg-white/10'}`}>
                      {matches.filter((product) => key === 'all' || product.group === key).length}
                    </span>
                  </button>
                );
              })}
            </div>

            <h2 className="m-0 mb-3 mt-6 text-xl font-bold lg:mt-8">Colour</h2>
            <div role="group" aria-label="Colour" className="flex flex-wrap gap-1 lg:gap-2">
              {TONES.map(({ name, swatch }) => (
                <button
                  key={name}
                  type="button"
                  aria-label={name}
                  title={name}
                  aria-pressed={tone === name}
                  onClick={() => change(() => setTone(tone === name ? null : name))}
                  className={`size-11 cursor-pointer rounded-full border-[3px] border-solid bg-transparent p-1 transition-colors ${tone === name ? 'border-[#19FF66]' : 'border-transparent hover:border-white/30'} ${ON_DARK}`}
                >
                  <span className="block size-full rounded-full border border-solid border-white/35" style={{ background: swatch }} />
                </button>
              ))}
            </div>
          </aside>

          <div className="min-w-0">
            <div className="mb-5 flex min-h-11 flex-wrap items-center justify-between gap-3">
              <h2 id="results-title" aria-live="polite" className="m-0 text-xl font-bold">
                {found.length} {found.length === 1 ? 'model' : 'models'}{tone && ` in ${tone.toLowerCase()}`}
              </h2>
              {filtered && (
                <button type="button" onClick={clear} className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-0 bg-[#12301D] px-4 text-base font-semibold text-white transition-colors hover:text-[#19FF66] ${ON_DARK}`}>
                  <X size={18} aria-hidden="true" />
                  Clear filters
                </button>
              )}
            </div>

            {shown.length > 0 ? (
              <ul ref={grid} className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
                {shown.map((product) => (
                  <li key={product.name} className="min-w-0">
                    <ProductTile product={product} onOpen={() => setOpenName(product.name)} whatsappNumber={whatsappNumber} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-[28px] border border-solid border-[#19FF66]/15 bg-[linear-gradient(145deg,#14241A_0%,#0D1710_100%)] px-6 py-16 text-center">
                <p className="m-0 text-2xl font-bold">No models match that</p>
                <p className="m-0 mt-2 text-base text-neutral-300">Try another word or colour, or ask us and we will help you look.</p>
                <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello Elesco, please help me find a scooter.')}`} target="_blank" rel="noopener noreferrer" className={`mt-6 inline-flex min-h-12 items-center rounded-full bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] px-6 text-base font-bold text-black no-underline transition-[filter] hover:brightness-110 ${ON_DARK}`}>
                  Ask on WhatsApp
                </a>
              </div>
            )}

            {pages > 1 && (
              <nav aria-label="Pages" className="mt-8 flex items-center justify-between border-0 border-t border-solid border-[#19FF66]/15 pt-5">
                <button type="button" disabled={page === 0} onClick={() => turnTo(page - 1)} className={`${pageButton} bg-transparent text-white hover:text-[#19FF66]`}>
                  <Arrow path={ARROW_LEFT} /> Previous
                </button>
                <div className="flex gap-1">
                  {Array.from({ length: pages }, (_, i) => (
                    <button key={i} type="button" aria-label={`Page ${i + 1}`} aria-current={page === i ? 'page' : undefined} onClick={() => turnTo(i)} className={`${pageButton} min-w-12 justify-center tabular-nums ${page === i ? 'bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] text-black' : 'bg-transparent text-white hover:bg-[#12301D]'}`}>
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button type="button" disabled={page === pages - 1} onClick={() => turnTo(page + 1)} className={`${pageButton} bg-transparent text-white hover:text-[#19FF66]`}>
                  Next <Arrow path={ARROW_RIGHT} />
                </button>
              </nav>
            )}
          </div>
        </div>
      </section>

      {openIndex >= 0 && (
        <ProductView
          product={found[openIndex]}
          onStep={(by) => setOpenName(found[(openIndex + by + found.length) % found.length].name)}
          onClose={() => setOpenName(null)}
          whatsappNumber={whatsappNumber}
        />
      )}
    </>
  );
}
