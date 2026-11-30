"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

// Runder Knopf unten rechts, der in langen Beiträgen zurück nach oben führt.
// Erscheint erst, wenn man gut eine Bildschirmhöhe gescrollt hat. Lokal sitzt
// er etwas höher, damit er nicht unter dem Helligkeitsregler verschwindet.
export function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 1.2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`mk-no-print fixed right-4 z-40 flex size-11 items-center justify-center rounded-full border border-border bg-surface/90 text-accent-hover shadow-lg backdrop-blur transition-all duration-300 hover:border-accent-hover sm:right-6 ${
        process.env.NODE_ENV === "development" ? "bottom-20" : "bottom-6"
      } ${visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <ArrowUp size={18} />
    </button>
  );
}
