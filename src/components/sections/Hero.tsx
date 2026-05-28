import { ORDER_URL, SITE } from "@/lib/data";
import { Hero3DCarousel } from "@/components/Hero3DCarousel";
import { PillButton } from "@/components/PillButton";

export function Hero() {
  return (
    <section className="bg-sun relative pt-6 md:pt-10 pb-32 md:pb-44 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-10 md:pt-16">
        <h1
          className="font-display uppercase text-center leading-[0.92] text-[3.4rem] sm:text-7xl md:text-8xl lg:text-[9rem] relative z-10"
          style={{ textWrap: "balance" }}
        >
          All-American<br />comfort,{" "}
          <span className="font-script text-pop inline-block" style={{ transform: "rotate(-4deg)" }}>
            Edinburgh style
          </span>
        </h1>

        <p className="mt-6 text-center text-ink/75 text-base md:text-lg max-w-xl mx-auto leading-relaxed relative z-10">
          {SITE.tagline} Flame-grilled stacks, booth-side shakes, and golden fries — served daily on Dublin Street.
        </p>

        <div className="mt-4 md:mt-8 -mx-5 md:-mx-8">
          <Hero3DCarousel />
        </div>

        <div className="mt-12 md:mt-16 flex flex-wrap items-center justify-center gap-3 relative z-10">
          <PillButton href="/menu" color="pop" size="lg">
            See the sample menu
          </PillButton>
          <PillButton href="/contact" color="ink" size="lg" arrow={true}>
            Find us on Dublin Street
          </PillButton>
        </div>
      </div>
    </section>
  );
}
