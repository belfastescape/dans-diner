import type { Metadata } from "next";
import { SITE } from "@/lib/data";
import { PageHeader } from "@/components/sections/PageHeader";
import { MenuSection } from "@/components/sections/MenuSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQSection } from "@/components/sections/FAQSection";
import { CurveDownInto, CurveUpInto } from "@/components/Curves";

export const metadata: Metadata = {
  title: `Menu — ${SITE.name}`,
  description: "Sample American diner menu — burgers, sides, and desserts.",
};

export default function MenuPage() {
  return (
    <main id="main">
      <PageHeader
        pre="The sample"
        script="Menu"
        blurb="Everything we make, all in one place. Walk in to Dublin Street or get in touch to order."
      />
      <CurveDownInto color="rgb(var(--color-blush-rgb))" />
      <MenuSection includeCTA />
      <CurveUpInto color="rgb(var(--color-sun-rgb))" />
      <Testimonials />
      <FAQSection />
    </main>
  );
}
