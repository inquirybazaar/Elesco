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
      gsap.from("[data-stage]", { y: 40, scale: 0.97, autoAlpha: 0, duration: 0.6, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top bottom", once: true } });
      gsap.from("[data-card]", { y: 32, autoAlpha: 0, duration: 0.5, stagger: 0.05, ease: "power3.out", scrollTrigger: { trigger: "[data-cards]", start: "top bottom", once: true } });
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
  <section
    ref={root}
    aria-label="Elesco scooter designs"
    className={`${archivo.className} overflow-hidden bg-[#1B1B1B] pt-5 leading-normal text-white`}
  >
    {/* ====================================== */}
    {/* MAIN BANNER */}
    {/* ====================================== */}

    <div
      data-stage
      className="relative h-[450px] w-full overflow-hidden bg-[#080B0D] sm:h-[480px] "
    >
      {/* Background Images */}

      {features.map((item, index) => {
        const isActive = activeIndex === index;

        return (
          <div
            key={item.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 overflow-hidden transition-opacity duration-[900ms] ease-in-out motion-reduce:transition-none ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              unoptimized
              src={item.image}
              alt={item.title}
              fill
              loading="eager"
              draggable={false}
              sizes="100vw"
              className={`object-cover object-[38%_center] transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:object-center ${
                isActive ? "scale-100" : "scale-[1.08]"
              }`}
            />
          </div>
        );
      })}

      {/* Desktop Dark Overlay */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background: `
            linear-gradient(
              90deg,
              rgba(0,0,0,0.55) 0%,
              rgba(0,0,0,0.28) 30%,
              rgba(0,0,0,0.05) 65%,
              rgba(0,0,0,0.20) 100%
            )
          `,
        }}
      />

      {/* Mobile Dark Overlay */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/85 via-black/10 to-black/40 md:hidden"
      />

      {/* ====================================== */}
      {/* BANNER CONTENT */}
      {/* ====================================== */}

      <div className="relative z-10 mx-auto h-full max-w-[1400px] ">
        <div className="absolute right-5 top-8 w-[90%] max-w-[520px] text-right sm:right-10 md:right-[8%] md:top-[15%] lg:right-[10%]">

  {/* Vertical White Line */}
  <div className="relative grid border-r border-white/70 py-1 pr-3 md:pr-4">
    {features.map((item, index) => {
      const isActive = activeIndex === index;

      return (
        <div
          key={item.id}
          data-active={isActive ? "" : undefined}
          aria-hidden={!isActive}
          className={`col-start-1 row-start-1 self-start ${
            isActive ? "visible" : "invisible"
          }`}
        >
          {/* Subtitle */}
          <p className="m-0 inline-block bg-gradient-to-r from-[#17C451] to-[#A2F500] bg-clip-text text-[13px] font-medium text-transparent md:text-[14px]">
            {item.subtitle}
          </p>

          {/* Heading */}
          <h2 className="m-0 mt-2 text-[32px] font-bold leading-[1.1] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[clamp(40px,3vw,54px)]">
            {item.heading}
          </h2>

          {/* Description */}
          <p className="m-0 ml-auto mt-3 max-w-[480px] text-[13px] font-semibold leading-[1.6] text-white md:text-[15px] lg:text-[16px]">
            {item.description}
          </p>
        </div>
      );
    })}
  </div>
</div>

        {/* ====================================== */}
        {/* BOTTOM RIGHT GREEN HIGHLIGHT */}
        {/* ====================================== */}

        <div className="absolute bottom-6 right-5 left-5 flex justify-end sm:right-10 sm:left-auto md:bottom-[9%] lg:right-[5%]">
          <p
            data-highlight
            className="m-0 inline-flex min-h-[32px] items-center justify-center rounded-full px-5 py-2 text-center text-[12px] font-medium leading-tight text-black sm:px-8 md:px-11 md:text-[14px]"
            style={{
              background:
                "linear-gradient(100deg, #12BC50 0%, #59E825 48%, #A8FA00 100%)",
            }}
          >
            {features[activeIndex].highlight}*
          </p>
        </div>
      </div>
    </div>

    {/* ====================================== */}
    {/* LOWER FEATURE CARDS */}
    {/* ====================================== */}

    <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-0">
      <div
        data-cards
        role="group"
        aria-label="Explore Elesco scooters"
        className="grid grid-cols-2 gap-0 md:grid-cols-4"
      >
        {features.map((item, index) => {
          const isActive = activeIndex === index;

          return (
            <div
              key={item.id}
              data-card
              className="relative flex"
            >
              <button
                type="button"
                aria-pressed={isActive}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className="group relative flex  w-full cursor-pointer flex-col items-start border-0 border-b border-l border-solid border-white/15 bg-[#1B1B1B] px-4 py-6 text-left outline-none transition-all duration-500 focus-visible:outline-2 focus-visible:outline-[#20C65A] md:border-b-0 md:px-5"
              >
                {/* ================================= */}
                {/* ACTIVE GREEN BORDER */}
                {/* ================================= */}

                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -left-[1px] top-0 z-10 h-full w-[1.5px] origin-top bg-[#20CF59] transition-all duration-500 ease-in-out ${
                    isActive
                      ? "scale-y-100 opacity-100"
                      : "scale-y-0 opacity-0"
                  }`}
                  style={{
                    boxShadow: isActive
                      ? `
                        0 0 4px rgba(32,207,89,1),
                        0 0 9px rgba(32,207,89,0.85),
                        0 0 18px rgba(32,207,89,0.55),
                        0 0 25px rgba(32,207,89,0.25)
                      `
                      : "none",
                  }}
                />

                {/* Subtle Green Light */}

                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-0 top-0 h-full w-[18px] bg-gradient-to-r from-[#20CF59]/10 to-transparent transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* ================================= */}
                {/* CARD TITLE */}
                {/* ================================= */}

                <span
                  className={`relative z-10 text-[15px] font-bold leading-[1.3] tracking-[-0.015em] transition-colors duration-300 md:text-[16px] lg:text-[17px] ${
                    isActive
                      ? "text-[#20C65A]"
                      : "text-white group-hover:text-[#20C65A]"
                  }`}
                >
                  {item.title}
                </span>

                {/* ================================= */}
                {/* CARD DESCRIPTION */}
                {/* ================================= */}

                <span className="relative z-10 mt-1.5 block max-w-[300px] text-[12px] font-normal leading-[1.7] text-[#E0E0E0] sm:text-[13px] lg:text-[14px]">
                  {item.description}
                </span>

                {/* ================================= */}
                {/* LARGE CARD NUMBER */}
                {/* ================================= */}

                <span
                  aria-hidden="true"
                  className="relative z-10 mt-auto block pt-5 text-[36px] font-bold leading-none tracking-[-0.04em] text-[#454545] tabular-nums transition-colors duration-500 md:text-[44px] lg:text-[48px]"
                >
                  {item.id}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);
}
