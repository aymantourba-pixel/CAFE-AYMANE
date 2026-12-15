import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Crédits photographiques — Café AYMANE",
  description: "Auteurs et licences des photographies utilisées sur le site de démonstration Café AYMANE.",
};

const credits = [
  ["Machine pouring coffee", "Gold Coast Media Lab", "CC0", "https://commons.wikimedia.org/wiki/File:Machine_pouring_coffee_(Unsplash).jpg"],
  ["Double ristretto naked portafilter", "Takeaway", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Double_ristretto_naked_portafilter.jpg"],
  ["Close-up of woman holding coffee cup at cafe", "Chevanon Photography", "CC0", "https://commons.wikimedia.org/wiki/File:Close-up_of_Woman_Holding_Coffee_Cup_at_Cafe_(28217840617).jpg"],
  ["Barista pours steamed milk into a red pitcher", "Shixart1985", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Barista_pours_steamed_milk_into_a_red_pitcher_during_coffee_preparation_in_a_cafe.jpg"],
  ["Drip brewing", "Thomas Martinsen", "CC0", "https://commons.wikimedia.org/wiki/File:Drip_brewing_(Unsplash).jpg"],
  ["Moroccan Mint Tea - 1", "Sarkar Sayantan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Moroccan_Mint_Tea_-_1.jpg"],
  ["Orange juice without any fruits", "Flunse", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Orange_juice_without_any_fruits.jpg"],
  ["Kaab el ghazal Moroccan almond crescent pastries", "الحمازي", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Kaab_el_ghazal_Moroccan_almond_crescent_pastries_on_baking_tray.jpg"],
  ["Piece of chocolate cake on a white plate", "Daria Yakovleva", "CC0", "https://commons.wikimedia.org/wiki/File:Piece_of_chocolate_cake_on_a_white_plate_decorated_with_chocolate_sauce.jpg"],
  ["Barista prepares espresso at coffee shop", "Shixart1985", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Barista_prepares_espresso_at_coffee_shop.jpg"],
  ["Sorting green coffee beans", "Joshua Newton", "CC0", "https://commons.wikimedia.org/wiki/File:Joshua_Newton_2016-10-01_(Unsplash_XpyD7z6AP4g).jpg"],
  ["Serving coffee in a cafe during the morning hours", "Shixart1985", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Serving_coffee_in_a_cafe_during_the_morning_hours_with_a_waiter_carrying_a_tray_of_drinks_for_customers.jpg"],
  ["Roaster cooling tray", "Alex Jones", "CC0", "https://commons.wikimedia.org/wiki/File:Alex_Jones_2014_(Unsplash).jpg"],
  ["Espresso poured into a white cup", "Nathan Dumlao", "CC0", "https://commons.wikimedia.org/wiki/File:Nathan_Dumlao_2017-05-27_(Unsplash).jpg"],
  ["Mint tea, Marrakesh", "Adam Harangozó", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Mint_tea,_Marrakesh.jpg"],
  ["Coffee beans changing color in the roaster", "Jameswasswa", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Closer_look_at_the_progress_of_the_coffee_beans_in_the_roasting_machine_as_they_change_color.jpg"],
  ["Coffee beans from the roasting machine", "Jameswasswa", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Closer_look_at_the_coffee_beans_from_the_coffee_roasting_machine_looking_at_their_progress.jpg"],
];

export default function Credits() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-24">
      <a href="/cafe-aymane" className="link-underline text-sm text-gold">
        ← Retour au Café AYMANE
      </a>
      <h1 className="mt-8 font-display text-5xl font-medium">Crédits photographiques</h1>
      <p className="mt-4 text-latte">
        Photographies libres de droits issues de Wikimedia Commons, recadrées pour le site. Merci à leurs auteurs.
      </p>
      <ul className="mt-12 divide-y divide-gold/15 border-y border-gold/15">
        {credits.map(([title, author, licence, url]) => (
          <li key={url} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <a href={url} target="_blank" rel="noopener noreferrer" className="link-underline text-cream">
              {title}
            </a>
            <span className="shrink-0 text-sm text-latte">
              {author} · {licence}
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
