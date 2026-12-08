"use client";

import { useEffect } from "react";
import { scrollToHash } from "@/lib/scroll";
import { ScrollTrigger } from "@/lib/animations";

/**
 * Site-wide smooth anchor navigation. Intercepts clicks on in-page links
 * (href="#…") and eases to the section with GSAP — native scrolling is
 * never hijacked. Also refreshes ScrollTrigger once fonts and images settle.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      e.preventDefault();
      scrollToHash(hash);
    };
    document.addEventListener("click", onClick);

    // Honour a hash on first load (e.g. shared link to #projects).
    if (window.location.hash) {
      const hash = window.location.hash;
      window.setTimeout(() => scrollToHash(hash), 400);
    }

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return null;
}
