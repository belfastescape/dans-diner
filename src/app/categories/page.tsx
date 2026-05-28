import type { Metadata } from "next";
import { SITE } from "@/lib/data";
import { PageHeader } from "@/components/sections/PageHeader";
import { CategoryGrid } from "@/components/sections/CategoryGrid";

export const metadata: Metadata = {
  title: `Categories — ${SITE.name}`,
  description: "Burgers, sides, desserts — three ways to feast.",
};

export default function CategoriesPage() {
  return (
    <main id="main">
      <PageHeader
        pre="Three ways to"
        script="Feast"
        blurb="Pick a lane. Burgers, sides, and something sweet — all straight from the American playbook."
      />
      <CategoryGrid
        big
        blurb="Tap a category to see everything in it — or just point at a picture when you arrive."
      />
    </main>
  );
}
