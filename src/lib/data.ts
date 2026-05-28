export type CardBg =
  | "mustard" | "cyan" | "lime" | "coral" | "lilac" | "peach" | "deepred" | "pink"
  | "sun" | "blush";

export const SITE = {
  name: "Dan's Diner",
  tagline: "Classic American comfort. Edinburgh heart.",
  address: "32 Dublin Street, Edinburgh EH3 6NN",
  phone: "07389 05467",
  phoneHref: "tel:+44738905467",
  email: "contact@dansdineredinburgh.co.uk",
  hours: "Mon–Sun, 8am – 10pm",
  mapsQuery: "Dan's+Diner+32+Dublin+Street+Edinburgh+EH3+6NN",
} as const;

const SF = (file: string) => `/images/SOUL-FOOD/${file}`;
const AD = (file: string) => `/images/AMERICAN-DINER/${file}`;

export type MenuItem = {
  id: string;
  name: string;
  fullName?: string;
  price: string;
  emoji: string;
  bg: CardBg;
  img: string;
};

export type MenuCategory = "burgers" | "sides" | "desserts";

export const MENU: Record<MenuCategory, MenuItem[]> = {
  burgers: [
    { id: "classic", name: "Classic", fullName: "Dan's Classic Stack", price: "10.50", emoji: "🍔", bg: "mustard",
      img: SF("classic-bacon-burger.webp") },
    { id: "cheese", name: "Cheese", fullName: "Route 66 Cheeseburger", price: "11.20", emoji: "🧀", bg: "cyan",
      img: SF("cheddar-cheeseburger-steak-fries.webp") },
    { id: "bacon", name: "Bacon", fullName: "Bacon & Blue Melt", price: "12.50", emoji: "🥓", bg: "coral",
      img: SF("bacon-jam-burger.webp") },
    { id: "chicken", name: "Chicken", fullName: "Nashville Hot Chicken", price: "11.90", emoji: "🍗", bg: "lime",
      img: SF("fried-chicken-slider.webp") },
    { id: "vegan", name: "Veggie", fullName: "Garden State Veggie", price: "10.95", emoji: "🥬", bg: "lilac",
      img: SF("garden-fresh-burger.webp") },
    { id: "double", name: "Double", fullName: "Double Stack Deluxe", price: "14.50", emoji: "🍔", bg: "deepred",
      img: SF("triple-patty-cheeseburger.webp") },
  ],
  sides: [
    { id: "fries", name: "Fries", fullName: "Golden Diner Fries", price: "4.95", emoji: "🍟", bg: "mustard",
      img: SF("double-cheese-fries.webp") },
    { id: "rings", name: "Onion Rings", fullName: "Crispy Onion Rings", price: "5.50", emoji: "🧅", bg: "peach",
      img: SF("pastrami-onion-rings.webp") },
    { id: "sliders", name: "Sliders", fullName: "Mini Slider Board", price: "6.25", emoji: "🍔", bg: "lime",
      img: SF("bacon-sliders-board.webp") },
  ],
  desserts: [
    { id: "donuts", name: "Donuts", fullName: "Glazed Donut Stack", price: "5.50", emoji: "🍩", bg: "coral",
      img: SF("glazed-donut-stack.webp") },
    { id: "icecream", name: "Sundae", fullName: "Double Scoop Sundae", price: "4.95", emoji: "🍦", bg: "cyan",
      img: SF("double-scoop-ice-cream.webp") },
    { id: "shake", name: "Shake", fullName: "Strawberry Milkshake", price: "5.25", emoji: "🥤", bg: "lilac",
      img: AD("strawberry-milkshake-diner.webp") },
  ],
};

export type HeroCardData = { bg: CardBg; tilt: number; emoji: string; img: string; alt: string };

export const HERO_CARDS: HeroCardData[] = [
  { bg: "coral", tilt: -8, emoji: "🍔", img: SF("wood-board-cheeseburger.webp"), alt: "Cheeseburger on a wooden board" },
  { bg: "cyan", tilt: 4, emoji: "🍟", img: SF("double-cheese-fries.webp"), alt: "Golden loaded fries" },
  { bg: "mustard", tilt: -3, emoji: "🥤", img: AD("strawberry-milkshake-diner.webp"), alt: "Strawberry milkshake in a retro diner" },
  { bg: "lime", tilt: 6, emoji: "🍩", img: SF("assorted-gourmet-donuts.webp"), alt: "Assorted gourmet donuts" },
  { bg: "lilac", tilt: -5, emoji: "🍦", img: SF("double-scoop-ice-cream.webp"), alt: "Double scoop ice cream sundae" },
];

export type Hero3DItem = { img: string; alt: string; bg: CardBg };

export const HERO_3D_ITEMS: Hero3DItem[] = [
  { img: SF("classic-bacon-burger.webp"), alt: "Classic bacon burger", bg: "deepred" },
  { img: SF("double-decker-cheeseburger.webp"), alt: "Double decker cheeseburger", bg: "coral" },
  { img: AD("strawberry-milkshake-diner.webp"), alt: "Strawberry milkshake", bg: "pink" },
  { img: SF("double-cheese-fries.webp"), alt: "Loaded golden fries", bg: "lime" },
  { img: SF("chocolate-frosted-donuts.webp"), alt: "Chocolate frosted donuts", bg: "mustard" },
  { img: SF("pretzel-cheeseburger-closeup.webp"), alt: "Pretzel bun cheeseburger", bg: "deepred" },
  { img: SF("fried-egg-burger.webp"), alt: "Fried egg burger", bg: "coral" },
  { img: SF("assorted-gourmet-donuts.webp"), alt: "Gourmet donut assortment", bg: "pink" },
  { img: SF("retro-car-window-burger.webp"), alt: "Retro drive-in style burger", bg: "mustard" },
];

export const ABOUT_IMAGE = AD("retro-diner-wide-interior.webp");

export type Testimonial = { name: string; role: string; text: string; avatar: string };

export const TESTIMONIALS: Testimonial[] = [
  { name: "Fiona", role: "Stockbridge local", text: "Proper American portions without leaving Edinburgh. The Route 66 cheeseburger and a milkshake — that's my Saturday sorted.", avatar: "https://i.pravatar.cc/120?img=47" },
  { name: "James", role: "Office lunch crew", text: "We walk over from the West End every Friday. Fast service, booth vibes, and fries that stay crispy all the way back to the desk.", avatar: "https://i.pravatar.cc/120?img=12" },
  { name: "Amira", role: "Food blogger", text: "The Nashville hot chicken slider has real kick. Neon booths, checkered floor, cherry pie — it feels like a road trip stop on Dublin Street.", avatar: "https://i.pravatar.cc/120?img=32" },
  { name: "Callum", role: "Late-night regular", text: "Open till ten and the double stack hits every time. Best diner this side of the Atlantic, no question.", avatar: "https://i.pravatar.cc/120?img=15" },
];

export const FAQ: { q: string; a: string }[] = [
  { q: "Do you do takeaway?", a: "Yes — the full sample menu is available to take away. Walk in and we'll have your order ready in minutes, or ask about collection times for larger orders." },
  { q: "Are there vegetarian options?", a: "Our Garden State Veggie stack is fully plant-based. Fries are cooked in vegetable oil. Please mention any allergies when you order." },
  { q: "Can I book a table?", a: "We're walk-in friendly with classic booth seating. No reservations needed — turnover is brisk, and mid-afternoon is usually quietest." },
  { q: "Do you cater for groups?", a: "Absolutely. Email us at least 48 hours ahead for burger boxes, sides, and shakes. We offer a discount for groups of 10 or more." },
  { q: "What about gluten-free?", a: "We can swap a GF bun on any burger for +£1.50. Our fryer is shared — please ask at the counter if you need strict celiac guidance." },
  { q: "Where can I park?", a: "Pay-and-display bays on Dublin Street and nearby side streets. Q-Park Charlotte Square is a short walk if you prefer a car park." },
];

export type CategoryLarge = { id: MenuCategory; label: string; bg: CardBg; emoji: string; img: string; blurb: string };

export const CATEGORIES_LARGE: CategoryLarge[] = [
  { id: "burgers", label: "Burgers", bg: "sun", emoji: "🍔", img: SF("flame-grilled-burger-patties.webp"),
    blurb: "Flame-grilled stacks, pretzel buns, and secret sauces. Six classics from the American playbook." },
  { id: "sides", label: "Sides", bg: "peach", emoji: "🍟", img: SF("double-cheese-fries.webp"),
    blurb: "Crispy fries, golden rings, and shareable sliders. The supporting cast that steals the show." },
  { id: "desserts", label: "Desserts", bg: "lilac", emoji: "🍩", img: SF("assorted-gourmet-donuts.webp"),
    blurb: "Donut stacks, sundaes, and thick shakes. Save room — or don't. We won't judge." },
];

export type PageDef = { id: string; label: string; href: string };

export const PAGES: PageDef[] = [
  { id: "home",       label: "Home",       href: "/" },
  { id: "menu",       label: "Menu",       href: "/menu" },
  { id: "categories", label: "Categories", href: "/categories" },
  { id: "contact",    label: "Contact",    href: "/contact" },
];

export const ORDER_URL = "#order";
export const INSTAGRAM_URL = "https://instagram.com/dansdineredinburgh";

export const TILT_SCALE = 1.6;
