"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Archivo } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, BatteryCharging, Route, Gauge, Timer } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const archivo = Archivo({ subsets: ["latin", "latin-ext"], axes: ["wdth"], display: "swap" });

const BUTTON = "group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full border-2 border-solid border-[#8DC63F] px-3.5 text-[15px] font-bold no-underline transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white sm:px-8 sm:text-base";

export default function RideUpgrade({
  image = "/elesco-banner.webp",
  storeHref = "/contact",
  rideHref = "/contact",
  specs = {}, // for example { battery: "...", chargeTime: "...", range: "140 km", speed: "80 km/h" }
}) {
  const root = useRef(null);
  const features = [
    [BatteryCharging, specs.battery, "Battery capacity"],
    [Timer, specs.chargeTime, "Charging time"],
    [Route, specs.range, "Range per charge"],
    [Gauge, specs.speed, "Top speed"],
  ];

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const once = (trigger, start = "top 82%") => ({ trigger, start, once: true });
      gsap.from("[data-line]", { y: 36, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: once("header") });
      // The banner opens from its middle, then the light comes up on the scooter.
      gsap.timeline({ scrollTrigger: once("[data-banner]", "top 78%") })
        .from("[data-banner]", { clipPath: "inset(0% 38% 0% 38% round 28px)", duration: 1.2, ease: "power3.inOut", clearProps: "clipPath" })
        .from("[data-light]", { opacity: 0, duration: 0.9, ease: "power2.out" }, 0.8);
      // The photo drifts closer as the page scrolls.
      gsap.fromTo("[data-photo]", { scale: 1.1 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-banner]", start: "top bottom", end: "bottom 30%", scrub: 0.5 } });
      gsap.from("[data-tile]", { y: 50, autoAlpha: 0, duration: 0.7, stagger: 0.09, ease: "power3.out", scrollTrigger: once("dl", "top 88%") });
      gsap.from("[data-icon]", { scale: 0, rotation: -40, duration: 0.7, stagger: 0.09, ease: "back.out(1.9)", scrollTrigger: once("dl", "top 88%"), delay: 0.25 });
    });
  }, { scope: root });

  return (
    <section ref={root} aria-labelledby="upgrade-title" className={`${archivo.className} overflow-hidden bg-[#0d110b] px-5 py-16 text-center leading-normal text-white sm:px-8 sm:py-12`}>
      <div className="mx-auto max-w-[1540px]">
        <header className="mx-auto mb-9 max-w-5xl md:mb-9">
          <span data-line className="block text-lg font-bold text-[#8DC63F]">
            Ride Upgrade
          </span>
          <h2 id="upgrade-title" data-line className="m-0 mt-3 text-balance text-[clamp(38px,5.8vw,72px)] font-extrabold leading-[1.01] tracking-[-0.045em] [font-stretch:108%]">
            Go Electric with <span className="text-[#8DC63F]">Elesco</span>
          </h2>
          <p data-line className="mx-auto mb-0 mt-5 max-w-xl text-pretty text-lg leading-relaxed text-neutral-300">
            From the morning commute to a quick trip across town, see how an
            Elesco electric scooter fits into your day.
          </p>
        </header>

        <div data-banner className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#090909] sm:aspect-[2.2/1] lg:aspect-[3.1/1] lg:rounded-[40px]">
          <Image
            unoptimized
            data-photo
            src={image}
            alt="Dark blue Elesco electric scooter surrounded by green leaves"
            fill
            sizes="(max-width: 640px) 170vw, (max-width: 1600px) 100vw, 1540px"
            className="object-cover object-center"
          />
          {/* Green light from both sides. Screen blending leaves the scooter clear. */}
          <div data-light aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_34%_95%_at_0%_45%,rgba(141,198,63,0.62),transparent),radial-gradient(ellipse_34%_95%_at_100%_45%,rgba(141,198,63,0.62),transparent)] mix-blend-screen" />
        </div>

        <dl className="mx-auto mb-0 mt-4 grid max-w-[1540px] grid-cols-2 gap-3 md:grid-cols-4 lg:mt-5 lg:gap-5">
          {features.map(([Icon, value, label]) => (
            <div key={label} data-tile className="flex">
              <div className="group flex w-full flex-col items-center justify-center rounded-[28px] bg-[#1a2115] px-3 py-7 transition-colors duration-300 hover:bg-[#8DC63F] hover:text-black lg:py-9">
                <dt className="contents">
                  <span data-icon aria-hidden="true" className="mb-4 flex size-16 items-center justify-center rounded-full bg-[#8DC63F] text-black lg:size-[76px]">
                    <Icon className="size-8 lg:size-9" strokeWidth={1.7} />
                  </span>
                  <span className={value ? "order-last mt-1 text-base text-neutral-300 transition-colors duration-300 group-hover:text-black" : "text-balance text-lg font-bold leading-tight tracking-[-0.02em] lg:text-2xl"}>
                    {label}
                  </span>
                </dt>
                {value && (
                  <dd className="m-0 text-[clamp(24px,3vw,42px)] font-extrabold leading-tight tracking-[-0.04em] [font-stretch:106%]">
                    {value}
                  </dd>
                )}
              </div>
            </div>
          ))}
        </dl>

        <p className="mx-auto mb-0 mt-9 max-w-xl text-pretty text-base leading-relaxed text-neutral-300 md:text-lg">
          Specifications vary by model. Visit an Elesco showroom to compare
          scooters and take your favorite for a test ride.
        </p>

        <div className="mt-8 flex items-center justify-center gap-3 before:h-0.5 before:flex-1 before:rounded-full before:bg-[linear-gradient(90deg,transparent,#8DC63F)] after:h-0.5 after:flex-1 after:rounded-full after:bg-[linear-gradient(90deg,#8DC63F,transparent)] sm:gap-6">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            <Link href={storeHref} className={`${BUTTON} bg-transparent text-white hover:bg-[#263a17]`}>
              Find a Store
            </Link>
            <Link href={rideHref} className={`${BUTTON} bg-[#8DC63F] text-black hover:border-[#34cf3a] hover:bg-[#34cf3a]`}>
              Book a Test Ride
              <ArrowRight size={20} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none max-sm:hidden" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
