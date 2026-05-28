"use client";

import { useState, type FormEvent } from "react";
import { INSTAGRAM_URL, ORDER_URL, SITE } from "@/lib/data";
import { PillButton } from "@/components/PillButton";
import { SectionHeading } from "@/components/SectionHeading";
import { IconMail, IconPhone, IconPin, IconInstagram, IconBag } from "@/components/icons";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const fieldCls = "w-full bg-cream rounded-2xl border border-ink/10 px-5 py-3.5 text-base focus:border-pop focus:outline-none transition-colors";

export function ContactBlock() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    const errs: Errors = {};
    if (!data.name || data.name.length < 2) errs.name = "Please enter your name";
    if (!data.email || !/^\S+@\S+\.\S+$/.test(data.email)) errs.email = "Please enter a valid email";
    if (!data.message || data.message.length < 10) errs.message = "Tell us a little more";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSent(true);
  };

  return (
    <section className="bg-blush relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 md:px-8 grid md:grid-cols-5 gap-10 md:gap-14">
        <div className="md:col-span-3">
          <SectionHeading pre="Send us a" script="Message" align="left" size="lg" />
          <p className="mt-4 text-ink/75 max-w-md">
            Catering, feedback, or just to rave about the milkshakes — we read every one.
          </p>

          {sent ? (
            <div className="mt-10 bg-cream rounded-3xl p-8 border border-pop/40 shadow-[0_18px_36px_-22px_rgba(0,0,0,.25)]" role="status" aria-live="polite">
              <div className="font-script text-pop text-4xl rotate-[-3deg] inline-block">Thanks!</div>
              <p className="mt-2 text-ink/80">We&apos;ll be in touch within a day or two. In the meantime, the booth is calling.</p>
              <button type="button" onClick={() => setSent(false)} className="mt-4 underline underline-offset-4 text-ink/70 hover:text-pop">
                Send another
              </button>
            </div>
          ) : (
            <form className="mt-8 grid gap-4" onSubmit={onSubmit} noValidate>
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-sm font-semibold mb-1.5">Name</span>
                  <input name="name" type="text" required className={fieldCls} placeholder="Your name" aria-invalid={!!errors.name} />
                  {errors.name ? <span className="text-pop text-xs mt-1 block">{errors.name}</span> : null}
                </label>
                <label className="block">
                  <span className="block text-sm font-semibold mb-1.5">Email</span>
                  <input name="email" type="email" required className={fieldCls} placeholder="you@example.com" aria-invalid={!!errors.email} />
                  {errors.email ? <span className="text-pop text-xs mt-1 block">{errors.email}</span> : null}
                </label>
              </div>
              <label className="block">
                <span className="block text-sm font-semibold mb-1.5">Subject</span>
                <input name="subject" type="text" className={fieldCls} placeholder="What's up?" />
              </label>
              <label className="block">
                <span className="block text-sm font-semibold mb-1.5">Message</span>
                <textarea name="message" rows={5} required className={`${fieldCls} resize-none`} placeholder="Say hi…" aria-invalid={!!errors.message} />
                {errors.message ? <span className="text-pop text-xs mt-1 block">{errors.message}</span> : null}
              </label>
              <div className="mt-2">
                <PillButton type="submit" color="pop" size="lg">Send it</PillButton>
              </div>
            </form>
          )}
        </div>

        <aside className="md:col-span-2 md:pl-8">
          <h3 className="font-display uppercase text-3xl">Pop in</h3>
          <ul className="mt-6 space-y-5">
            <li>
              <a href={`mailto:${SITE.email}`} className="group flex items-start gap-3">
                <span className="mt-0.5 inline-flex items-center justify-center w-10 h-10 rounded-full bg-cream text-ink shrink-0"><IconMail /></span>
                <span>
                  <span className="block text-xs uppercase tracking-wide text-ink/60">Email</span>
                  <span className="block font-semibold link-slide">{SITE.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={SITE.phoneHref} className="group flex items-start gap-3">
                <span className="mt-0.5 inline-flex items-center justify-center w-10 h-10 rounded-full bg-cream text-ink shrink-0"><IconPhone /></span>
                <span>
                  <span className="block text-xs uppercase tracking-wide text-ink/60">Phone</span>
                  <span className="block font-semibold link-slide">{SITE.phone}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`https://maps.google.com/?q=${SITE.mapsQuery}`} target="_blank" rel="noopener" className="group flex items-start gap-3">
                <span className="mt-0.5 inline-flex items-center justify-center w-10 h-10 rounded-full bg-cream text-ink shrink-0"><IconPin /></span>
                <span>
                  <span className="block text-xs uppercase tracking-wide text-ink/60">Find us</span>
                  <span className="block font-semibold link-slide">{SITE.address}</span>
                  <span className="block text-ink/60 text-sm mt-0.5">{SITE.hours}</span>
                </span>
              </a>
            </li>
          </ul>

          <div className="mt-8 flex gap-3">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener" aria-label="Instagram" className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-cream text-ink hover:bg-pop hover:text-cream transition-colors duration-300"><IconInstagram /></a>
            <a href={ORDER_URL} aria-label="Order" className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-cream text-ink hover:bg-pop hover:text-cream transition-colors duration-300"><IconBag /></a>
          </div>
        </aside>
      </div>
    </section>
  );
}
