import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Café AYMANE — Café de spécialité à Guéliz, Marrakech",
  description:
    "Café de spécialité torréfié sur place, thé à la menthe et pâtisseries maison, rue de la Liberté à Guéliz. Commandez sur WhatsApp.",
  openGraph: {
    title: "Café AYMANE — Café de spécialité à Guéliz",
    description: "Espresso, café filtre et pâtisseries maison au cœur de Guéliz, Marrakech.",
    images: ["/assets/img/photo-m61716670-1280.jpg"],
    locale: "fr_MA",
    type: "website",
  },
};

export default function CafeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${cormorant.variable} flex min-h-full flex-1 flex-col bg-espresso text-cream`} lang="fr">
      {children}
    </div>
  );
}
