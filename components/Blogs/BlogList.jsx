'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Search, X } from 'lucide-react';
import BlogCard, { FeaturedBlog } from './BlogCard';
import { BLOGS, TOPICS } from './blogs';

gsap.registerPlugin(useGSAP);

const ALL = 'All articles';
const FOCUS = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white';
// Hidden until GSAP brings it in. Visible without scripts or with reduced motion.
const ENTERS = 'motion-safe:[@media(scripting:enabled)]:invisible';

/** Every article, with search and topics. The newest one leads until the reader starts looking for something. */
export default function BlogList() {
  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState(ALL);
  const root = useRef(null);
  const field = useRef(null);
  const grid = useRef(null);
  const first = useRef(true);

  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = BLOGS.filter((blog) => {
    const about = `${blog.title} ${blog.text} ${blog.topic}`.toLowerCase();
    return words.every((word) => about.includes(word));
  });
  const found = matches.filter((blog) => topic === ALL || blog.topic === topic);
  const looking = words.length > 0 || topic !== ALL;
  const listed = looking ? found : BLOGS.slice(1);
  const listedKey = listed.map((blog) => blog.href).join();

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .set('[data-enter]', { visibility: 'visible' })
        .from('[data-word]', { yPercent: 115, duration: 0.9, stagger: 0.1 })
        .from('[data-rise]', { y: 28, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, 0.25)
        .from('[data-featured]', { y: 70, autoAlpha: 0, duration: 0.9 }, 0.45);
    });
  }, { scope: root });

  // New results rise in one after another.
  useGSAP(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!listedKey || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(grid.current.children, { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out', clearProps: 'transform,opacity' });
  }, { dependencies: [listedKey], revertOnUpdate: true });

  const clear = () => {
    setSearch('');
    setTopic(ALL);
    field.current.focus();
  };

  return (
    <section ref={root} id="top" aria-labelledby="blogs-title" className="overflow-x-clip bg-[#090B09] text-white">
      <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-12 sm:px-8 lg:px-12 lg:pb-24 lg:pt-16">
        <div data-enter className={`grid items-end gap-x-12 gap-y-7 lg:grid-cols-[1.5fr_1fr] ${ENTERS}`}>
          <h1 id="blogs-title" className="m-0 text-[clamp(44px,7.4vw,74px)] font-extrabold leading-[0.98] tracking-[-0.05em] [font-stretch:108%]">
            <span className="-mb-[0.14em] block overflow-hidden pb-[0.18em]"><span data-word className="block">Read before </span></span>
            <span className="block overflow-hidden pb-[0.18em]"><span data-word className="block text-[#8DC63F]">you ride</span></span>
          </h1>
          <div className="lg:pb-5">
            <p data-rise className="m-0 max-w-[42ch] text-lg leading-relaxed text-neutral-300">Buying guides, riding tips and plain answers about going electric.</p>
            <form data-rise role="search" onSubmit={(event) => event.preventDefault()} className="relative mt-5">
              <Search size={21} aria-hidden="true" className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-[#8DC63F]" />
              <input
                ref={field}
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search articles"
                placeholder="Search articles"
                className={`h-14 w-full rounded-full border-2 border-solid border-[#3d4a33] bg-[#161a14] pl-13 pr-14 text-lg text-white placeholder:text-neutral-400 hover:border-[#8DC63F] [&::-webkit-search-cancel-button]:hidden ${FOCUS}`}
              />
              {search && (
                <button type="button" aria-label="Clear search" onClick={() => { setSearch(''); field.current.focus(); }} className={`absolute right-1.5 top-1/2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-white hover:bg-[#2c3525] ${FOCUS}`}>
                  <X size={20} aria-hidden="true" />
                </button>
              )}
            </form>
          </div>
        </div>

        <div role="group" aria-label="Topics" className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 py-1.5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 lg:mt-10 [&::-webkit-scrollbar]:hidden">
          {[ALL, ...TOPICS].map((name) => {
            const on = name === topic;
            const count = name === ALL ? matches.length : matches.filter((blog) => blog.topic === name).length;
            return (
              <button key={name} type="button" aria-pressed={on} onClick={() => setTopic(name)} className={`flex min-h-12 shrink-0 cursor-pointer items-center gap-2.5 rounded-full border-0 px-5 text-base font-bold transition-colors ${on ? 'bg-[#8DC63F] text-black' : 'bg-[#1c2418] text-white hover:bg-[#2f3d25]'} ${FOCUS}`}>
                {name} <span className={`tabular-nums ${on ? '' : 'text-[#8DC63F]'}`}>{count}</span>
              </button>
            );
          })}
        </div>

        <p role="status" className={looking ? 'mb-0 mt-8 text-xl font-bold' : 'sr-only'}>
          {looking ? `${found.length} ${found.length === 1 ? 'article' : 'articles'} found` : ''}
        </p>

        {!looking && (
          <div data-enter className={`mt-6 ${ENTERS}`}><div data-featured><FeaturedBlog blog={BLOGS[0]} /></div></div>
        )}

        {listed.length > 0 ? (
          <div ref={grid} className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 ${looking ? 'mt-5' : 'mt-4 lg:mt-5'}`}>
            {listed.map((blog) => <BlogCard key={blog.href} blog={blog} />)}
          </div>
        ) : (
          <div className="mt-5 rounded-[28px] bg-[#161a14] px-6 py-14 text-center">
            <p className="m-0 text-2xl font-bold">Nothing matches that yet</p>
            <p className="m-0 mt-2 text-lg text-neutral-300">Try a shorter word, or ask us your question below.</p>
            <button type="button" onClick={clear} className={`mt-6 min-h-12 cursor-pointer rounded-full border-0 bg-[#8DC63F] px-7 text-base font-bold text-black hover:bg-[#a5d364] ${FOCUS}`}>Show all articles</button>
          </div>
        )}
      </div>
    </section>
  );
}
