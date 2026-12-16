// Café AYMANE — démo. Toutes les données ici sont fictives (adresse, horaires, prix).

// Numéro WhatsApp utilisé pour les commandes (format international, sans "+").
export const WHATSAPP_NUMBER = "212613277097";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const photo = (file: string) => `/cafe-aymane/menu/${file}`;

export const categories = ["Cafés", "Thés", "Jus", "Pâtisseries"] as const;
export type Category = (typeof categories)[number];

export type MenuItem = {
  name: string;
  category: Category;
  description: string;
  price: number;
  image: string;
  alt: string;
  position?: string;
};

export const menu: MenuItem[] = [
  {
    name: "Espresso",
    category: "Cafés",
    description: "Double ristretto, mélange maison torréfié chaque semaine.",
    price: 15,
    image: photo("espresso.jpg"),
    alt: "Espresso dans une tasse blanche sur sa soucoupe, vu de dessus",
    position: "50% 45%",
  },
  {
    name: "Cappuccino",
    category: "Cafés",
    description: "Espresso, lait entier monté à la vapeur, mousse onctueuse.",
    price: 22,
    image: photo("cappuccino.jpg"),
    alt: "Cappuccino mousseux dans une tasse blanche sur marbre clair",
    position: "50% 50%",
  },
  {
    name: "Flat white",
    category: "Cafés",
    description: "Deux shots d'espresso et un lait velouté, plus serré.",
    price: 25,
    image: photo("flat-white.jpg"),
    alt: "Flat white avec un cœur en latte art, vu de dessus sur zellige blanc",
  },
  {
    name: "Café filtre V60",
    category: "Cafés",
    description: "Origine unique, infusé à la minute, servi en carafe.",
    price: 30,
    image: photo("v60.jpg"),
    alt: "Dripper V60 posé sur sa carafe en verre remplie de café filtre",
    position: "72% 50%",
  },
  {
    name: "Thé à la menthe",
    category: "Thés",
    description: "Thé vert gunpowder, menthe fraîche, servi en théière.",
    price: 18,
    image: photo("the.jpg"),
    alt: "Théière marocaine qui verse le thé dans des verres de menthe fraîche",
    position: "50% 70%",
  },
  {
    name: "Jus d'orange pressé",
    category: "Jus",
    description: "Oranges de la région, pressées à la commande.",
    price: 20,
    image: photo("jus.jpg"),
    alt: "Verre de jus d'orange pressé à côté d'oranges coupées sur une planche",
    position: "72% 55%",
  },
  {
    name: "Cornes de gazelle",
    category: "Pâtisseries",
    description: "Trois pièces, pâte d'amande et eau de fleur d'oranger.",
    price: 25,
    image: photo("cornes.jpg"),
    alt: "Cornes de gazelle à la pâte d'amande tout juste sorties du four",
  },
  {
    name: "Tiramisu maison",
    category: "Pâtisseries",
    description: "Mascarpone, biscuits imbibés à l'espresso, cacao amer.",
    price: 38,
    image: photo("tiramisu.jpg"),
    alt: "Part de tiramisu saupoudrée de cacao sur une assiette blanche",
    position: "40% 50%",
  },
];

export const hours = [
  { days: "Lundi – Vendredi", time: "7h30 – 22h00" },
  { days: "Samedi", time: "8h30 – 23h00" },
  { days: "Dimanche", time: "8h30 – 21h00" },
];

export const address = {
  street: "Rue de la Liberté",
  district: "Guéliz",
  city: "Marrakech",
};

// Carte OpenStreetMap centrée sur Guéliz (démo).
export const mapEmbed =
  "https://www.openstreetmap.org/export/embed.html?bbox=-8.0185%2C31.6305%2C-8.0035%2C31.6395&layer=mapnik";
export const mapLink = "https://www.openstreetmap.org/#map=16/31.6350/-8.0110";
