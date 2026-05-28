"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { TESTIMONIALS } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { IconStar } from "@/components/icons";

export function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  const t = TESTIMONIALS[idx];

  return (
    <section
      className="bg-sun relative pt-20 md:pt-28 pb-20 md:pb-28 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-5xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeading pre="Tasty reviews from" script="Fans" />
        </Reveal>

        <div className="relative mt-12 md:mt-16 text-center">
          <span aria-hidden="true" className="quote-mark absolute inset-x-0 top-[-1rem] md:top-[-2rem] text-[14rem] md:text-[20rem]">&ldquo;</span>

          <div key={idx} className="relative">
            <div className="flex items-center justify-center gap-1 text-pop">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="star-pop" style={{ animationDelay: `${i * 60}ms` }}>
                  <IconStar size={22} />
                </span>
              ))}
            </div>
            <p className="mt-6 text-lg md:text-2xl italic text-ink/85 max-w-3xl mx-auto leading-relaxed" style={{ textWrap: "balance" }}>
              &ldquo;{t.text}&rdquo;
            </p>
            <div className="mt-6">
              <div className="font-display uppercase text-xl">{t.name}</div>
              <div className="text-ink/60 text-sm">{t.role}</div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4 md:gap-5">
          {TESTIMONIALS.map((p, i) => {
            const isActive = i === idx;
            return (
              <button
                key={p.name}
                onClick={() => setIdx(i)}
                aria-label={`Show review from ${p.name}`}
                aria-current={isActive}
                className={`relative rounded-full overflow-hidden transition-all duration-300 ease-bounce ${isActive ? "w-16 h-16 ring-4 ring-pop ring-offset-2 ring-offset-sun" : "w-12 h-12 hover:scale-110 opacity-70 hover:opacity-100"}`}
              >
                <Image src={p.avatar} alt="" fill sizes="64px" className="object-cover" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
