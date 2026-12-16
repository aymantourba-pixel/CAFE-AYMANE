import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Crédits photographiques — Café AYMANE",
  description: "Auteurs et licences des photographies utilisées sur le site de Café AYMANE.",
};

const credits = [
  ["Moulin à café manuel et grains", "Yijie Miao", "Licence Unsplash", "https://unsplash.com/photos/TTI0RTz2_IM"],
  ["Eau versée sur un filtre V60", "Art Rachen", "Licence Unsplash", "https://unsplash.com/photos/LR_ZHJtlRFE"],
  ["Tasse de café et biscuit", "Happy & Spice", "Licence Unsplash", "https://unsplash.com/photos/Jmhmk_8oAmk"],
  ["Salle de café lumineuse", "JIRAN FAMILY", "Licence Unsplash", "https://unsplash.com/photos/cceRffKgi6k"],
  ["Espresso vu de dessus", "Monaz Hastam", "Licence Unsplash", "https://unsplash.com/photos/T0PN9E9UcVI"],
  ["Cappuccino sur marbre", "Marianne Krohn", "Licence Unsplash", "https://unsplash.com/photos/l5Q6b-7pzs8"],
  ["Latte art en cœur sur zellige", "Giulia Bertelli", "Licence Unsplash", "https://unsplash.com/photos/CxGtrXKyFQc"],
  ["Dripper V60 sur carafe", "Szymon Satora", "Licence Unsplash", "https://unsplash.com/photos/c-wdaPOmtLQ"],
  ["Thé à la menthe versé", "Jaida Stewart", "Licence Unsplash", "https://unsplash.com/photos/Bmek6EYG9Uk"],
  ["Jus d'orange et oranges coupées", "Rae Wallis", "Licence Unsplash", "https://unsplash.com/photos/Cz6vEIriKZQ"],
  ["Part de tiramisu", "Olga Petnyunene", "Licence Unsplash", "https://unsplash.com/photos/n3GkbNzur3s"],
  ["Kaab el ghazal Moroccan almond crescent pastries", "الحمازي", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Kaab_el_ghazal_Moroccan_almond_crescent_pastries_on_baking_tray.jpg"],
  ["Torréfacteur contre un mur de briques", "Marsela Christina", "Licence Unsplash", "https://unsplash.com/photos/cunEfS-KM8U"],
  ["Tri des grains de café verts", "Joshua Newton", "CC0", "https://commons.wikimedia.org/wiki/File:Joshua_Newton_2016-10-01_(Unsplash_XpyD7z6AP4g).jpg"],
  ["Grains en cours de torréfaction", "Jameswasswa", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Closer_look_at_the_progress_of_the_coffee_beans_in_the_roasting_machine_as_they_change_color.jpg"],
  ["Moulins à café", "Crew", "Licence Unsplash", "https://unsplash.com/photos/0cpACSYMnCo"],
  ["Café filtre sur balance", "Thomas Martinsen", "CC0", "https://commons.wikimedia.org/wiki/File:Drip_brewing_(Unsplash).jpg"],
  ["Café à la cannelle", "Denise Jans", "Licence Unsplash", "https://unsplash.com/photos/b5aR5jPPZTo"],
  ["Latte art sur table en bois", "John Murphey", "Licence Unsplash", "https://unsplash.com/photos/S20DTkRWdnA"],
  ["Verre de thé sur soucoupe", "Simon Gagner", "Licence Unsplash", "https://unsplash.com/photos/M0_nA7a8Abo"],
  ["Petit-déjeuner servi sur une nappe", "AmirHadi Manavi Moghadam", "Licence Unsplash", "https://unsplash.com/photos/sYRA7LQiyPA"],
  ["Msemen et thé à la menthe", "Abdellah Ziki", "Licence Pexels", "https://www.pexels.com/photo/delicious-flatbread-with-cream-spread-on-wooden-table-29473854/"],
  ["Crêpes « aux mille trous » Baghrir", "Jean-François Gornet", "CC BY-SA 2.0", "https://www.flickr.com/photos/43896901@N00/42789256441/"],
  ["Salle avec tables en bois", "Janosch Lino", "Licence Unsplash", "https://unsplash.com/photos/k6w8miMpfUI"],
  ["Comptoir clair et plante", "Ceyda Çiftci", "Licence Unsplash", "https://unsplash.com/photos/-6bhoz-59Ok"],
  ["Fauteuils devant une baie vitrée", "KWON JUNHO", "Licence Unsplash", "https://unsplash.com/photos/4bKpMYjVquo"],
  ["Coin fenêtre et chaises", "KWON JUNHO", "Licence Unsplash", "https://unsplash.com/photos/H6QJDohwopk"],
  ["Salle avec suspensions en osier", "micheile henderson", "Licence Unsplash", "https://unsplash.com/photos/Z--mhaub_Jc"],
  ["Salle aux murs jaunes", "SOUrav EK", "Licence Unsplash", "https://unsplash.com/photos/6BO-DVSBtqs"],
  ["Sachet de café kraft", "mockupbee", "Licence Unsplash", "https://unsplash.com/photos/ghsa1586bVU"],
  ["Sachet kraft sur table blanche", "With Mahdy", "Licence Unsplash", "https://unsplash.com/photos/wizWrRZJXSg"],
  ["Sachet de café et gobelet", "Point Normal", "Licence Unsplash", "https://unsplash.com/photos/PGctPZuz65I"],
];

export default function Credits() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-24">
      <Link href="/" className="link-underline text-sm font-semibold text-brun">
        ← Retour au Café AYMANE
      </Link>
      <h1 className="mt-8 font-retro text-5xl font-black text-brun">Crédits photographiques</h1>
      <p className="mt-4 text-brun-soft">
        Photographies libres de droits issues d&apos;Unsplash, de Pexels, de Flickr et de Wikimedia Commons, recadrées pour le site. Merci à leurs auteurs.
      </p>
      <ul className="mt-12 divide-y divide-brun/15 border-y border-brun/15">
        {credits.map(([title, author, licence, url]) => (
          <li key={url} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <a href={url} target="_blank" rel="noopener noreferrer" className="link-underline text-brun">
              {title}
            </a>
            <span className="shrink-0 text-sm text-brun-soft">
              {author} · {licence}
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
