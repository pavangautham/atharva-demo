"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

let registered = false;

/** Register GSAP plugins once, on the client only. */
export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, SplitText, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 1.2 });
  registered = true;
}

registerGsap();

export const EASE = {
  cine: "expo.out",
  soft: "power3.out",
  inOut: "power2.inOut",
} as const;

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * Applies the shared, data-attribute driven reveal language to everything
 * inside `scope`. Call from within a useGSAP callback (so it is cleaned up
 * automatically) and only when motion is allowed.
 *
 *  [data-split]          → heading revealed line by line through masks
 *  [data-reveal]         → fade + rise, staggered within its parent group
 *  [data-reveal-image]   → clip-path wipe, inner [data-reveal-inner] eases from 1.18 scale
 *  [data-parallax="n"]   → gentle scrubbed vertical drift (n = yPercent)
 *  [data-line]           → hairline that draws from left
 */
export function applyReveals(scope: HTMLElement) {
  const q = gsap.utils.selector(scope);

  q<HTMLElement>("[data-split]").forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.lines, {
          yPercent: 105,
          duration: 1.4,
          stagger: 0.09,
          ease: EASE.cine,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      },
    });
  });

  // Group siblings that share a parent so they stagger together.
  const groups = new Map<Element, HTMLElement[]>();
  q<HTMLElement>("[data-reveal]").forEach((el) => {
    // data-reveal="solo" → animates on its own trigger (for large, spread-out tiles)
    if (el.dataset.reveal === "solo") {
      gsap.from(el, {
        y: 80,
        autoAlpha: 0,
        duration: 1.6,
        ease: EASE.cine,
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      });
      return;
    }
    const parent = el.parentElement ?? scope;
    groups.set(parent, [...(groups.get(parent) ?? []), el]);
  });
  groups.forEach((els) => {
    gsap.from(els, {
      y: 36,
      autoAlpha: 0,
      duration: 1.2,
      stagger: 0.1,
      ease: EASE.soft,
      scrollTrigger: { trigger: els[0], start: "top 90%", once: true },
    });
  });

  q<HTMLElement>("[data-reveal-image]").forEach((el) => {
    const inner = el.querySelector("[data-reveal-inner]");
    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
    tl.fromTo(
      el,
      { clipPath: "inset(18% 8% 18% 8%)", autoAlpha: 0 },
      { clipPath: "inset(0% 0% 0% 0%)", autoAlpha: 1, duration: 1.6, ease: EASE.cine },
    );
    if (inner) tl.from(inner, { scale: 1.18, duration: 2, ease: EASE.cine }, 0);
  });

  q<HTMLElement>("[data-parallax]").forEach((el) => {
    const amount = Number(el.dataset.parallax) || 10;
    gsap.fromTo(
      el,
      { yPercent: -amount / 2 },
      {
        yPercent: amount / 2,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });

  q<HTMLElement>("[data-line]").forEach((el) => {
    gsap.from(el, {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 1.6,
      ease: EASE.cine,
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
    });
  });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
