"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Archivo } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const archivo = Archivo({ subsets: ["latin", "latin-ext"], axes: ["wdth"], display: "swap" });

const features = [
  {
    id: "01",
    title: "Thunder Pro",
    subtitle: "Experience Electric",
    heading: "Thunder Pro",
    description:
      "A distinctive burgundy finish and retro-inspired design bring a fresh look to everyday mobility.",
    highlight: "A bold expression of electric mobility",
    image: "/elesco/4.webp",
  },
  {
    id: "02",
    title: "Premium Finish",
    subtitle: "Attention to Detail",
    heading: "Refined Design",
    description:
      "A sophisticated bronze finish and coordinated saddle bring a distinctive character to every ride.",
    highlight: "Premium styling in every detail",
    image: "/elesco/3.webp",
  },
  {
    id: "03",
    title: "G Classic",
    subtitle: "Timeless Design",
    heading: "Classic Elegance",
    description:
      "A distinctive combination of classic styling, elegant curves and contemporary electric mobility.",
    highlight: "Classic styling meets electric mobility",
    image: "/elesco/2.webp",
  },
  {
    id: "04",
    title: "Sporty Styling",
    subtitle: "Bold & Dynamic",
    heading: "Sharp Lines",
    description:
      "Angular panels and striking red accents give this electric scooter a distinctive sporty appearance.",
    highlight: "Designed for modern urban mobility",
    image: "/elesco/1.webp",
  },
];

/** One scooter at a time in a wide photo, chosen with the four cards below it. */
export default function ElescoShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const root = useRef(null);
  const first = useRef(true);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-stage]", { y: 80, scale: 0.95, autoAlpha: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
      gsap.from("[data-card]", { y: 60, autoAlpha: 0, duration: 0.8, stagger: 0.09, ease: "power3.out", scrollTrigger: { trigger: "[data-cards]", start: "top 92%", once: true } });
    });
  }, { scope: root });

  // The words of the chosen scooter rise in one after another.
  useGSAP(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo("[data-active] > *, [data-highlight]", { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, ease: "power3.out" });
  }, { scope: root, dependencies: [activeIndex], revertOnUpdate: true });

  return (
    <section ref={root} aria-label="Elesco scooter designs" className={`${archivo.className} overflow-hidden bg-[#131712] px-5 py-16 leading-normal text-white sm:px-8 sm:py-12`}>
      <div className="mx-auto max-w-[1540px]">
        <div data-stage className="relative h-[660px] overflow-hidden rounded-[28px] bg-[#04070a] sm:h-[580px] lg:h-[clamp(500px,42vw,440px)] lg:rounded-[40px]">
          {/* Photos. Below the text on small screens, across the whole stage on large ones. */}
          {features.map((item, index) => {
            const isActive = activeIndex === index;
            return (
              <div
                key={item.id}
                aria-hidden={!isActive}
                className={`absolute inset-x-0 bottom-[76px] h-[300px] overflow-hidden transition-opacity duration-700 motion-reduce:transition-none sm:h-[340px] lg:inset-0 lg:h-auto ${isActive ? "opacity-100" : "opacity-0"}`}
              >
                <Image
                  unoptimized
                  src={item.image}
                  alt={item.title}
                  fill
                  loading="lazy"
                  draggable={false}
                  sizes="100vw"
                  className={`object-cover object-[31%_center] transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:object-[17%_center] lg:object-center ${isActive ? "scale-100" : "scale-110"}`}
                />
              </div>
            );
          })}

          {/* Green light behind the words, and a soft join between text and photo on small screens. */}
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_80%_40%_at_50%_0%,rgba(141,198,63,0.3),transparent)] lg:bg-[radial-gradient(ellipse_44%_90%_at_100%_40%,rgba(141,198,63,0.34),transparent)]" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-[280px] h-24 bg-[linear-gradient(transparent,#04070a_70%,transparent)] opacity-70 sm:bottom-[350px] lg:hidden" />

          {/* Words */}
          <div className="absolute inset-x-6 top-8 grid sm:inset-x-10 sm:top-10 lg:left-[60.5%] lg:right-[2.5%] lg:top-1/2 lg:-translate-y-1/2">
            {features.map((item, index) => {
              const isActive = activeIndex === index;
              return (
                <div key={item.id} data-active={isActive ? "" : undefined} className={`col-start-1 row-start-1 self-center ${isActive ? "" : "invisible"}`}>
                  <p className="m-0 text-lg font-bold text-[#8DC63F]">{item.subtitle}</p>
                  <h2 className="m-0 mt-2 text-balance text-[clamp(42px,5.4vw,88px)] font-extrabold leading-[0.98] tracking-[-0.05em] [font-stretch:108%]">{item.heading}</h2>
                  <p className="m-0 mt-4 max-w-[40ch] text-[17px] leading-relaxed text-neutral-200 lg:mt-5 lg:text-lg">{item.description}</p>
                </div>
              );
            })}
          </div>

          {/* Highlight */}
          <div className="absolute bottom-5 left-5 right-5 flex lg:bottom-8 lg:left-8">
            <p data-highlight className="m-0 flex min-h-12 items-center gap-2.5 rounded-full bg-[#8DC63F] py-1.5 pl-1.5 pr-5 text-[15px] font-bold leading-tight text-black sm:text-base">
              <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-black text-[#8DC63F]"><Zap size={18} fill="currentColor" /></span>
              {features[activeIndex].highlight}
            </p>
          </div>
        </div>

        {/* Cards */}
        <div data-cards role="group" aria-label="Explore Elesco scooters" className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4 lg:mt-5 lg:gap-5">
          {features.map((item, index) => {
            const isActive = activeIndex === index;
            return (
              <div key={item.id} data-card className="flex">
                <button
                  type="button"
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={`flex  w-full cursor-pointer flex-col rounded-[24px] border-0 p-5 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white  lg:rounded-[28px] md:p-5 ${isActive ? "bg-[#8DC63F] text-black" : "bg-[#222b1b] text-white"}`}
                >
                  <span aria-hidden="true" className={`text-[clamp(44px,4.6vw,62px)] font-extrabold leading-none tracking-[-0.06em] tabular-nums transition-colors duration-300 [font-stretch:108%] ${isActive ? "text-black" : "text-[#567539]"}`}>{item.id}</span>
                  <span className="mt- pt-5 text-[19px] font-bold leading-tight tracking-[-0.02em] lg:text-2xl">{item.title}</span>
                  <span className={`mt-1 text-[15px] leading-snug transition-colors duration-300 lg:text-base ${isActive ? "text-black" : "text-neutral-300"}`}>{item.subtitle}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
