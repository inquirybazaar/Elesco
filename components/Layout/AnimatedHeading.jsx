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

      // Long headings use a shorter gap, so every heading is readable in about 0.6s.
      const gap = Math.min(stagger, 0.3 / letters.length);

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
            duration: 0.18,
            ease: "power2.out",
          },
          position
        );

        tl.to(
          letter,
          {
            y: "0.035em",
            duration: 0.12,
            ease: "power2.inOut",
          },
          position + 0.18
        );

        tl.to(
          letter,
          {
            y: 0,
            duration: 0.1,
            ease: "power2.out",
          },
          position + 0.3
        );
      });
    }, heading);

    return () => ctx.revert();
  }, [children, delay, stagger]);

  return (
    <Tag
      ref={headingRef}
      className={className}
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