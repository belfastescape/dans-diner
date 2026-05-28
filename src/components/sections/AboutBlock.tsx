import Image from "next/image";
import { ABOUT_IMAGE, SITE } from "@/lib/data";
import { PillButton } from "@/components/PillButton";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function AboutBlock() {
  return (
    <section className="bg-sun relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <Reveal>
          <div className="relative">
            <div className="rounded-[2rem] overflow-hidden aspect-[4/5] bg-deepred shadow-[0_30px_60px_-25px_rgba(0,0,0,.35)] relative">
              <Image
                src={ABOUT_IMAGE}
                alt="Retro American diner interior with red booths and checkered floor"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <span className="absolute -top-4 -right-3 md:-right-6 bg-pop text-cream font-script text-2xl md:text-3xl px-4 py-2 rounded-full rotate-[6deg] shadow-md">
              new in town
            </span>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div>
            <SectionHeading pre="Made fresh" script="Daily" align="left" size="lg" />
            <div className="mt-6 space-y-4 text-ink/80 text-base md:text-lg leading-relaxed">
              <p>
                {SITE.name} brings classic American diner energy to {SITE.address.split(",")[0]} — red booths, chrome accents, and a menu built for sharing (or not).
              </p>
              <p>
                Stacks flipped to order, shakes spun thick, and sauces we&apos;ll take to the grave. Pull up a booth, grab a counter seat, or take it to go.
              </p>
            </div>
            <div className="mt-7">
              <PillButton href="/contact" color="ink" size="lg">Visit us</PillButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
