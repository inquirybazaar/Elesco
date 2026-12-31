"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Archivo } from "next/font/google";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import {
  ArrowRight,
  BatteryCharging,
  Route,
  Gauge,
  Timer,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// ==========================================
// GOOGLE FONT
// ==========================================

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

// ==========================================
// BUTTON STYLE
// ==========================================

const BUTTON =
  "group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full border-2 border-solid border-[#8DC63F] px-3.5 text-[15px] font-bold no-underline transition-all duration-300 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white sm:px-8 sm:text-base";

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function RideUpgrade({
  image = "/elesco-banner.webp",
  storeHref = "/contact",
  rideHref = "/contact",

  // Sample specifications
  specs = {
    battery: "5 kWh",
    chargeTime: "4–5 Hours",
    range: "140 km",
    speed: "80 km/h",
  },
}) {
  const root = useRef(null);

  // ==========================================
  // PRODUCT FEATURES
  // ==========================================

  const features = [
    {
      icon: Gauge,
      value: specs.speed,
      label: "Top Speed",
    },
    {
      icon: Route,
      value: specs.range,
      label: "Range Per Charge",
    },
    {
      icon: Timer,
      value: specs.chargeTime,
      label: "Charging Time",
    },
    {
      icon: BatteryCharging,
      value: specs.battery,
      label: "Battery Capacity",
    },
  ];

  // ==========================================
  // GSAP ANIMATIONS
  // ==========================================

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const once = (trigger, start = "top 82%") => ({
            trigger,
            start,
            once: true,
          });

          // Heading Animation

          gsap.from("[data-line]", {
            y: 36,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: once("header"),
          });

          // Banner Reveal Animation

          gsap
            .timeline({
              scrollTrigger: once(
                "[data-banner]",
                "top 78%"
              ),
            })
            .from("[data-banner]", {
              clipPath:
                "inset(0% 38% 0% 38% round 28px)",
              duration: 1.2,
              ease: "power3.inOut",
              clearProps: "clipPath",
            })
            .from(
              "[data-light]",
              {
                opacity: 0,
                duration: 0.9,
                ease: "power2.out",
              },
              0.8
            );

          // Image Scroll Zoom

          gsap.fromTo(
            "[data-photo]",
            {
              scale: 1.1,
            },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-banner]",
                start: "top bottom",
                end: "bottom 30%",
                scrub: 0.5,
              },
            }
          );

          // Features Entrance Animation

          gsap.from("[data-tile]", {
            y: 50,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: once("dl", "top 88%"),
          });

          // Feature Icons Animation

          gsap.from("[data-icon]", {
            scale: 0,
            rotation: -40,
            duration: 0.8,
            stagger: 0.12,
            ease: "back.out(1.9)",
            scrollTrigger: once("dl", "top 88%"),
            delay: 0.25,
          });

          // Bottom Content Animation

          gsap.from("[data-bottom]", {
            y: 30,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: once(
              "[data-cta]",
              "top 95%"
            ),
          });
        }
      );

      return () => mm.revert();
    },
    {
      scope: root,
    }
  );

  return (
    <section
      ref={root}
      aria-labelledby="upgrade-title"
      className={`${archivo.className} overflow-hidden bg-[#1C1C1C] px-5 py-14 text-center leading-normal text-white sm:px-8 md:py-16 lg:py-20`}
    >
      <div className="mx-auto max-w-[1540px]">

        {/* ====================================== */}
        {/* SECTION HEADING */}
        {/* ====================================== */}

        <header className="mx-auto mb-10 max-w-5xl md:mb-14">

          {/* Subtitle */}

          <span
            data-line
            className="inline-block bg-gradient-to-r from-[#14BD50] to-[#A5F500] bg-clip-text text-[15px] font-semibold text-transparent md:text-[17px]"
          >
            Ride Upgrade
          </span>

          {/* Main Heading */}

          <h2
            id="upgrade-title"
            data-line
            className="m-0 mt-3 text-balance text-[clamp(34px,4vw,58px)] font-bold leading-[1.12] tracking-[-0.035em] text-white"
          >
            Go Electric with Elesco
          </h2>

          {/* Description */}

          <p
            data-line
            className="mx-auto mb-0 mt-5 max-w-[650px] text-pretty text-[15px] leading-[1.7] text-[#B8B8B8] md:text-[17px] lg:text-[18px]"
          >
            From the morning commute to a quick trip across
            town, see how an Elesco electric scooter fits
            into your day.
          </p>
        </header>

        {/* ====================================== */}
        {/* PRODUCT BANNER */}
        {/* ====================================== */}

        <div
          data-banner
          className="relative aspect-[4/3] w-full overflow-hidden bg-[#090909] sm:aspect-[2.2/1] lg:aspect-[3.1/1]"
        >
          <Image
            unoptimized
            data-photo
            src={image}
            alt="Dark blue Elesco electric scooter surrounded by green leaves"
            fill
            draggable={false}
            sizes="(max-width: 640px) 170vw, (max-width: 1600px) 100vw, 1540px"
            className="object-cover object-center"
          />

          {/* Green Side Lighting */}

          <div
            data-light
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-screen"
            style={{
              background: `
                radial-gradient(
                  ellipse 34% 95% at 0% 45%,
                  rgba(22,189,80,0.18),
                  transparent
                ),
                radial-gradient(
                  ellipse 34% 95% at 100% 45%,
                  rgba(22,189,80,0.18),
                  transparent
                )
              `,
            }}
          />
        </div>

        {/* ====================================== */}
        {/* PRODUCT FEATURES */}
        {/* ====================================== */}

        <dl className="mx-auto mb-0 mt-10 grid max-w-[1450px] grid-cols-2 gap-x-4 gap-y-12 py-5 sm:mt-12 md:mt-14 md:grid-cols-4 md:gap-6 lg:mt-16 lg:py-6">
          {features.map(
            ({ icon: Icon, value, label }) => (
              <div
                key={label}
                data-tile
                className="group flex flex-col items-center justify-center text-center"
              >
                <dt className="contents">

                  {/* Green Outline Icon */}

                  <span
                    data-icon
                    aria-hidden="true"
                    className="mb-5 flex h-[50px] w-[50px] items-center justify-center text-[#16BD50] sm:h-[56px] sm:w-[56px] md:mb-6 lg:h-[68px] lg:w-[68px]"
                  >
                    <Icon
                      strokeWidth={1.5}
                      className="h-full w-full transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-110 group-hover:text-[#8DC63F] motion-reduce:transition-none"
                    />
                  </span>

                  {/* Feature Label */}

                  <span className="order-last mt-2 text-[14px] font-medium leading-[1.4] text-[#B8B8B8] transition-colors duration-300 group-hover:text-white sm:text-[16px] md:mt-3 md:text-[18px] lg:text-[21px]">
                    {label}
                  </span>
                </dt>

                {/* Specification Value */}

                <dd className="m-0 whitespace-nowrap text-[clamp(26px,3.6vw,54px)] font-bold leading-[1.1] tracking-[-0.035em] text-white">
                  {value}
                </dd>
              </div>
            )
          )}
        </dl>

        {/* ====================================== */}
        {/* BOTTOM DESCRIPTION */}
        {/* ====================================== */}

        <div data-cta>
          <p
            data-bottom
            className="mx-auto mb-0 mt-8 max-w-[750px] text-pretty text-[15px] leading-[1.7] text-[#B8B8B8] md:mt-10 md:text-[17px]"
          >
            Specifications vary by model. Visit an Elesco
            showroom to compare scooters and take your
            favorite for a test ride.
          </p>

          {/* ====================================== */}
          {/* CTA BUTTONS */}
          {/* ====================================== */}

          <div
            data-bottom
            className="mt-8 flex items-center justify-center gap-3 md:mt-11 md:gap-5"
          >
            {/* Left Divider */}

            <div className="h-px flex-1 bg-white/20" />

            {/* Buttons */}

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">

              {/* Find a Store */}

              <Link
                href={storeHref}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-white px-5 py-3 text-[14px] font-semibold text-black no-underline transition-all duration-300 hover:bg-[#8DC63F] hover:text-black sm:min-h-[54px] sm:px-9 sm:text-[16px]"
              >
                Find a Store
              </Link>

              {/* Book a Test Ride */}

              <Link
                href={rideHref}
                className="group relative inline-flex min-h-[48px] items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-3 text-[14px] font-semibold text-black no-underline transition-all duration-300 hover:brightness-110 sm:min-h-[54px] sm:px-9 sm:text-[16px]"
                style={{
                  background:
                    "linear-gradient(105deg, #A5FA00 0%, #62E824 45%, #0AC652 100%)",
                }}
              >
                Book a Test Ride

                <ArrowRight
                  size={19}
                  aria-hidden="true"
                  className="hidden transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none sm:block"
                />
              </Link>
            </div>

            {/* Right Divider */}

            <div className="h-px flex-1 bg-white/20" />
          </div>
        </div>
      </div>
    </section>
  );
}