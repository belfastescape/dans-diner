import Image from "next/image";
import type { MenuItem } from "@/lib/data";
import { BG_CLASS } from "@/lib/bgClass";
import type { CSSProperties } from "react";

type Props = { item: MenuItem; tilt?: number };

export function ProductCard({ item, tilt = 0 }: Props) {
  return (
    <article className="group flex flex-col gap-3">
      <div
        className={`product-card relative aspect-square ${BG_CLASS[item.bg]} rounded-3xl shadow-[0_12px_28px_-12px_rgba(0,0,0,.25)] overflow-hidden`}
        style={{ "--tilt": `${tilt}deg` } as CSSProperties}
      >
        <span className="absolute top-3 left-3 z-10 bg-ink text-cream text-xs font-bold px-3 py-1.5 rounded-full font-body">
          £{item.price}
        </span>
        <Image
          src={item.img}
          alt={item.fullName || item.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex items-baseline justify-between gap-2 px-1">
        <h3 className="font-body font-semibold text-ink text-base md:text-lg">
          {item.fullName || item.name}
        </h3>
      </div>
    </article>
  );
}
