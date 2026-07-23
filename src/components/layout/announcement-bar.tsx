"use client";

import { useState } from "react";
import { X } from "lucide-react";

const messages = [
  "Complimentary shipping on all orders over $75",
  "12-month craftsmanship warranty on every piece",
  "30-day returns, no questions asked",
];

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative flex h-9 items-center justify-center overflow-hidden bg-charcoal px-10 text-background">
      <div className="flex w-full max-w-full overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center gap-16 whitespace-nowrap">
          {[...messages, ...messages].map((m, i) => (
            <span key={i} className="text-[11px] tracking-[0.12em] uppercase">
              {m}
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-label="Dismiss announcement"
        onClick={() => setDismissed(true)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-background/70 hover:text-background"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
