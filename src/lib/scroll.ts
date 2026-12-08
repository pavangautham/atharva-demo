"use client";

import { gsap } from "./animations";

/** Smoothly scroll to an in-page anchor such as "#projects". */
export function scrollToHash(hash: string) {
  if (!hash.startsWith("#")) return;
  const target = hash === "#home" ? 0 : document.querySelector<HTMLElement>(hash);
  if (target === null) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const y = target === 0 ? 0 : target.getBoundingClientRect().top + window.scrollY;
  const distance = Math.abs(y - window.scrollY);

  if (reduce) {
    window.scrollTo({ top: y, behavior: "auto" });
  } else {
    gsap.to(window, {
      scrollTo: { y, autoKill: true },
      duration: Math.min(2.2, Math.max(0.9, distance / 2600)),
      ease: "power3.inOut",
      overwrite: "auto",
    });
  }

  history.replaceState(null, "", hash === "#home" ? window.location.pathname : hash);

  // Move focus to the section for keyboard and screen-reader users.
  if (target !== 0) {
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
}
