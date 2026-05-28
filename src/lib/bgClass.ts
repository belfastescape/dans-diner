import type { CardBg } from "./data";

// Static class table — Tailwind needs to see the literal classes at build
// time, so interpolated `bg-${name}` would not be detected.
export const BG_CLASS: Record<CardBg, string> = {
  mustard: "bg-mustard",
  cyan:    "bg-cyan",
  lime:    "bg-lime",
  coral:   "bg-coral",
  lilac:   "bg-lilac",
  peach:   "bg-peach",
  deepred: "bg-deepred",
  pink:    "bg-pink",
  sun:     "bg-sun",
  blush:   "bg-blush",
};
