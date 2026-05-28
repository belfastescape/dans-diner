"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HERO_3D_ITEMS } from "@/lib/data";
import { BG_CLASS } from "@/lib/bgClass";
import { IconArrow } from "./icons";

const TIERS = [
  { x:   0, scale: 1.00, op: 1, z: 30 },
  { x: 280, scale: 0.78, op: 1, z: 20 },
  { x: 480, scale: 0.60, op: 1, z: 10 },
  { x: 620, scale: 0.46, op: 1, z: 5  },
  { x: 720, scale: 0.36, op: 0, z: 0  },
];

export function Hero3DCarousel() {
  const items = HERO_3D_ITEMS;
  const n = items.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const next = () => setActive((i) => (i + 1) % n);
  const prev = () => setActive((i) => (i - 1 + n) % n);

  useEffect(() => {
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || prefersReduced) return;
    const t = setInterval(() => setActive((i) => (i + 1) % n), 5000);
    return () => clearInterval(t);
  }, [paused, n]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft")  { e.preventDefault(); prev(); }
      if (e.key === "ArrowRight") { e.preventDefault(); next(); }
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    let startX = 0, startY = 0, dragging = false;
    const onStart = (e: TouchEvent | MouseEvent) => {
      const p = "touches" in e ? e.touches[0] : e;
      startX = p.clientX; startY = p.clientY; dragging = true;
    };
    const onEnd = (e: TouchEvent | MouseEvent) => {
      if (!dragging) return;
      dragging = false;
      const p = "changedTouches" in e ? e.changedTouches[0] : e;
      const dx = p.clientX - startX;
      const dy = p.clientY - startY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) next(); else prev();
      }
    };
    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchend", onEnd, { passive: true });
    el.addEventListener("mousedown", onStart);
    el.addEventListener("mouseup", onEnd);
    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchend", onEnd);
      el.removeEventListener("mousedown", onStart);
      el.removeEventListener("mouseup", onEnd);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="cf-wrap"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured menu items"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="cf-track">
        {items.map((it, i) => {
          let off = i - active;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const t = TIERS[Math.min(Math.abs(off), TIERS.length - 1)];
          const x = Math.sign(off) * t.x;
          const isActive = off === 0;
          return (
            <button
              key={i}
              className={`cf-card ${BG_CLASS[it.bg]}`}
              data-active={isActive}
              onClick={() => setActive(i)}
              aria-label={isActive ? `${it.alt} (current)` : `Show ${it.alt}`}
              aria-current={isActive}
              tabIndex={isActive ? 0 : -1}
              style={{
                transform: `translateX(${x}px) scale(${t.scale})`,
                opacity: t.op,
                zIndex: t.z,
                pointerEvents: t.op === 0 ? "none" : "auto",
              }}
            >
              <Image
                src={it.img}
                alt={it.alt}
                fill
                sizes="380px"
                priority={i === 0}
                className="object-cover"
              />
            </button>
          );
        })}
      </div>

      <button type="button" className="cf-nav cf-prev" onClick={prev} aria-label="Previous slide">
        <span style={{ transform: "rotate(180deg)", display: "inline-flex" }}><IconArrow size={18} /></span>
      </button>
      <button type="button" className="cf-nav cf-next" onClick={next} aria-label="Next slide">
        <IconArrow size={18} />
      </button>

      <div className="cf-dots" role="tablist" aria-label="Carousel navigation">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Go to slide ${i + 1}`}
            data-active={i === active}
            className="cf-dot"
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </div>
  );
}
