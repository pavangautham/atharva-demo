"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import ContactPanel from "./ContactPanel";

type ContactContextValue = {
  open: (topic?: string) => void;
  close: () => void;
  isOpen: boolean;
};

const ContactContext = createContext<ContactContextValue | null>(null);

/** Provides a single, site-wide enquiry panel that any CTA can open. */
export default function ContactProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [topic, setTopic] = useState<string | undefined>();

  const open = useCallback((t?: string) => {
    setTopic(t);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ open, close, isOpen }), [open, close, isOpen]);

  return (
    <ContactContext.Provider value={value}>
      {children}
      <ContactPanel isOpen={isOpen} topic={topic} onClose={close} />
    </ContactContext.Provider>
  );
}

export function useContact() {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error("useContact must be used inside <ContactProvider>");
  return ctx;
}
