// Café AYMANE — contenu des sections de la page d'accueil.
// ⚠️ Tout ce qui est marqué « À CONFIRMER » est un exemple (placeholder) : remplacez-le par les vraies infos.

const more = (f: string) => `/cafe-aymane/more/${f}`;
const lib = (f: string) => `/assets/img/${f}`;

// À CONFIRMER : le vrai compte Instagram du café.
export const INSTAGRAM_URL = "https://www.instagram.com/";
export const INSTAGRAM_HANDLE = "@cafe.aymane"; // À CONFIRMER

export const histoire = {
  image: more("histoire.jpg"),
  alt: "Torréfacteur à café installé contre un mur de briques dans la boutique",
  paragraphs: [
    "Café AYMANE, c'est un comptoir de quartier à Guéliz, rue de la Liberté. On y sert le café qu'on torréfie nous-mêmes, dans la boutique, chaque semaine.",
    "Nos grains verts arrivent d'Éthiopie, du Brésil et de Colombie. On les torréfie en petites quantités, on les laisse reposer quelques jours, puis on les moud à la commande : c'est tout le secret d'une tasse qui a du goût.",
    "Le matin, on sert aussi le petit-déjeuner marocain, l'atay et les pâtisseries maison. Bref : un endroit où l'on revient.",
  ],
};

export const etapes = [
  {
    n: "01",
    title: "Choisir les grains",
    text: "Des cafés verts de trois origines, triés à la main avant chaque torréfaction.",
    image: lib("photo-m62054123-960.jpg"),
    alt: "Main qui trie des grains de café verts dans un large panier",
  },
  {
    n: "02",
    title: "Torréfier",
    text: "Chaque semaine, dans la boutique, en petits lots pour garder les arômes.",
    image: lib("photo-m147143898-1200.webp"),
    alt: "Sonde du torréfacteur tenant quelques grains fraîchement torréfiés",
  },
  {
    n: "03",
    title: "Moudre",
    text: "À la minute, réglé pour chaque méthode : espresso, V60 ou café filtre.",
    image: more("etape-mouture.jpg"),
    alt: "Deux moulins à café professionnels remplis de grains sur le comptoir",
  },
  {
    n: "04",
    title: "Préparer",
    text: "Extraction pesée et chronométrée, servie tout de suite, à table.",
    image: lib("photo-m61713103-960.jpg"),
    alt: "Café filtre qui coule dans une carafe en verre posée sur une balance",
  },
];

// Prix À CONFIRMER.
export const signatures = [
  {
    name: "Café cannelle & fleur d'oranger",
    price: 22,
    story:
      "Le café de nos grands-mères, revisité : un espresso allongé, un bâton de cannelle et quelques gouttes d'eau de fleur d'oranger. Doux, épicé, très marocain.",
    image: more("sig-cannelle.jpg"),
    alt: "Tasse de café surmontée de bâtons de cannelle sur fond beige",
    position: "50% 50%",
  },
  {
    name: "Latte à l'amlou",
    price: 26,
    story:
      "Notre double espresso, un lait entier monté et une cuillère d'amlou maison — amandes grillées, huile d'argan et miel. Comme un goûter dans une tasse.",
    image: more("sig-amlou.jpg"),
    alt: "Latte avec un dessin de latte art servi dans un gobelet sur une table en bois",
    position: "50% 75%",
  },
  {
    name: "Atay à la chiba",
    price: 18,
    story:
      "L'hiver à Marrakech, l'atay se prend avec de la chiba (absinthe) en plus de la menthe. Plus amer, plus parfumé : le thé des connaisseurs.",
    image: more("sig-chiba.jpg"),
    alt: "Verre de thé ambré posé sur une soucoupe blanche, lumière chaude",
    position: "50% 60%",
  },
];

// Prix et horaires du petit-déjeuner À CONFIRMER.
export const ftour = {
  hours: "Servi tous les jours jusqu'à 12h", // À CONFIRMER
  formules: [
    {
      name: "Formule Beldi",
      price: 35,
      items: ["Msemen et baghrir", "Amlou maison et miel", "Huile d'olive de la région", "Thé à la menthe"],
      image: more("ftour-baghrir.jpg"),
      alt: "Baghrir, crêpes marocaines aux mille trous, disposés en rosace sur une table de petit-déjeuner",
    },
    {
      name: "Formule Khlii",
      price: 50,
      items: ["Œufs au khlii", "Msemen chaud", "Olives et fromage frais", "Jus d'orange pressé", "Café ou thé"],
      image: more("ftour-khlii.jpg"),
      alt: "Petit-déjeuner servi sur une nappe : œufs au plat, tomates, fromage, pain et thé",
      featured: true,
    },
    {
      name: "Formule Msemen",
      price: 30,
      items: ["Deux msemen", "Amlou ou miel", "Huile d'olive", "Café au choix"],
      image: more("ftour-msemen.jpg"),
      alt: "Msemen doré et feuilleté avec du fromage frais, servi avec un thé à la menthe",
    },
  ],
};

// Chiffres À CONFIRMER (exemples donnés par le client).
export const chiffres = [
  { value: 50000, prefix: "+", suffix: "", label: "tasses servies" },
  { value: 7, prefix: "", suffix: "j/7", label: "ouvert toute la semaine" },
  { value: 100, prefix: "", suffix: " %", label: "torréfié sur place" },
  { value: 3, prefix: "", suffix: "", label: "origines de café" },
];

// Photos d'ambiance : images libres de droits en attendant les vraies photos du café (À REMPLACER).
export const ambiance = [
  { src: more("amb-2.jpg"), w: 1400, h: 2100, alt: "Comptoir clair avec tabourets en bois et grande fenêtre" },
  { src: more("amb-1.jpg"), w: 1400, h: 935, alt: "Salle avec tables en bois et guirlande lumineuse" },
  { src: more("amb-4.jpg"), w: 1400, h: 1723, alt: "Coin fenêtre avec chaises colorées et plantes" },
  { src: more("amb-3.jpg"), w: 1400, h: 2100, alt: "Fauteuils en rotin devant une grande baie vitrée" },
  { src: more("amb-6.jpg"), w: 1400, h: 933, alt: "Salle aux murs jaunes, tables claires et escalier en bois" },
  { src: more("amb-5.jpg"), w: 1400, h: 2100, alt: "Salle lumineuse avec suspensions en osier et plantes" },
];

// Lien « Laisser un avis » de la fiche Google du café.
// Où le trouver : Google Business Profile → « Demander des avis » → copier le lien (ex. https://g.page/r/…/review).
// Tant que ce lien est vide, le bouton Google ne s'affiche pas : la section propose de donner son avis sur WhatsApp.
export const GOOGLE_REVIEW_URL = "";

// Ce que les clients peuvent raconter (aucun avis inventé : la section invite à en laisser un).
export const avisPistes = [
  { n: "01", title: "Votre boisson", text: "Le café, le thé ou la pâtisserie que vous avez goûté." },
  { n: "02", title: "L'accueil", text: "Le service, l'ambiance, le moment passé chez nous." },
  { n: "03", title: "Une idée", text: "Ce qui vous ferait revenir, ou ce qu'on peut améliorer." },
];

// Origines et prix À CONFIRMER.
export const grains = [
  {
    name: "Éthiopie",
    region: "Yirgacheffe",
    notes: "Floral, agrumes, thé noir",
    weight: "250 g",
    price: 70,
    image: more("sac-1.jpg"),
    alt: "Sachet de café kraft refermable sur fond clair",
  },
  {
    name: "Brésil",
    region: "Cerrado",
    notes: "Chocolat, noisette, sucre roux",
    weight: "250 g",
    price: 60,
    image: more("sac-2.jpg"),
    alt: "Sachet de café kraft posé sur une table blanche, ombre douce",
  },
  {
    name: "Colombie",
    region: "Huila",
    notes: "Caramel, fruits rouges",
    weight: "250 g",
    price: 65,
    image: more("sac-3.jpg"),
    alt: "Sachet de café kraft et gobelet sur fond rose poudré",
  },
];

// Réponses À CONFIRMER.
export const faq = [
  {
    q: "Y a-t-il le wifi ?",
    a: "Oui, le wifi est gratuit pour les clients. Le code est sur votre ticket ou au comptoir.",
  },
  {
    q: "Avez-vous une terrasse ?",
    a: "Oui, une petite terrasse sur la rue de la Liberté, à l'ombre le matin.",
  },
  {
    q: "Livrez-vous ?",
    a: "Oui, à Guéliz et dans les quartiers proches : commandez sur WhatsApp, on vous indique le délai et les frais.",
  },
  {
    q: "Peut-on réserver une table ?",
    a: "Pour les groupes de 6 personnes et plus, oui : envoyez-nous un message WhatsApp la veille.",
  },
  {
    q: "Où se garer ?",
    a: "Places de stationnement payantes dans la rue et parkings publics à quelques minutes à pied dans Guéliz.",
  },
];
