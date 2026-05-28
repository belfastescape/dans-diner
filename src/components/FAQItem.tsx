"use client";

import { useState } from "react";
import { IconPlus } from "./icons";

type Props = { q: string; a: string; defaultOpen?: boolean };

export function FAQItem({ q, a, defaultOpen = false }: Props) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`faq-item border-b border-ink/15 ${open ? "is-open" : ""}`}>
      <button
        type="button"
        className="w-full flex items-center justify-between gap-6 py-5 text-left"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="font-display uppercase text-xl md:text-2xl">{q}</span>
        <span className="chev shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full bg-ink text-cream">
          <IconPlus size={16} />
        </span>
      </button>
      <div className="faq-body">
        <p className="pb-5 pr-12 text-ink/80 leading-relaxed text-[15px] md:text-base">{a}</p>
      </div>
    </div>
  );
}
