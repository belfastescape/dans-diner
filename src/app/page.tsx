import { Hero } from "@/components/sections/Hero";
import { MenuSection } from "@/components/sections/MenuSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { AboutBlock } from "@/components/sections/AboutBlock";
import { CategoryGrid } from "@/components/sections/CategoryGrid";
import { CurveDownInto, CurveUpInto } from "@/components/Curves";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <CurveDownInto color="rgb(var(--color-blush-rgb))" />
      <MenuSection includeCTA />
      <CurveUpInto color="rgb(var(--color-sun-rgb))" />
      <Testimonials />
      <AboutBlock />
      <CategoryGrid />
    </main>
  );
}
