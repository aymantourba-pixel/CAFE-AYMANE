import type { Metadata } from "next";
import { Fraunces, Shrikhand } from "next/font/google";
import SmoothScroll from "./_components/SmoothScroll";

// Titres marron : serif très gras aux angles adoucis (esprit années 70).
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
});

// Mot terracotta : display « groovy » aux courbes généreuses.
const shrikhand = Shrikhand({
  variable: "--font-shrikhand",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Café AYMANE — Café de spécialité à Guéliz, Marrakech",
  description:
    "Café de spécialité torréfié sur place, café filtre V60, thé à la menthe et pâtisseries maison, rue de la Liberté à Guéliz. Commandez sur WhatsApp.",
  openGraph: {
    title: "Café AYMANE — Café de spécialité à Guéliz",
    description: "Torréfier, verser, savourer : le café de spécialité au cœur de Guéliz, Marrakech.",
    locale: "fr_MA",
    type: "website",
  },
};

export default function CafeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${fraunces.variable} ${shrikhand.variable} cafe-grain flex min-h-full flex-1 flex-col bg-creme text-brun`}
      lang="fr"
    >
      <SmoothScroll />
      {children}
    </div>
  );
}
