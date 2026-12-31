"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Archivo } from "next/font/google";

import {
  ArrowRight,
  Play,
  Pause,
  X,
} from "lucide-react";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

// ==========================================
// HERO SLIDES
// horizon: how far down the photo its green line sits. The running lights follow it.
// ==========================================

const SLIDES = [
  {
    id: 1,
    image: "/Home1.webp",
    horizon: "76.5%",
    subtitle: "Travel Green",
    title: "Electric Scooters: The Stylish Way To Travel Green And Smart",
    description:
      "Discover the future of urban mobility with Elesco electric scooters, combining modern design, everyday comfort and smarter electric performance.",
    shortTitle: "Smart Mobility, Modern Design",
    buttonText: "Book Today",
    href: "/contact",
  },
  {
    id: 2,
    image: "/Home2.webp",
    horizon: "75.58%",
    subtitle: "Ride Electric",
    title: "Effortless Speed, Zero Tailpipe Emissions",
    description:
      "Experience the freedom of electric riding with a bold design, smooth acceleration and a quieter way to navigate your everyday journeys.",
    shortTitle: "Effortless Speed, Zero Tailpipe Emissions",
    buttonText: "Book Today",
    href: "/contact",
  },
  {
    id: 3,
    image: "/Home3.webp",
    horizon: "80.08%",
    subtitle: "Ride Beyond",
    title: "Classic Elegance Meets Modern Electric Mobility",
    description:
      "Bring a touch of sophistication to your daily commute with distinctive styling, comfortable seating and the convenience of electric mobility.",
    shortTitle: "Classic Design, Electric Future",
    buttonText: "Book Today",
    href: "/contact",
  },
];

const SLIDE_DURATION = 6000;

// ==========================================
// HERO COMPONENT
// ==========================================

export default function Hero2() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const videoRef = useRef(null);

  const currentSlide = SLIDES[activeSlide];

  const nextIndex = (activeSlide + 1) % SLIDES.length;

  const nextSlide = SLIDES[nextIndex];

  // ==========================================
  // NEXT SLIDE
  // ==========================================

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % SLIDES.length);
  };

  // ==========================================
  // PREVIOUS SLIDE
  // ==========================================

  const handlePrevious = () => {
    setActiveSlide(
      (prev) => (prev - 1 + SLIDES.length) % SLIDES.length
    );
  };

  // ==========================================
  // MOBILE SWIPE
  // ==========================================

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    const differenceX =
      touchStartX.current - e.changedTouches[0].clientX;

    const differenceY =
      touchStartY.current - e.changedTouches[0].clientY;

    if (Math.abs(differenceX) < Math.abs(differenceY)) {
      return;
    }

    if (differenceX > 60) {
      handleNext();
    }

    if (differenceX < -60) {
      handlePrevious();
    }
  };

  // ==========================================
  // VIDEO POPUP
  // ==========================================

  useEffect(() => {
    if (!videoOpen) return;

    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setVideoOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [videoOpen]);

  return (
    <>
      <section
        aria-label="Elesco Electric Scooters"
        aria-roledescription="carousel"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{ "--horizon": currentSlide.horizon }}
        className={`${archivo.className} relative isolate -mt-[var(--navbar-full)] flex w-full flex-col overflow-hidden bg-[#010502] leading-normal text-white lg:min-h-[clamp(720px,100svh,1100px)]`}
      >
        {/* ====================================== */}
        {/* BACKGROUND IMAGE SLIDER */}
        {/* ====================================== */}

        <div className="absolute inset-0 z-0 overflow-hidden">
          {SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              aria-hidden="true"
              className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${
                activeSlide === index
                  ? "opacity-100"
                  : "opacity-0"
              }`}
            >
              {/* Desktop Background */}

              <div className="absolute inset-0 hidden lg:block">
                <Image
                  unoptimized
                  src={slide.image}
                  alt=""
                  fill
                  loading="eager"
                  draggable={false}
                  sizes="100vw"
                  style={{ objectPosition: `68% ${slide.horizon}`, transformOrigin: `70% ${slide.horizon}` }}
                  className={`object-cover transition-transform duration-[7000ms] ease-linear ${
                    activeSlide === index
                      ? "scale-[1.035]"
                      : "scale-100"
                  }`}
                />
              </div>

              {/* Mobile Background */}

              <div className="absolute inset-x-0 bottom-[115px] h-[300px] md:bottom-[164px] md:h-[440px] lg:hidden">
                <Image
                  unoptimized
                  src={slide.image}
                  alt=""
                  fill
                  loading="eager"
                  draggable={false}
                  sizes="100vw"
                  className={`object-cover object-[97%_center] transition-transform duration-[7000ms] ease-linear ${
                    activeSlide === index
                      ? "scale-[1.04]"
                      : "scale-100"
                  }`}
                />

                <div className="absolute inset-0 bg-gradient-to-b from-[#010502] via-transparent to-transparent" />

                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#010502] to-transparent" />
              </div>
            </div>
          ))}
        </div>

        {/* ====================================== */}
        {/* DARK GRADIENT OVERLAY */}
        {/* ====================================== */}

        <div
          className="pointer-events-none absolute inset-0 z-[1] hidden lg:block"
          style={{
            background: `
              linear-gradient(
                90deg,
                rgba(0,0,0,0.78) 0%,
                rgba(0,0,0,0.50) 28%,
                rgba(0,0,0,0.10) 55%,
                rgba(0,0,0,0.02) 100%
              )
            `,
          }}
        />

        {/* Top Navbar Gradient */}

        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-[240px]"
          style={{
            background: `
              linear-gradient(
                180deg,
                rgba(0,0,0,0.55) 0%,
                transparent 100%
              )
            `,
          }}
        />

        {/* Bottom Gradient */}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[180px] bg-gradient-to-t from-black/65 to-transparent" />

        {/* ====================================== */}
        {/* LEFT TRANSPARENT GREEN CIRCLE */}
        {/* ====================================== */}

        <div
          className="hero-circle-left pointer-events-none absolute left-0 top-0 z-[2] hidden rounded-full md:block"
          style={{
            width: "36vw",
            height: "36vw",
            transform: "translate(-51%, -3%)",
            background: `
              linear-gradient(
                145deg,
                rgba(141,198,63,0.2),
                rgba(141,198,63,0.06)
              )
            `,
          }}
        />

        {/* ====================================== */}
        {/* ANIMATED GREEN RUNNING LINES */}
        {/* ====================================== */}

        <div className="hero-running-lines pointer-events-none absolute inset-x-0 top-[calc(var(--horizon)-21px)] z-[3] hidden h-[85px] overflow-hidden lg:block">

          {/* Running Line 01 */}

          <div className="running-line running-line-one" />

          {/* Running Line 02 */}

          <div className="running-line running-line-two" />

          {/* Running Line 03 */}

          <div className="running-line running-line-three" />

          {/* Running Line 04 */}

          <div className="running-line running-line-four" />

        </div>

        {/* ====================================== */}
        {/* HERO CONTENT */}
        {/* ====================================== */}

        <div className="relative z-10 mx-auto flex w-full max-w-[1920px] flex-1 flex-col justify-start px-5 pb-[310px] pt-[calc(var(--navbar-full)+28px)] sm:px-8 md:pb-[460px] lg:justify-center lg:px-8 lg:pb-10 lg:pt-[calc(var(--navbar-full)+24px)] xl:px-9">

          <div className="w-full lg:w-[48%]">

            {/* Animated Text */}

            <div
              key={activeSlide}
              className="hero-content-animation"
            >
              {/* Subtitle */}

          <span className="hero-subtitle block w-fit bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] bg-clip-text text-lg font-bold text-transparent lg:text-xl">
  {currentSlide.subtitle}
</span>

              {/* Heading */}

              <h1 className="hero-heading  m-0 mt-3 max-w-[14em] text-balance text-[clamp(35px,3.7vw,70px)] md:max-lg:text-[39px] font-bold leading-[1.04] tracking-[-0.045em] text-white ">
                {currentSlide.title}
              </h1>

              {/* Description */}

              <p className="hero-description m-0 mt-5 max-w-[56ch] text-[17px] leading-relaxed text-neutral-300 ">
                {currentSlide.description}
              </p>
            </div>

            {/* ====================================== */}
            {/* HERO BUTTONS */}
            {/* ====================================== */}

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-10">

              {/* Book Today */}

              <Link
                href={currentSlide.href}
                className="group relative inline-flex min-h-14 items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#0AC652_100%)] px-8 text-base font-bold text-black no-underline transition-colors duration-300 hover:bg-[#34cf3a] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white lg:px-10 lg:text-lg"
              >
                <span className="relative z-10">
                  {currentSlide.buttonText}
                </span>

                <span className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />
              </Link>

              {/* Play Video */}

              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="group flex cursor-pointer items-center gap-4 border-0 bg-transparent text-left"
              >
                {/* Play Circle */}

                <span className="relative flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full border-2 border-[#8DC63F]  transition-all duration-300 group-hover:bg-[#8DC63F] group-hover:text-black md:h-[55px] md:w-[55px]">

                  <span className="play-pulse absolute inset-0 rounded-full border border-[#8DC63F]" />

                  <Play
                    size={19}
                    fill="currentColor"
                    strokeWidth={0}
                    className="ml-1"
                  />
                </span>

                {/* Video Text */}

                <span className="flex flex-col gap-1">
                  <span className="text-[15px] text-neutral-300 md:text-base">
                    Play Video
                  </span>

                  <span className="bg-transparent bg-clip-text text-white transition-colors duration-300 group-hover:bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#0AC652_100%)] group-hover:text-transparent">
                    Watch Elesco Intro
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* ====================================== */}
        {/* NEXT SLIDE PREVIEW */}
        {/* ====================================== */}

        <div className="relative z-20 mx-auto w-full max-w-[1920px] px-5 sm:px-8 lg:px-8 xl:px-9">

          <div className="relative flex h-[115px] w-full max-w-[920px] items-stretch md:mb-7 md:h-[136px] md:w-[55%] lg:h-[150px] lg:w-[50%]">

            {/* Progress Track */}

            <div className="absolute inset-x-0 top-0 z-10 h-[1px] bg-white/35">

              {/* Animated Progress */}

              <div
                key={activeSlide}
                onAnimationEnd={handleNext}
                className="hero-progress absolute left-0 top-0 h-[2px] w-full origin-left"
                style={{
                  animationDuration: `${SLIDE_DURATION}ms`,
                  animationPlayState:
                    isPaused || videoOpen ? "paused" : "running",
                }}
              />
            </div>

            {/* Left Content */}

            <button
              type="button"
              onClick={handleNext}
              className="group flex min-w-0 flex-1 cursor-pointer flex-col items-start justify-between border-0 bg-transparent py-4 pr-4 text-left md:py-6"
            >
              <span
                key={nextSlide.id}
                className="next-title-animation text-[17px] font-bold leading-[1.3] tracking-[-0.025em] text-white transition-colors duration-300 bg-transparent bg-clip-text text-white transition-colors duration-300 group-hover:bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#0AC652_100%)] group-hover:text-transparent md:text-[21px] lg:text-[25px]"
              >
                {nextSlide.shortTitle}
              </span>

              <span className="inline-flex items-center gap-3 text-base font-bold text-white transition-colors duration-300 bg-transparent bg-clip-text text-white transition-colors duration-300 group-hover:bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#0AC652_100%)] group-hover:text-transparent">
                Next Slide

                <ArrowRight
                  size={23}
                  strokeWidth={1.7}
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              </span>
            </button>

            {/* Next Slide Thumbnail */}

            <button
              type="button"
              onClick={handleNext}
              aria-label="View next scooter"
              className="group relative aspect-square h-full shrink-0 cursor-pointer overflow-hidden rounded-b-[24px] border-0 bg-[#101510]"
            >
              {SLIDES.map((slide, index) => (
                <Image
                  unoptimized
                  key={slide.id}
                  src={slide.image}
                  alt={slide.shortTitle}
                  fill
                  sizes="170px"
                  className={`object-cover object-[90%_center] transition-all duration-700 group-hover:scale-110 ${
                    index === nextIndex
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                />
              ))}

              <span className="absolute inset-0 bg-black/20 transition-opacity duration-300 group-hover:opacity-0" />
            </button>
          </div>
        </div>

        {/* ====================================== */}
        {/* SLIDER INDICATORS */}
        {/* ====================================== */}

        <div className="absolute bottom-8 right-8 z-30 hidden items-center gap-4 lg:flex">

          {SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={
                activeSlide === index ? "true" : undefined
              }
              onClick={() => setActiveSlide(index)}
              className={`h-[4px] cursor-pointer rounded-full border-0 transition-all duration-500 ${
                activeSlide === index
                  ? "w-12 bg-[#8DC63F]"
                  : "w-5 bg-white/35 hover:bg-white"
              }`}
            />
          ))}

          {/* Pause Button */}

          <button
            type="button"
            aria-label={isPaused ? "Play slider" : "Pause slider"}
            onClick={() => setIsPaused((prev) => !prev)}
            className="ml-2 flex h-11 w-11 cursor-pointer motion-reduce:hidden items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-sm transition-all duration-300 hover:border-[#8DC63F] hover:text-[#8DC63F]"
          >
            {isPaused ? (
              <Play size={16} fill="currentColor" />
            ) : (
              <Pause size={16} fill="currentColor" />
            )}
          </button>
        </div>
      </section>

      {/* ====================================== */}
      {/* VIDEO POPUP */}
      {/* ====================================== */}

      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Elesco introduction video"
          onClick={() => setVideoOpen(false)}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 px-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[1100px]"
          >
            <button
              type="button"
              aria-label="Close video"
              onClick={() => setVideoOpen(false)}
              className="absolute -top-14 right-0 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#8DC63F] text-black transition-all duration-300 hover:rotate-90 hover:bg-white"
            >
              <X size={23} />
            </button>

            <video
              ref={videoRef}
              src="/elesco-intro.mp4"
              controls
              autoPlay
              playsInline
              className="aspect-video w-full rounded-2xl bg-black object-contain"
            />
          </div>
        </div>
      )}

      {/* ====================================== */}
      {/* CUSTOM ANIMATIONS */}
      {/* ====================================== */}

      <style jsx>{`
        /* Green Running Lines */

        .hero-running-lines {
          mask-image: linear-gradient(
            90deg,
            black 0%,
            black 36%,
            transparent 50%,
            transparent 88%,
            black 96%
          );

          -webkit-mask-image: linear-gradient(
            90deg,
            black 0%,
            black 36%,
            transparent 50%,
            transparent 88%,
            black 96%
          );
        }

        .running-line {
          position: absolute;
          left: 0;
          width: 45%;
          height: 2px;
          border-radius: 100px;

          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(0, 255, 65, 0.1) 20%,
            #12e84c 65%,
            #a3ff74 90%,
            #ffffff 96%,
            transparent 100%
          );

          filter: drop-shadow(0 0 3px #00ff40)
            drop-shadow(0 0 8px #00ff40)
            drop-shadow(0 0 16px #00bb33);

          will-change: transform;

          animation: runningLight 3s linear infinite;
        }

        .running-line-one {
          top: 20px;
          height: 3px;
          animation-duration: 2.8s;
        }

        .running-line-two {
          top: 36px;
          height: 2px;
          opacity: 0.8;
          animation-duration: 3.8s;
          animation-delay: -1.5s;
        }

        .running-line-three {
          top: 54px;
          height: 4px;
          opacity: 0.55;
          animation-duration: 4.2s;
          animation-delay: -2.4s;
        }

        .running-line-four {
          top: 14px;
          height: 1px;
          opacity: 0.75;
          animation-duration: 2.2s;
          animation-delay: -1.2s;
        }

        @keyframes runningLight {
          0% {
            transform: translate3d(-110%, 0, 0);
          }

          100% {
            transform: translate3d(240%, 0, 0);
          }
        }

        /* Subtitle Animation */

        .hero-subtitle {
          animation: heroRise 0.7s ease-out both;
        }

        /* Heading Animation */

        .hero-heading {
          animation: heroRise 0.9s
            cubic-bezier(0.22, 1, 0.36, 1) 0.12s both;
        }

        /* Description Animation */

        .hero-description {
          animation: heroRise 0.9s
            cubic-bezier(0.22, 1, 0.36, 1) 0.25s both;
        }

        @keyframes heroRise {
          from {
            opacity: 0;
            transform: translateY(35px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Slide Progress Bar */

        .hero-progress {
          background: linear-gradient(
            90deg,
            #8DC63F,
            #34cf3a
          );

          box-shadow:
            0 0 6px rgba(141, 198, 63, 0.8),
            0 0 15px rgba(141, 198, 63, 0.5);

          animation-name: slideProgress;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }

        @keyframes slideProgress {
          from {
            transform: scaleX(0);
          }

          to {
            transform: scaleX(1);
          }
        }

        /* Play Button Pulse */

        .play-pulse {
          animation: playPulse 2s ease-out infinite;
        }

        @keyframes playPulse {
          0% {
            transform: scale(1);
            opacity: 0.7;
          }

          100% {
            transform: scale(1.55);
            opacity: 0;
          }
        }

        /* Next Slide Text */

        .next-title-animation {
          animation: nextTitle 0.6s ease-out both;
        }

        @keyframes nextTitle {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }

          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          /* Without the progress bar the slides only change by hand. */
          .hero-progress,
          .running-line,
          .play-pulse,
          .hero-heading,
          .hero-subtitle,
          .hero-description,
          .next-title-animation {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}