'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { Archivo } from 'next/font/google';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Star } from 'lucide-react';
import AnimatedHeading from '../Layout/AnimatedHeading';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const archivo = Archivo({
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const REVIEWS = [
  {
    name: 'Preeti Verma',
    stars: 5,
    text: 'I am very satisfied with my Elesco electric scooter. The ride quality is smooth, battery backup is excellent, and charging is very convenient. It has made my daily travel economical and hassle-free.',
  },
  {
    name: 'Manoj Pandey',
    stars: 5,
    text: 'Elesco offers a perfect combination of style, performance, and affordability. The scooter delivers a comfortable riding experience, and the customer support team is always helpful whenever needed.',
  },
  {
    name: 'Shekran Shah',
    stars: 5,
    text: 'After switching to Elesco, my daily commuting cost has reduced significantly. The scooter is reliable, eco-friendly, and easy to charge at home, making it an ideal choice for everyday use.',
  },
];

const initials = (name) =>
  name
    .split(' ')
    .map((word) => word[0])
    .join('');

function Review({
  name,
  role = 'Elesco customer',
  stars,
  text,
  photo,
}) {
  return (
    <li data-card className="flex">
      <figure className="group relative isolate m-0 flex w-full flex-col overflow-hidden rounded-[28px] border border-[#19FF66]/15 bg-[linear-gradient(145deg,#14241A_0%,#0D1710_100%)] p-6 transition-[border-color,box-shadow] duration-300 hover:border-[#19FF66]/50 hover:shadow-[0_16px_50px_-24px_rgba(25,255,102,0.30)] sm:p-5">

        {/* Hover Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(25,255,102,0.13)_0%,transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Customer Information */}
        <figcaption className="flex items-center gap-4">
          <span
            data-face
            aria-hidden="true"
            className="relative flex size-[72px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(135deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] text-2xl font-extrabold tracking-[-0.02em] text-black shadow-[0_0_25px_rgba(25,255,102,0.12)] xl:size-20"
          >
            {photo ? (
              <Image
                unoptimized
                src={photo}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            ) : (
              initials(name)
            )}
          </span>

          <span>
            <span className="block text-[22px] font-bold leading-tight tracking-[-0.02em] text-white transition-colors duration-300 group-hover:text-[#19FF66]">
              {name}
            </span>

            <span className="mt-1 block text-base text-neutral-300">
              {role}
            </span>
          </span>
        </figcaption>

        {/* Star Ratings */}
        <div className="mt-6 flex items-center gap-4">
          <span
            role="img"
            aria-label={`${stars} out of 5 stars`}
            className="flex gap-1"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                data-star
                size={21}
                aria-hidden="true"
                fill="currentColor"
                strokeWidth={0}
                className={
                  n <= stars
                    ? 'text-[#ffc629]'
                    : 'text-[#6b5a20]'
                }
              />
            ))}
          </span>

          <span
            data-rule
            aria-hidden="true"
            className="h-px flex-1 origin-left bg-[linear-gradient(90deg,rgba(25,255,102,0.5)_0%,rgba(25,255,102,0.05)_100%)]"
          />
        </div>

        {/* Review Content */}
        <blockquote className="m-0 mt-6 text-pretty text-[19px] font-medium italic leading-[1.6] text-neutral-200">
          “{text}”
        </blockquote>
      </figure>
    </li>
  );
}

export default function Testimonials({
  whatsappNumber = '919910426104',
}) {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        '(prefers-reduced-motion: no-preference)',
        () => {
          gsap.from('[data-rise]', {
            y: 24,
            autoAlpha: 0,
            duration: 0.5,
            stagger: 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: root.current,
              start: 'top bottom',
              once: true,
            },
          });

          // Review Card Animations
          gsap.utils.toArray('[data-card]').forEach((card, i) => {
            const inside = gsap.utils.selector(card);

            gsap
              .timeline({
                delay: window.innerWidth >= 1024 ? i * 0.06 : 0,
                defaults: {
                  ease: 'power3.out',
                },
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  once: true,
                },
              })
              .from(card, {
                y: 32,
                autoAlpha: 0,
                duration: 0.5,
              })
              .from(
                inside('[data-face]'),
                {
                  scale: 0.4,
                  duration: 0.45,
                  ease: 'back.out(1.8)',
                },
                0.05
              )
              .from(
                inside('[data-star]'),
                {
                  scale: 0,
                  rotation: -70,
                  duration: 0.35,
                  stagger: 0.05,
                  ease: 'back.out(2.2)',
                  transformOrigin: '50% 50%',
                },
                0.15
              )
              .from(
                inside('[data-rule]'),
                {
                  scaleX: 0,
                  duration: 0.5,
                  ease: 'power2.inOut',
                },
                0.3
              );
          });
        },
        root
      );

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="reviews"
      aria-labelledby="reviews-title"
      className={`${archivo.className} relative isolate overflow-x-clip bg-[linear-gradient(135deg,#050805_0%,#09150D_50%,#050805_100%)] leading-normal text-white`}
    >
      {/* Background Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_center,rgba(25,255,102,0.09)_0%,transparent_60%)]"
      />

      <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 sm:py-12">

        {/* Section Heading */}
        <div className="text-center">
          <p
            data-rise
            className="m-0 inline-block bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] bg-clip-text text-lg font-semibold text-transparent"
          >
            Customer reviews
          </p>

          <AnimatedHeading
            as="h2"
            id="reviews-title"
            stagger={0.025}
            className="m-0 mt-3 text-balance text-[clamp(34px,4vw,58px)] font-bold leading-[1.12] tracking-[-0.035em] text-white"
          >
            What our customers are saying
          </AnimatedHeading>

          <p
            data-rise
            className="mx-auto mb-0 mt-5 max-w-[48ch] text-balance text-lg leading-relaxed text-neutral-300"
          >
            How the ride, the battery and the running costs feel to
            people who use an Elesco every day.
          </p>
        </div>

        {/* Review Cards */}
        <ul className="m-0 mt-10 grid list-none gap-4 p-0 lg:mt-14 lg:grid-cols-3 xl:gap-6">
          {REVIEWS.map((review) => (
            <Review key={review.name} {...review} />
          ))}
        </ul>

        {/* Bottom CTA */}
        <p className="m-0 mt-8 flex flex-wrap items-center justify-center gap-x-3 text-center text-lg text-neutral-300 lg:mt-10">
          Do you ride an Elesco too?

          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              'Hello Elesco, I ride one of your scooters and want to share my review.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center gap-1.5 font-bold text-[#19FF66] underline decoration-2 underline-offset-[5px] transition-colors duration-300 hover:text-[#A5FA00] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#19FF66]"
          >
            Connect With Us

            <ArrowUpRight
              size={20}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none"
            />
          </a>
        </p>
      </div>
    </section>
  );
}