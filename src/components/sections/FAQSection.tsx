import { FAQ } from "@/lib/data";
import { FAQItem } from "@/components/FAQItem";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function FAQSection() {
  return (
    <section className="bg-sun py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeading pre="Common" script="Questions" />
        </Reveal>
        <div className="mt-10 md:mt-14">
          {FAQ.map((f, i) => (
            <FAQItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
