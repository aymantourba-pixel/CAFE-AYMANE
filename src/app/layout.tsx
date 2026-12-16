import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono, Shrikhand } from "next/font/google";
import SmoothScroll from "./_components/SmoothScroll";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// Texte courant.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
  metadataBase: new URL(SITE_URL),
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} ${shrikhand.variable} h-full antialiased`}
    >
      <body className="cafe-grain flex min-h-full flex-col bg-creme text-brun">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
