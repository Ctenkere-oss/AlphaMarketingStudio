export type NavItem = { href: string; label: string };

export const primaryNav: NavItem[] = [
  { href: "/services", label: "Services" },
  { href: "/a-propos", label: "À propos" },
  { href: "/blogue", label: "Blogue" },
  { href: "/contact", label: "Contact" },
];

/** Sous-menu « Services » de l'en-tête, regroupé comme la page Services. */
export const servicesMenu: { title: string; items: NavItem[] }[] = [
  {
    title: "Le produit principal",
    items: [{ href: "/services/publicite-meta", label: "Publicités Meta" }],
  },
  {
    title: "Services complémentaires",
    items: [
      { href: "/services/creation-site-web", label: "Création de site web" },
      { href: "/services/gestion-reseaux-sociaux", label: "Gestion des réseaux sociaux" },
      { href: "/services/tournage-video-marketing", label: "Tournage vidéo + marketing" },
    ],
  },
  {
    title: "Agents IA",
    items: [
      { href: "/services/alfa-prospection-b2b", label: "ALFA — prospection B2B" },
      { href: "/services/flair-receptionniste-ia", label: "FLAIR — réceptionniste IA" },
      { href: "/services/jess-secretaire-ia", label: "JESS — secrétaire IA" },
    ],
  },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Services",
    items: [
      { href: "/services/publicite-meta", label: "Publicités Meta" },
      { href: "/services/creation-site-web", label: "Création de site web" },
      { href: "/services/gestion-reseaux-sociaux", label: "Gestion des réseaux sociaux" },
      { href: "/services/tournage-video-marketing", label: "Tournage vidéo + marketing" },
      { href: "/services/alfa-prospection-b2b", label: "ALFA — prospection B2B" },
      { href: "/services/flair-receptionniste-ia", label: "FLAIR — réceptionniste IA" },
      { href: "/services/jess-secretaire-ia", label: "JESS — secrétaire IA" },
    ],
  },
  {
    title: "Studio",
    items: [
      { href: "/a-propos", label: "À propos" },
      { href: "/blogue", label: "Blogue" },
      { href: "/contact", label: "Contact" },
      { href: "/reservation", label: "Consultation gratuite" },
    ],
  },
  {
    title: "Légal",
    items: [
      { href: "/politique-de-confidentialite", label: "Politique de confidentialité" },
      { href: "/conditions-utilisation", label: "Conditions d'utilisation" },
      { href: "/conditions-utilisation#remboursement-et-annulation", label: "Remboursement et annulation" },
    ],
  },
];

export const primaryCta = { href: "/reservation", label: "Prendre un rendez-vous" };
