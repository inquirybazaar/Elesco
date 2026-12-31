'use client';

import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, BatteryCharging, Bike, Headset, Store } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const whatsapp = (number, message) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

// The G Classic's 5 to 6 km reserve and the 150+ outlets are stated on www.elesco.co.in.
const THINGS = [
  { title: 'Ride before you buy', text: 'Try the scooter on a real road first. Tell us your city and we will check where you can take a test ride.', action: 'Ask for a test ride', message: 'Hello Elesco, I would like to take a test ride. My city is: ', Icon: Bike },
  { title: 'In person or on WhatsApp', text: 'Visit one of 150+ showrooms and outlets, or ask us everything from your phone.', action: 'Find us', href: '/contact', Icon: Store },
  { title: 'A reserve to get you home', text: 'Battery low? Rescue mode on the G Classic keeps 5 to 6 km aside, so you are not left on the road.', action: 'See the scooters', href: '/products', Icon: BatteryCharging },
  { title: 'Help after you buy', text: 'We are still here once you ride away. Send us a message when something needs a look.', action: 'Get help', message: 'Hello Elesco, I own one of your scooters and need some help.', Icon: Headset },
];

/** Four things that set Elesco apart, as cards inside a dark green panel. */
export default function AboutUnique({ whatsappNumber = '919910426104' }) {
  const root = useRef(null);

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: root.current, start: 'top 68%', once: true } })
        .from('[data-line]', { yPercent: 115, duration: 0.8, stagger: 0.1 })
        .from('[data-lead]', { y: 24, autoAlpha: 0, duration: 0.7 }, 0.25)
        .from('[data-item]', { y: 70, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, 0.3)
        .from('[data-icon]', { scale: 0, rotation: -50, duration: 0.7, stagger: 0.1, ease: 'back.out(1.9)' }, 0.55);
    });
  }, { scope: root });

  return (
    <section ref={root} aria-labelledby="unique-title" className="bg-[#050805] px-3 pb-16 text-white sm:px-5 lg:pb-12">
      <div className="mx-auto max-w-[1360px] rounded-[28px] border border-solid border-[#19FF66]/20 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(25,255,102,0.16),transparent),linear-gradient(135deg,#102219_0%,#0D1710_100%)] px-4 py-14 sm:px-8 lg:rounded-[40px] lg:px-14 lg:py-20">
        <h2 id="unique-title" className="m-0 text-center text-[clamp(34px,5vw,66px)] leading-[1.04] tracking-[-0.04em]">
          <span className="block overflow-hidden pb-[0.12em]"><span data-line className="block font-normal">The things</span></span>{' '}
          <span className="-mt-[0.12em] block overflow-hidden pb-[0.14em]"><span data-line className="mx-auto block w-fit px-[0.05em] font-extrabold bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] bg-clip-text text-transparent [font-stretch:108%]">that make us different</span></span>
        </h2>
        <p data-lead className="mx-auto mb-0 mt-4 max-w-[48ch] text-balance text-center text-lg leading-relaxed text-neutral-300">
          Buying your first electric scooter should feel easy. Here is how we help, before and after.
        </p>

        <ul className="m-0 mt-10 grid list-none gap-3 p-0 sm:grid-cols-2 lg:mt-14 lg:gap-4 xl:grid-cols-4">
          {THINGS.map(({ title, text, action, href, message, Icon }) => (
            <li key={title} data-item>
              <Link
                href={href ?? whatsapp(whatsappNumber, message)}
                {...(href ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                className="group flex h-full flex-col relative isolate overflow-hidden rounded-[28px] border border-solid border-[#19FF66]/15 bg-[#070d09] p-6 text-white no-underline transition-colors duration-300 before:absolute before:inset-0 before:-z-10 before:bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] before:opacity-0 before:transition-opacity before:duration-300 hover:text-black hover:before:opacity-100 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white lg:p-7 xl:min-h-[360px]"
              >
                <span data-icon aria-hidden="true" className="flex size-14 items-center justify-center self-start rounded-2xl bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] text-black transition-colors duration-300 group-hover:bg-none group-hover:bg-black group-hover:text-[#19FF66]">
                  <Icon size={28} />
                </span>
                <strong className="mt-5 text-balance text-[23px] font-bold leading-[1.15] tracking-[-0.02em]">{title}</strong>
                <span className="mb-6 mt-3 text-base leading-relaxed text-neutral-300 transition-colors duration-300 group-hover:text-black xl:mt-auto xl:pt-6">{text}</span>
                <span className="mt-auto flex items-center gap-2 text-base font-bold text-[#19FF66] transition-colors duration-300 group-hover:text-black xl:mt-0">
                  {action}
                  <ArrowRight size={19} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
