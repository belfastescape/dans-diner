import { CATEGORIES_LARGE } from "@/lib/data";
import { CategoryCard } from "@/components/CategoryCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

type Props = { big?: boolean; blurb?: string };

export function CategoryGrid({ big = false, blurb }: Props) {
  return (
    <section className="bg-sun relative pt-16 md:pt-24 pb-24 md:pb-32">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeading pre="Explore our" script="Categories" />
        </Reveal>
        {blurb ? (
          <Reveal delay={60}>
            <p className="mt-5 text-center text-ink/75 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">{blurb}</p>
          </Reveal>
        ) : null}

        <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {CATEGORIES_LARGE.map((c, i) => (
            <Reveal key={c.id} delay={i * 100}>
              <CategoryCard cat={c} big={big} />
              {big ? (
                <p className="mt-4 px-1 text-ink/75 text-sm md:text-base leading-relaxed">{c.blurb}</p>
              ) : null}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
