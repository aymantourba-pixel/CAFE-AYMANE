// Café AYMANE — démo. Toutes les données ici sont fictives (adresse, horaires, prix).

// Numéro WhatsApp utilisé pour les commandes (format international, sans "+").
export const WHATSAPP_NUMBER = "212613277097";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const img = (file: string) => `/assets/img/${file}`;

export type MenuItem = {
  name: string;
  description: string;
  price: number;
  image: string;
  alt: string;
  position?: string;
};

export const menu: MenuItem[] = [
  {
    name: "Espresso",
    description: "Double ristretto, mélange maison torréfié chaque semaine.",
    price: 15,
    image: img("photo-m28989985-1200.webp"),
    alt: "Espresso qui coule dans une petite tasse blanche au Café AYMANE",
    position: "62% 62%",
  },
  {
    name: "Cappuccino",
    description: "Espresso, lait entier monté à la vapeur, mousse onctueuse.",
    price: 22,
    image: img("photo-c141.jpg"),
    alt: "Cappuccino versé à la main au Café AYMANE",
    position: "35% 55%",
  },
  {
    name: "Flat white",
    description: "Deux shots d'espresso et un lait velouté, plus serré.",
    price: 25,
    image: img("photo-m201752739-960.jpg"),
    alt: "Lait monté à la vapeur dans un pichet au Café AYMANE",
    position: "40% 55%",
  },
  {
    name: "Café filtre V60",
    description: "Origine unique, infusé à la minute, servi en carafe.",
    price: 30,
    image: img("photo-m61713103.jpg"),
    alt: "Café filtre qui coule dans une carafe en verre au Café AYMANE",
    position: "58% 45%",
  },
  {
    name: "Thé à la menthe",
    description: "Thé vert gunpowder, menthe fraîche, servi en théière.",
    price: 18,
    image: img("photo-f125328488.jpg"),
    alt: "Verre de thé à la menthe fraîche et sa théière au Café AYMANE",
    position: "55% 50%",
  },
  {
    name: "Jus d'orange pressé",
    description: "Oranges de la région, pressées à la commande.",
    price: 20,
    image: img("photo-f404358.jpg"),
    alt: "Verre de jus d'orange pressé au Café AYMANE",
  },
  {
    name: "Cornes de gazelle",
    description: "Trois pièces, pâte d'amande et eau de fleur d'oranger.",
    price: 25,
    image: img("photo-f204224264-500.jpg"),
    alt: "Cornes de gazelle à la pâte d'amande au Café AYMANE",
  },
  {
    name: "Tiramisu maison",
    description: "Mascarpone, biscuits imbibés à l'espresso, cacao amer.",
    price: 38,
    image: img("photo-f104101424.jpg"),
    alt: "Part de tiramisu maison au Café AYMANE",
  },
];

export const gallery = [
  { src: img("photo-m189498721.jpg"), alt: "Plateau de cafés servi le long du comptoir en bois", position: "45% 60%" },
  { src: img("photo-m61712989.jpg"), alt: "Grains fraîchement torréfiés qui refroidissent", position: "30% 50%" },
  { src: img("photo-m61714648-500.jpg"), alt: "Espresso versé dans une tasse blanche sur le comptoir", position: "60% 70%" },
  { src: img("photo-f134125473-960.jpg"), alt: "Verre de thé à la menthe au soleil sur la terrasse", position: "50% 50%" },
  { src: img("photo-m147143898-1200.webp"), alt: "Contrôle de la torréfaction des grains", position: "45% 50%" },
  { src: img("photo-m147143894-1200.webp"), alt: "Grains verts en cours de torréfaction", position: "50% 50%" },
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
