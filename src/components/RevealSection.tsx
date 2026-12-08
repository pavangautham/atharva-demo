"use client";

import { useRef, type ComponentPropsWithoutRef } from "react";
import { applyReveals, gsap, MOTION_OK, useGSAP } from "@/lib/animations";

type Props = ComponentPropsWithoutRef<"section">;

/**
 * A <section> that runs the shared scroll-reveal language on its
 * (server-rendered) children. Animations are scoped to the section and
 * reverted automatically on unmount via useGSAP.
 */
export default function RevealSection({ children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        if (ref.current) applyReveals(ref.current);
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} {...rest}>
      {children}
    </section>
  );
}
