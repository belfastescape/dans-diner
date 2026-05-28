import type { Metadata } from "next";
import { Bebas_Neue, Pacifico, Work_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE } from "@/lib/data";

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-work-sans",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
  display: "swap",
});

const pacifico = Pacifico({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pacifico",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE.name} — ${SITE.tagline}`,
  description:
    "New American-style diner on Dublin Street, Edinburgh. Flame-grilled burgers, golden fries, shakes, and classic booth vibes.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${workSans.variable} ${bebasNeue.variable} ${pacifico.variable}`}>
      <body>
        <div className="diner-stripe fixed top-0 left-0 right-0 z-[100]" aria-hidden="true" />
        <a href="#main" className="sr-only focus:not-sr-only fixed top-2 left-2 z-[100] bg-ink text-cream px-4 py-2 rounded-full">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
