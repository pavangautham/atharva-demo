"use client";

import { useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useDialog } from "@/hooks/useDialog";

export const cineEase = [0.22, 1, 0.36, 1] as const;

/** Full-screen, accessible overlay used for solution and project views. */
export default function Overlay({
  open,
  onClose,
  label,
  children,
  onKeyNav,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  /** Optional ←/→ handler for galleries. */
  onKeyNav?: (dir: -1 | 1) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useDialog(open, onClose, ref);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className="theme-dark fixed inset-0 z-[70] overflow-y-auto bg-ink"
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: cineEase }}
          onKeyDown={(e) => {
            if (!onKeyNav) return;
            const tag = (e.target as HTMLElement).tagName;
            if (tag === "INPUT" || tag === "TEXTAREA") return;
            if (e.key === "ArrowRight") onKeyNav(1);
            if (e.key === "ArrowLeft") onKeyNav(-1);
          }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            data-autofocus
            className="fixed right-5 top-5 z-10 grid size-12 place-items-center rounded-full border border-white/20 bg-ink/60 text-bone backdrop-blur-md transition-colors hover:border-bronze hover:text-bronze sm:right-8 sm:top-8"
          >
            <X size={18} strokeWidth={1.25} />
          </button>
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
