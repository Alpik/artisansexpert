export const BUSINESS_INFO = {
  name: "Xavier Multiservice Habitat",
  tagline: "Couverture - Charpente - Terrasse à Brest",
  owner: "Xavier",
  ownerTitle: "Gérant & Expert Couvreur",
  phone: "07 83 55 10 44",
  phoneLink: "tel:0783551044",
  address: {
    street: "11 Rue Michel Ollivier",
    city: "29200 Brest",
    full: "11 Rue Michel Ollivier, 29200 Brest",
  },
  googleRating: 4.9,
  googleReviews: 10,
  socialLinks: {
    facebook: "#",
    instagram: "#",
  },
  hours: {
    weekdays: "08:00 - 17:00",
    weekend: "Fermé",
  },
};

export const SERVICES = [
  {
    id: "couverture",
    title: "Couverture",
    description:
      "30 ans d'expérience en couverture. Réparation, rénovation complète ou installation de toiture neuve. Expertise reconnue dans le domaine.",
    icon: "Hammer",
    color: "blue",
    link: "#devis",
    linkText: "Demander un devis",
  },
  {
    id: "charpente",
    title: "Charpenterie",
    description:
      "Garantissez la solidité et la durabilité de votre toiture. Fort de multiples expériences en entreprises du bâtiment.",
    icon: "Building",
    color: "blue",
    link: "#devis",
    linkText: "Demander un devis",
  },
  {
    id: "terrasse",
    title: "Construction de Terrasses",
    description:
      "Solutions personnalisées pour transformer votre jardin en un véritable havre de paix. Aménagement d'espaces extérieurs de qualité.",
    icon: "TreePine",
    color: "blue",
    link: "#devis",
    linkText: "Demander un devis",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    text: "Avis clients bientôt disponibles. Nous sommes fiers de notre note de 4.9/5 sur Google.",
    author: "Client satisfait",
    location: "Brest",
    initial: "C",
    color: "blue",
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
];

export const TRUST_BADGES = [
  { label: "30 ANS D'EXPÉRIENCE" },
  { label: "ARTISAN" },
  { label: "DEVIS GRATUIT" },
];

export const NAV_LINKS = [
  { href: "/#services", label: "Nos Services" },
  { href: "/#devis", label: "Devis Gratuit" },
];

export const KEY_STATS = [
  { value: "30+", label: "Années d'expérience", icon: "Calendar" },
  { value: "4.9★", label: "Note Google (10+ avis)", icon: "Star" },
  { value: "3", label: "Services proposés", icon: "Wrench" },
  { value: "7j/7", label: "Disponible sur RDV", icon: "Clock" },
];

export const INTERVENTION_RADIUS = "30km autour de Brest";
