"use client";

import { useRef } from "react";
import { Archivo } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MapPin } from "lucide-react";
import { LOCATIONS } from "./locations";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

const FOCUS =
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px]";

/**
 * Map of the chosen place, then a large link back up to the enquiry form.
 *
 * @param {number} chosen      index of the chosen place in LOCATIONS
 * @param {function} onChoose  called with the index of a newly chosen place
 */
export default function OfficeMap({ chosen, onChoose }) {
  const root = useRef(null);
  const place = LOCATIONS[chosen];

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-rise]", {
          y: 28,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });

        // The map opens out as it is scrolled into view.
        gsap.fromTo(
          "[data-map]",
          { clipPath: "inset(14% 16% 14% 16% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 28px)",
            ease: "none",
            scrollTrigger: { trigger: "[data-map]", start: "top 95%", end: "top 65%", scrub: 0.5 },
          }
        );

        // The words roll up letter by letter, then the line is drawn under them.
        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: "[data-touch]", start: "top 90%", once: true },
          })
          .from("[data-letter]", { yPercent: 120, duration: 0.7, stagger: 0.035 })
          .from("[data-underline]", { scaleX: 0, duration: 0.8 }, 0.45);
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className={`${archivo.className} overflow-x-clip leading-normal`}>
      <section id="map" aria-labelledby="map-title" className="bg-black text-white">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 md:px-12 md:py-12">
          <div className="text-center">
            <p data-rise className="m-0 inline-flex items-center gap-2 rounded-full bg-[#1c2418] py-2 pl-3 pr-4 text-[15px] font-bold text-[#8DC63F]">
              <MapPin size={18} aria-hidden="true" />
              Our location
            </p>
            <h2
              id="map-title"
              data-rise
              className="m-0 mt-5 text-balance text-[clamp(36px,4.8vw,70px)] font-extrabold leading-[1.04] tracking-[-0.04em] [font-stretch:108%]"
            >
              Find us on the map
            </h2>
          </div>

          <div data-rise role="group" aria-label="Choose a location" className="mt-7 flex flex-wrap justify-center gap-2">
            {LOCATIONS.map((item, index) => (
              <button
                key={item.city}
                type="button"
                aria-pressed={index === chosen}
                onClick={() => onChoose(index)}
                className={`min-h-11 cursor-pointer rounded-full border-0 px-5 text-base font-bold transition-colors duration-300 focus-visible:outline-white ${FOCUS} ${
                  index === chosen
                    ? "bg-[#8DC63F] text-black"
                    : "bg-[#1c2418] text-white hover:bg-[#334329]"
                }`}
              >
                {item.city}
              </button>
            ))}
          </div>

          <div data-map className="relative mt-8 h-[440px] overflow-hidden rounded-[28px] bg-[#1c2418] lg:mt-10 lg:h-[540px]">
            <p className="absolute inset-0 m-0 flex items-center justify-center text-base text-neutral-300">
              Loading map
            </p>
            {/* A new key loads each place fresh, so the browser's Back button is not filled with maps. */}
            <iframe
              key={place.map}
              title={`Map of Elesco in ${place.city}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(place.map)}&z=14&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 size-full border-0 [filter:invert(0.9)_hue-rotate(180deg)_saturate(0.8)_brightness(1.35)_contrast(1.05)]"
            />
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#8DC63F] opacity-25 mix-blend-color" />
          </div>
        </div>
      </section>

      <a
        href="#contact-hero"
        data-touch
        aria-label="Get in touch: go to the enquiry form"
        className={`group block bg-[#8DC63F] px-5 py-14 text-center text-black no-underline transition-colors duration-500 hover:bg-[#34cf3a] focus-visible:-outline-offset-8 focus-visible:outline-black lg:py-20 ${FOCUS}`}
      >
        <span aria-hidden="true" className="relative inline-block text-[clamp(28px,10.6vw,184px)] font-extrabold uppercase leading-[0.95] tracking-[-0.045em] [font-stretch:112%]">
          <span className="flex overflow-hidden whitespace-pre pt-[0.04em]">
            {[..."Get in touch"].map((letter, index) => (
              <span key={index} data-letter className="block">
                <span
                  style={{ transitionDelay: `${index * 18}ms` }}
                  className="block transition-transform duration-300 group-hover:-translate-y-[0.05em] motion-reduce:transition-none"
                >
                  {letter}
                </span>
              </span>
            ))}
          </span>
          <span data-underline className="mt-[0.06em] block h-[0.07em] origin-left bg-black" />
        </span>
      </a>
    </div>
  );
}
