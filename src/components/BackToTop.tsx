"use client";

import { ArrowUp } from "lucide-react";
import { scrollToHash } from "@/lib/scroll";

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => scrollToHash("#home")}
      className="group inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-bone/80 transition-colors hover:text-bone"
    >
      Back to top
      <span className="grid size-10 place-items-center rounded-full border border-line transition-all duration-500 group-hover:-translate-y-1 group-hover:border-bronze group-hover:text-bronze">
        <ArrowUp size={15} strokeWidth={1.5} />
      </span>
    </button>
  );
}
