"use client";

import { useState } from "react";
import { MENU, TILT_SCALE, type MenuCategory } from "@/lib/data";
import { PillButton } from "@/components/PillButton";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const TABS: { id: MenuCategory; label: string }[] = [
  { id: "burgers", label: "Burgers" },
  { id: "sides", label: "Sides" },
  { id: "desserts", label: "Desserts" },
];

// Base tilts (chaotic preset): scaled by TILT_SCALE per card index.
const BASE_TILTS = [-2.5, 1.5, -1, 2, -2, 1];
const tiltValue = (i: number) => BASE_TILTS[i % BASE_TILTS.length] * TILT_SCALE;

type Props = { includeCTA?: boolean };

export function MenuSection({ includeCTA = true }: Props) {
  const [active, setActive] = useState<MenuCategory>("burgers");
  const [swapping, setSwapping] = useState(false);

  const items = MENU[active];

  const onSwitch = (id: MenuCategory) => {
    if (id === active) return;
    setSwapping(true);
    setTimeout(() => {
      setActive(id);
      setSwapping(false);
    }, 280);
  };

  return (
    <section className="bg-blush relative pt-20 md:pt-28 pb-20 md:pb-28" id="menu">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeading pre="Our tasty" script="Menu" />
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-5 text-center text-ink/75 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            A taste of our American classics. Sample menu below — walk in, call, or email to order.
          </p>
        </Reveal>

        <div className="mt-10 flex items-center justify-center" role="tablist" aria-label="Menu categories">
          <div className="inline-flex items-center gap-1 bg-cream/70 rounded-full p-1 shadow-[inset_0_0_0_1px_rgba(0,0,0,.05)]">
            {TABS.map((t) => {
              const isActive = t.id === active;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={isActive}
                  data-tab={t.id}
                  onClick={() => onSwitch(t.id)}
                  className={`px-5 md:px-7 py-2.5 rounded-full font-display uppercase text-sm md:text-base tracking-wide transition-all duration-300 ease-bounce ${isActive ? "bg-pop text-cream shadow-[0_10px_18px_-8px_rgba(242,92,42,.6)]" : "text-ink/70 hover:text-ink"}`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`tab-grid mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 ${swapping ? "is-swapping" : ""}`}
          role="tabpanel"
          aria-label={`${TABS.find((t) => t.id === active)!.label} menu`}
        >
          {items.map((it, i) => (
            <ProductCard key={it.id} item={it} tilt={tiltValue(i)} />
          ))}
        </div>

        {includeCTA ? (
          <Reveal>
            <div className="mt-12 md:mt-16 flex justify-center">
              <PillButton href="/contact" size="lg" color="pop">
                Get in touch to order
              </PillButton>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
