import type { Metadata } from "next";
import { INSTAGRAM_URL, SITE } from "@/lib/data";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { FAQSection } from "@/components/sections/FAQSection";
import { CurveDownInto, CurveUpInto } from "@/components/Curves";
import { IconInstagram, IconMail } from "@/components/icons";

export const metadata: Metadata = {
  title: `Contact — ${SITE.name}`,
  description: "Visit us on Dublin Street, Edinburgh — catering, feedback, or just to say hi.",
};

export default function ContactPage() {
  return (
    <main id="main">
      <section className="bg-sun pt-12 md:pt-20 pb-12 md:pb-16">
        <div className="max-w-4xl mx-auto px-5 md:px-8 text-center">
          <h1
            className="font-display uppercase leading-[0.95] text-5xl md:text-7xl lg:text-[6rem]"
            style={{ textWrap: "balance" }}
          >
            Get in{" "}
            <span className="font-script text-pop inline-block" style={{ transform: "rotate(-4deg)" }}>
              Touch
            </span>
          </h1>
          <p className="mt-5 text-ink/75 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Drop us a line, book catering, or just say hi. We answer fast — usually faster than the grill.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener" aria-label="Instagram" className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-cream text-ink hover:bg-pop hover:text-cream transition-colors duration-300">
              <IconInstagram />
            </a>
            <a href={`mailto:${SITE.email}`} aria-label="Email us" className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-cream text-ink hover:bg-pop hover:text-cream transition-colors duration-300">
              <IconMail />
            </a>
          </div>
        </div>
      </section>
      <CurveDownInto color="rgb(var(--color-blush-rgb))" />
      <ContactBlock />
      <CurveUpInto color="rgb(var(--color-sun-rgb))" />
      <FAQSection />
    </main>
  );
}
