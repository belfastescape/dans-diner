"use client";

import Link from "next/link";
import { INSTAGRAM_URL, ORDER_URL, PAGES, SITE } from "@/lib/data";
import { Logo } from "./Logo";
import { IconArrowUp, IconInstagram, IconBag } from "./icons";

export function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  return (
    <footer className="bg-ink text-cream pt-16 pb-8 mt-0">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div>
            <Logo size="md" inverse />
            <p className="mt-3 text-cream/70 max-w-sm">
              {SITE.tagline} — Burgers, shakes, and booth-side classics on Dublin Street.
            </p>
          </div>
          <button
            type="button"
            onClick={toTop}
            aria-label="Back to top"
            className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-cream/10 hover:bg-pop transition-colors duration-300"
          >
            <IconArrowUp />
          </button>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          <div>
            <h4 className="font-display uppercase text-sm tracking-wide text-cream/60">Pages</h4>
            <ul className="mt-4 space-y-2">
              {PAGES.map((p) => (
                <li key={p.id}>
                  <Link href={p.href} className="link-slide text-cream/90 hover:text-pop transition-colors">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display uppercase text-sm tracking-wide text-cream/60">Menu</h4>
            <ul className="mt-4 space-y-2">
              <li><Link href="/menu" className="link-slide text-cream/90 hover:text-pop transition-colors">Burgers</Link></li>
              <li><Link href="/menu" className="link-slide text-cream/90 hover:text-pop transition-colors">Sides</Link></li>
              <li><Link href="/menu" className="link-slide text-cream/90 hover:text-pop transition-colors">Desserts</Link></li>
              <li><a href={ORDER_URL} className="link-slide text-cream/90 hover:text-pop transition-colors">Order online ↗</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display uppercase text-sm tracking-wide text-cream/60">Visit</h4>
            <ul className="mt-4 space-y-2 text-cream/90">
              <li>{SITE.address.split(",")[0]}</li>
              <li>Edinburgh EH3 6NN</li>
              <li>{SITE.hours}</li>
              <li><a href={SITE.phoneHref} className="link-slide hover:text-pop transition-colors">{SITE.phone}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display uppercase text-sm tracking-wide text-cream/60">Social</h4>
            <div className="mt-4 flex gap-3">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener" aria-label="Instagram" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-cream/10 hover:bg-pop transition-colors duration-300"><IconInstagram /></a>
              <a href={ORDER_URL} aria-label="Order" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-cream/10 hover:bg-pop transition-colors duration-300"><IconBag /></a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-cream/15 flex flex-wrap items-center justify-between gap-4 text-cream/55 text-xs">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Designed with chrome, checkers &amp; cherry pie.</p>
        </div>
      </div>
    </footer>
  );
}
