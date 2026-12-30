'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { Archivo } from 'next/font/google';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], style: ['normal', 'italic'], display: 'swap' });

// Reviews and star ratings as published on www.elesco.co.in, in the customers' own words.
// Add `photo: '/reviews/name.webp'` to show a customer's picture in place of their initials.
const REVIEWS = [
  {
    name: 'Preeti Verma', stars: 5,
    text: 'I am very satisfied with my Elesco electric scooter. The ride quality is smooth, battery backup is excellent, and charging is very convenient. It has made my daily travel economical and hassle-free.',
  },
  {
    name: 'Manoj Pandey', stars: 5,
    text: 'Elesco offers a perfect combination of style, performance, and affordability. The scooter delivers a comfortable riding experience, and the customer support team is always helpful whenever needed.',
  },
  {
    name: 'Shekran Shah', stars: 5,
    text: 'After switching to Elesco, my daily commuting cost has reduced significantly. The scooter is reliable, eco-friendly, and easy to charge at home, making it an ideal choice for everyday use.',
  },
];

const initials = (name) => name.split(' ').map((word) => word[0]).join('');

function Review({ name, role = 'Elesco customer', stars, text, photo }) {
  return (
    <li data-card className="flex">
      <figure className="group m-0 flex w-full flex-col rounded-[28px] bg-[#22291d] p-6 transition-colors duration-300 hover:bg-[#2d3a23] sm:p-5">
        <figcaption className="flex items-center gap-4">
          <span data-face aria-hidden="true" className="relative flex size-[72px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#8DC63F] text-2xl font-extrabold tracking-[-0.02em] text-black xl:size-20">
            {photo ? <Image unoptimized src={photo} alt="" fill sizes="80px" className="object-cover" /> : initials(name)}
          </span>
          <span>
            <span className="block text-[22px] font-bold leading-tight tracking-[-0.02em]">{name}</span>
            <span className="mt-1 block text-base text-neutral-300">{role}</span>
          </span>
        </figcaption>

        <div className="mt-6 flex items-center gap-4">
          <span role="img" aria-label={`${stars} out of 5 stars`} className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} data-star size={21} aria-hidden="true" fill="currentColor" strokeWidth={0} className={n <= stars ? 'text-[#ffc629]' : 'text-[#6b5a20]'} />
            ))}
          </span>
          <span data-rule aria-hidden="true" className="h-px flex-1 origin-left bg-[#5b6b4e]" />
        </div>

        <blockquote className="m-0 mt-6 text-pretty text-[19px] font-medium italic leading-[1.6] ">“{text}”</blockquote>
      </figure>
    </li>
  );
}

/**
 * Customer reviews in three cards.
 *
 * @param {string} whatsappNumber  country code and number, digits only
 */
export default function Testimonials({ whatsappNumber = '919910426104' }) {
  const root = useRef(null);

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-rise]', { y: 32, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 74%', once: true } });

      // Each card plays as it comes into view: it rises, the stars light up and the line runs out from them.
      gsap.utils.toArray('[data-card]').forEach((card, i) => {
        const inside = gsap.utils.selector(card);
        gsap.timeline({ delay: window.innerWidth >= 1024 ? i * 0.14 : 0, defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: card, start: 'top 88%', once: true } })
          .from(card, { y: 70, autoAlpha: 0, duration: 0.8 })
          .from(inside('[data-face]'), { scale: 0.4, duration: 0.6, ease: 'back.out(1.8)' }, 0.2)
          .from(inside('[data-star]'), { scale: 0, rotation: -70, duration: 0.45, stagger: 0.07, ease: 'back.out(2.2)', transformOrigin: '50% 50%' }, 0.4)
          .from(inside('[data-rule]'), { scaleX: 0, duration: 0.7, ease: 'power2.inOut' }, 0.65);
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="reviews" aria-labelledby="reviews-title" className={`${archivo.className} overflow-x-clip bg-[#131712] leading-normal text-white`}>
      <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 sm:py-12">
        <div className="text-center">
          <p data-rise className="m-0 text-lg font-semibold text-[#8DC63F]">Customer reviews</p>
          <h2 id="reviews-title" data-rise className="mx-auto my-0 mt-3 max-w-[15ch] text-balance text-[clamp(36px,5vw,64px)] font-extrabold leading-[1.04] tracking-[-0.04em] [font-stretch:108%] lg:max-w-none">What our customers are saying</h2>
          <p data-rise className="mx-auto mb-0 mt-5 max-w-[48ch] text-balance text-lg leading-relaxed text-neutral-300">How the ride, the battery and the running costs feel to people who use an Elesco every day.</p>
        </div>

        <ul className="m-0 mt-10 grid list-none gap-4 p-0 lg:mt-14 lg:grid-cols-3 xl:gap-6">
          {REVIEWS.map((review) => <Review key={review.name} {...review} />)}
        </ul>

        <p className="m-0 mt-8 flex flex-wrap items-center justify-center gap-x-3 text-center text-lg text-neutral-300 lg:mt-10">
          Do you ride an Elesco too?
          <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello Elesco, I ride one of your scooters and want to share my review.')}`} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-1.5 font-bold text-[#8DC63F] underline decoration-2 underline-offset-[5px] hover:text-[#b4da7d] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white">
            Connect With Us
            <ArrowUpRight size={20} aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none" />
          </a>
        </p>
      </div>
    </section>
  );
}
