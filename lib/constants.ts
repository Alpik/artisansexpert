export const BRAND = {
  name: "artisansEXPERT",
  tagline: "L'Excellence Artisanale",
  description:
    "Des artisans qualifiés pour tous vos travaux de rénovation, construction et aménagement.",
  phone: "07 83 55 10 44",
  phoneLink: "tel:+33783551044",
  email: "contact@artisansexpert.fr",
  address: {
    street: "11 Rue Michel Ollivier",
    city: "29200 Brest",
    full: "11 Rue Michel Ollivier, 29200 Brest",
  },
  googleRating: 4.9,
  googleReviews: 47,
  since: "2008",
  socialLinks: {
    facebook: "#",
    instagram: "#",
  },
  hours: {
    weekdays: "08:00 – 18:00",
    saturday: "09:00 – 12:00",
    sunday: "Fermé",
  },
};

// Keep legacy alias for components not yet migrated
export const BUSINESS_INFO = BRAND;

export const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#realisations", label: "Réalisations" },
  { href: "#avis", label: "Avis" },
];

export const SERVICES = [
  {
    id: "couverture",
    number: "01",
    title: "Couverture & Toiture",
    description:
      "Réparation, rénovation et pose de toiture neuve. Ardoise, tuile, zinc — chaque matériau maîtrisé avec précision.",
  },
  {
    id: "charpente",
    number: "02",
    title: "Charpenterie",
    description:
      "Charpente traditionnelle et industrielle. Structure solide et durable pour la longévité de votre habitat.",
  },
  {
    id: "maconnerie",
    number: "03",
    title: "Maçonnerie",
    description:
      "Gros œuvre, enduits, rénovation de façades. Des fondations aux finitions, l'expertise au service de votre projet.",
  },
  {
    id: "terrasse",
    number: "04",
    title: "Terrasses & Extérieurs",
    description:
      "Construction et aménagement de terrasses sur mesure. Bois, composite, carrelage — votre espace extérieur idéal.",
  },
  {
    id: "isolation",
    number: "05",
    title: "Isolation & Plâtrerie",
    description:
      "Isolation thermique et acoustique, plâtrerie fine. Confort et performance énergétique pour votre logement.",
  },
  {
    id: "renovation",
    number: "06",
    title: "Rénovation Complète",
    description:
      "De la conception à la livraison, nous pilotons votre projet de rénovation globale avec un interlocuteur unique.",
  },
];

export const STATS = [
  { value: 15, suffix: "+", label: "Années d'expérience" },
  { value: 500, suffix: "+", label: "Projets réalisés" },
  { value: 98, suffix: "%", label: "Clients satisfaits" },
  { value: 4.9, suffix: "★", label: "Note Google" },
];

export const TESTIMONIALS = [
  {
    id: 1,
    text: "Travail impeccable sur notre toiture. Équipe sérieuse, ponctuelle et très professionnelle. Je recommande vivement artisansEXPERT pour la qualité de leur travail.",
    author: "Marie L.",
    location: "Brest",
    rating: 5,
  },
  {
    id: 2,
    text: "Notre terrasse a été réalisée dans les délais prévus avec des matériaux de qualité. Le résultat dépasse nos attentes. Bravo à toute l'équipe !",
    author: "Thomas R.",
    location: "Guipavas",
    rating: 5,
  },
  {
    id: 3,
    text: "Très satisfait de la rénovation de notre façade. Propres, organisés, et un vrai savoir-faire artisanal. C'est rassurant de travailler avec de vrais professionnels.",
    author: "Isabelle M.",
    location: "Plouzané",
    rating: 5,
  },
];

export const ENGAGEMENTS = [
  {
    number: "I",
    title: "Devis détaillé",
    description:
      "Chaque projet commence par une visite sur site et un devis gratuit, transparent, sans surprise.",
  },
  {
    number: "II",
    title: "Artisans certifiés",
    description:
      "Tous nos artisans sont qualifiés, assurés et formés aux dernières normes du bâtiment.",
  },
  {
    number: "III",
    title: "Délais respectés",
    description:
      "Nous nous engageons sur des délais précis et les tenons. Votre temps est précieux.",
  },
  {
    number: "IV",
    title: "Garantie décennale",
    description:
      "Tous nos travaux sont couverts par notre assurance décennale pour votre tranquillité d'esprit.",
  },
];

export const COVERAGE_AREAS = [
  "Brest",
  "Gouesnou",
  "Guipavas",
  "Plouzané",
  "Bohars",
  "Le Relecq-Kerhuon",
  "Guilers",
  "Saint-Renan",
  "Landerneau",
  "Lesneven",
];

export const KEY_STATS = STATS;
export const TRUST_BADGES = [
  { label: "15 ANS D'EXPÉRIENCE" },
  { label: "ARTISANS CERTIFIÉS" },
  { label: "DEVIS GRATUIT" },
];
export const INTERVENTION_RADIUS = "30km autour de Brest";
