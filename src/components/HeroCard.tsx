import Image from "next/image";
import type { CSSProperties } from "react";
import type { HeroCardData } from "@/lib/data";
import { BG_CLASS } from "@/lib/bgClass";
import { TILT_SCALE } from "@/lib/data";

type Props = { card: HeroCardData; index: number };

export function HeroCard({ card, index }: Props) {
  const rot = card.tilt * TILT_SCALE;
  return (
    <div
      className="hero-card hero-card-enter relative w-40 sm:w-48 md:w-56 lg:w-64 aspect-square rounded-3xl shadow-[0_24px_40px_-20px_rgba(0,0,0,.35)] overflow-hidden bg-mustard"
      style={{
        "--tilt": `${rot}deg`,
        transform: `rotate(${rot}deg)`,
        animationDelay: `${index * 90}ms`,
        marginLeft: index === 0 ? 0 : -28,
        zIndex: index,
      } as CSSProperties}
    >
      <div className={`absolute inset-0 ${BG_CLASS[card.bg]}`} />
      <Image
        src={card.img}
        alt={card.alt}
        fill
        sizes="(min-width: 1024px) 16rem, (min-width: 640px) 12rem, 10rem"
        priority={index < 2}
        className="object-cover"
      />
    </div>
  );
}
