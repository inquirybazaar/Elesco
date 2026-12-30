"use client";

import { useRef } from "react";
import { Archivo } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { LOCATIONS, directionsTo } from "./locations";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

const FOCUS =
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px]";
const BUTTON = `flex min-h-13 items-center gap-2.5 whitespace-nowrap rounded-full border-2 border-solid border-black px-6 text-base font-bold no-underline transition-colors duration-300 focus-visible:outline-black ${FOCUS}`;

/**
 * Where to visit Elesco. Choosing a place in the card changes the address and directions.
 *
 * @param {number} chosen        index of the chosen place in LOCATIONS
 * @param {function} onChoose    called with the index of a newly chosen place
 * @param {string} phone         number to dial, with country code
 * @param {string} phoneDisplay  number as shown
 */
export default function VisitUs({
  chosen,
  onChoose,
  phone = "+919910426104",
  phoneDisplay = "+91 99104 26104",
}) {
  const root = useRef(null);
  const shown = useRef(chosen);
  const place = LOCATIONS[chosen];

  // The words rise and the card swings in as the section is reached.
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
          })
          .from("[data-line]", { yPercent: 115, duration: 0.8, stagger: 0.1 })
          .from("[data-rise]", { y: 24, autoAlpha: 0, duration: 0.6, stagger: 0.1 }, 0.25)
          .from("[data-card]", { y: 70, rotation: 4, autoAlpha: 0, duration: 0.9 }, 0.1)
          .from("[data-label]", { scale: 0, duration: 0.5, ease: "back.out(2)" }, 0.7);
      });
    },
    { scope: root }
  );

  // The pin drops on the new address.
  useGSAP(
    () => {
      if (shown.current === chosen) return;
      shown.current = chosen;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo("[data-pin]", { y: -26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "bounce.out" });
      gsap.fromTo("[data-address]", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" });
    },
    { dependencies: [chosen], scope: root, revertOnUpdate: true }
  );

  return (
    <section
      ref={root}
      id="visit"
      aria-labelledby="visit-title"
      className={`${archivo.className} overflow-x-clip bg-[#8DC63F] leading-normal text-black`}
    >
      <div className="mx-auto grid max-w-[1480px] items-center gap-x-16 gap-y-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:px-12 md:py-12">
        <div className="min-w-0">
          <h2
            id="visit-title"
            className="m-0 text-[clamp(38px,5.2vw,58px)] font-extrabold leading-[1.02] tracking-[-0.04em] [font-stretch:108%]"
          >
            <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
              <span data-line className="block">Come and see us</span>
            </span>{" "}
            <span className="block overflow-hidden pb-[0.14em]">
              <span data-line className="block">in person</span>
            </span>
          </h2>

          <p data-rise className="m-0 mt-4 max-w-[46ch] text-lg leading-relaxed">
            Pick the place closest to you. Call before you set off, so someone
            is free to meet you.
          </p>

          <div data-rise className="mt-8 flex max-w-[560px] items-start gap-4 border-0 border-t-2 border-solid border-black/20 pt-7 sm:min-h-[150px]">
            <span
              data-pin
              aria-hidden="true"
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-black text-[#8DC63F]"
            >
              <MapPin size={24} />
            </span>
            <div aria-live="polite" className="min-w-0">
              <address data-address className="not-italic">
                <strong className="block text-2xl font-extrabold leading-tight tracking-[-0.02em]">
                  {place.city}
                </strong>
                <span className="mt-1.5 block text-lg leading-relaxed">{place.address}</span>
              </address>
            </div>
          </div>

          <div data-rise className="mt-6 flex flex-wrap gap-3">
            <a
              href={directionsTo(place)}
              target="_blank"
              rel="noopener noreferrer"
              className={`group bg-black text-[#8DC63F] hover:bg-[#272D24] ${BUTTON}`}
            >
              Get directions
              <ArrowUpRight
                size={20}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none"
              />
            </a>
            <a
              href={`tel:${phone}`}
              className={`bg-transparent text-black hover:bg-black hover:text-[#8DC63F] ${BUTTON}`}
            >
              <Phone size={18} aria-hidden="true" />
              {phoneDisplay}
            </a>
          </div>
        </div>

        <div data-card className="relative rounded-[28px] bg-black p-4 pt-12 text-white sm:p-6 sm:pt-14">
          <p
            id="visit-places"
            className="absolute inset-x-0 top-0 m-0 flex -translate-y-1/2 justify-center"
          >
            <span data-label className="rounded-full border-4 border-solid border-[#8DC63F] bg-[#34cf3a] px-7 py-2 text-base font-bold text-black">
              Our locations
            </span>
          </p>

          <div role="group" aria-labelledby="visit-places" className="relative grid auto-rows-fr">
            {/* Slides behind the chosen place. */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 rounded-[20px] bg-[#8DC63F] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none"
              style={{
                height: `${100 / LOCATIONS.length}%`,
                transform: `translateY(${chosen * 100}%)`,
              }}
            />
            {LOCATIONS.map((item, index) => {
              const current = index === chosen;
              return (
                <button
                  key={item.city}
                  type="button"
                  aria-pressed={current}
                  onClick={() => onChoose(index)}
                  className={`relative min-h-[104px] cursor-pointer rounded-[20px] border-0 bg-transparent px-5 py-5 text-center transition-colors duration-300 focus-visible:outline-white ${FOCUS} ${
                    current ? "text-black" : "text-white hover:text-[#8DC63F]"
                  }`}
                >
                  <span className="block text-2xl font-extrabold leading-tight tracking-[-0.02em]">
                    {item.city}
                  </span>
                  <span className={`mt-1 block text-base ${current ? "" : "text-neutral-300"}`}>
                    {item.hours || item.area}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
