import Image from "next/image";
import Link from "next/link";
import type { CategoryLarge } from "@/lib/data";
import { BG_CLASS } from "@/lib/bgClass";

type Props = { cat: CategoryLarge; big?: boolean; href?: string };

export function CategoryCard({ cat, big = false, href = "/menu" }: Props) {
  return (
    <Link
      href={href}
      className={`group relative block ${big ? "h-72 md:h-96" : "h-56 md:h-72"} ${BG_CLASS[cat.bg]} rounded-3xl overflow-hidden text-left shadow-[0_18px_36px_-18px_rgba(0,0,0,.25)] transition-transform duration-500 ease-bounce hover:scale-[1.03] hover:shadow-[0_28px_56px_-20px_rgba(0,0,0,.35)] w-full`}
      aria-label={`View ${cat.label}`}
    >
      <span className="absolute top-4 left-4 z-10 bg-ink text-cream text-xs font-bold px-3 py-1.5 rounded-full font-body uppercase tracking-wide">
        {cat.label}
      </span>
      <Image
        src={cat.img}
        alt={cat.label}
        fill
        sizes="(min-width: 768px) 33vw, 100vw"
        className="object-cover transition-transform duration-500 ease-bounce group-hover:scale-105"
      />
    </Link>
  );
}
