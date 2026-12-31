"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AnimatedHeading({
  children,
  as: Tag = "h2",
  className = "",
  delay = 0,
  stagger = 0.025,
  ...props
}) {
  const headingRef = useRef(null);

  useLayoutEffect(() => {
    const heading = headingRef.current;

    if (!heading) return;

    const ctx = gsap.context(() => {
      const letters = heading.querySelectorAll(".animated-char");

      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      gsap.set(letters, {
        y: "1.35em",
        opacity: 0,
      });

      // Long headings use a shorter gap, so every heading is finished in about 1s.
      const gap = Math.min(stagger, 0.8 / letters.length);

      const tl = gsap.timeline({
        delay,
        scrollTrigger: {
          trigger: heading,
          start: "top bottom",
          once: true,
        },
      });

      letters.forEach((letter, index) => {
        const position = index * gap;

        tl.to(
          letter,
          {
            y: "-0.32em",
            opacity: 1,
            duration: 0.24,
            ease: "power2.out",
          },
          position
        );

        tl.to(
          letter,
          {
            y: "0.035em",
            duration: 0.16,
            ease: "power2.inOut",
          },
          position + 0.24
        );

        tl.to(
          letter,
          {
            y: 0,
            duration: 0.12,
            ease: "power2.out",
          },
          position + 0.4
        );
      });
    }, heading);

    return () => ctx.revert();
  }, [children, delay, stagger]);

  return (
    <Tag
      ref={headingRef}
        className={`text-[39px]! ${className}`}
      aria-label={children}
      {...props}
    >
      {children.split(" ").map((word, wordIndex) => (
        <span key={wordIndex} aria-hidden="true">
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, charIndex) => (
              <span
                key={charIndex}
                className="animated-char inline-block"
              >
                {char}
              </span>
            ))}
          </span>

          {wordIndex !== children.split(" ").length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}