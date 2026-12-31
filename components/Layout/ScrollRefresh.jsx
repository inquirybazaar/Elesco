"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP measures where each section sits only once. When something above changes height later
 * (the product slider, fonts, photos), those places are wrong and sections appear late.
 * This measures them again each time the page height changes.
 */
export default function ScrollRefresh() {
  useEffect(() => {
    let height = 0;
    let timer;
    const observer = new ResizeObserver(([entry]) => {
      const now = Math.round(entry.contentRect.height);
      if (now === height) return;
      height = now;
      clearTimeout(timer);
      // "true" waits for the visitor to stop scrolling, so the page never jumps.
      timer = setTimeout(() => ScrollTrigger.refresh(true), 100);
    });
    observer.observe(document.body);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return null;
}
