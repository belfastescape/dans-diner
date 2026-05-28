"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { INSTAGRAM_URL, ORDER_URL, PAGES } from "@/lib/data";
import { Logo } from "./Logo";
import { MiniDinerBadge } from "./MiniDinerBadge";
import { IconInstagram, IconBag, IconClose } from "./icons";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close overlay nav when route changes
  useEffect(() => { setNavOpen(false); }, [pathname]);

  return (
    <>
      <header className="sticky top-3 md:top-5 z-40 px-3 md:px-6 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto max-w-6xl bg-cream/95 backdrop-blur-md rounded-full border border-ink/5 transition-all duration-500 ease-bounce ${scrolled ? "shadow-[0_18px_36px_-18px_rgba(0,0,0,.35)] py-2.5" : "shadow-[0_10px_24px_-14px_rgba(0,0,0,.25)] py-3"} px-3 md:px-5 flex items-center justify-between gap-3`}
        >
          <Link href="/" className="shrink-0">
            <Logo size="sm" />
          </Link>

          <div className="flex items-center gap-2 md:gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-ink hover:bg-ink hover:text-cream transition-colors duration-300"
            >
              <IconInstagram />
            </a>

            <button
              type="button"
              onClick={() => setNavOpen(true)}
              className="menu-pill inline-flex items-center gap-2 bg-ink text-cream rounded-full pl-4 pr-2.5 py-2 font-display uppercase text-sm tracking-wide hover:bg-pop transition-colors duration-300"
              aria-label="Open navigation menu"
            >
              <span>Menu</span>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-cream/15">
                <MiniDinerBadge size={22} />
              </span>
            </button>

            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener"
              aria-label="Order online"
              className="group relative inline-flex items-center justify-center w-10 h-10 rounded-full text-ink hover:bg-pop hover:text-cream transition-colors duration-300"
            >
              <IconBag />
              <span className="absolute top-full mt-2 right-0 whitespace-nowrap bg-ink text-cream text-xs font-semibold rounded-full px-3 py-1.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
                Order online ↗
              </span>
            </a>
          </div>
        </div>
      </header>

      <OverlayNav open={navOpen} onClose={() => setNavOpen(false)} pathname={pathname} />
    </>
  );
}

function OverlayNav({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => firstLinkRef.current?.focus(), 100);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      clearTimeout(t);
    };
  }, [open, onClose]);

  return (
    <div
      className={`overlay-nav ${open ? "is-open" : "is-closed"} fixed inset-0 z-[60] bg-ink text-cream`}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
    >
      <div className="absolute top-4 md:top-6 left-4 md:left-8">
        <Logo size="sm" inverse />
      </div>
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 md:top-6 right-4 md:right-8 inline-flex items-center gap-2 bg-cream/10 hover:bg-pop rounded-full pl-4 pr-2 py-2 font-display uppercase text-sm tracking-wide transition-colors duration-300"
        aria-label="Close menu"
      >
        Close
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-cream/15">
          <IconClose />
        </span>
      </button>

      <nav className="h-full flex flex-col items-center justify-center gap-2 md:gap-3">
        {PAGES.map((p, i) => {
          const isCurrent = p.href === pathname;
          return (
            <Link
              key={p.id}
              href={p.href}
              ref={i === 0 ? firstLinkRef : null}
              onClick={onClose}
              className="overlay-link font-display uppercase text-6xl md:text-8xl lg:text-9xl tracking-tight transition-colors duration-300 hover:text-pop"
              style={{ transitionDelay: `${i * 70 + 100}ms` }}
            >
              {isCurrent ? (
                <span className="inline-flex items-center gap-4">
                  <span className="font-script text-pop text-4xl md:text-6xl" style={{ transform: "rotate(-6deg)", display: "inline-block" }}>now</span>
                  {p.label}
                </span>
              ) : p.label}
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-5">
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener" aria-label="Instagram" className="w-11 h-11 rounded-full inline-flex items-center justify-center bg-cream/10 hover:bg-pop transition-colors duration-300">
          <IconInstagram />
        </a>
        <a href={ORDER_URL} target="_blank" rel="noopener" aria-label="Order online" className="w-11 h-11 rounded-full inline-flex items-center justify-center bg-cream/10 hover:bg-pop transition-colors duration-300">
          <IconBag />
        </a>
      </div>
    </div>
  );
}
