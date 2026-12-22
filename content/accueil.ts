import { site } from "./site";
import { prix } from "./tarifs";
import { price } from "@/lib/langue";

/**
 * Versions courtes des blocs de l'accueil (FR et EN) : une ligne et un
 * prix par service, trois points pour « Pas d'intermédiaire ». Le détail
 * complet reste sur chaque page de service. Les montants sont les mêmes
 * que ceux de la FAQ et des pages de service.
 */

const web = site.pricing.website.amount;
const google = site.pricing.websiteGoogle.amount;

export type CarteService = {
  href: string;
  mark: string;
  nom: string;
  ligne: string;
  prix: string;
  badge?: string;
};

export const accueil = {
  fr: {
    servicesIntro: "Chaque service a sa page, avec le détail et les prix.",
    voir: "Voir le service",
    services: [
      { href: "/services/publicite-meta", mark: "meta", nom: "Publicités Meta", ligne: "Des demandes de soumission grâce à Facebook et Instagram.", prix: `Dès ${prix(949)} par mois`, badge: "Produit principal" },
      { href: "/services/creation-site-web", mark: "web", nom: "Création de site web", ligne: "Un site rapide, prêt en 5 jours ouvrables.", prix: `${prix(web)} ou ${prix(google)} avec Google` },
      { href: "/services/gestion-reseaux-sociaux", mark: "social", nom: "Gestion des réseaux sociaux", ligne: "Des profils actifs, sans y passer vos soirées.", prix: `Dès ${prix(349)} par mois` },
      { href: "/services/tournage-video-marketing", mark: "video", nom: "Tournage vidéo + marketing", ligne: "Des vidéos tournées sur place pour vos publicités.", prix: `Dès ${prix(1999)}` },
      { href: "/services/alfa-prospection-b2b", mark: "alfa", nom: "ALFA, prospection B2B", ligne: "Un agent IA qui trouve et note vos prochains clients.", prix: `Dès ${prix(649)} par mois` },
      { href: "/services/flair-receptionniste-ia", mark: "flair", nom: "FLAIR, réceptionniste IA", ligne: "Un agent IA qui répond à vos clients, jour et nuit.", prix: `Dès ${prix(949)}` },
      { href: "/services/jess-secretaire-ia", mark: "jess", nom: "JESS, secrétaire IA", ligne: "Une secrétaire IA pour vos courriels, votre agenda et vos suivis.", prix: `Dès ${prix(249)} par mois` },
    ] satisfies CarteService[],
    sansIntermediaire: [
      { icone: "personne", texte: "Un seul interlocuteur : le studio qui connaît votre dossier." },
      { icone: "bouclier", texte: "Aucun junior à qui l'on confie votre budget." },
      { icone: "rapport", texte: "Campagnes, réponses et rapport mensuel faits au même endroit." },
    ],
    autresQuestions: "Voir les autres questions",
    detailCampagne: "Voir le détail de la campagne",
  },
  en: {
    servicesIntro: "Each service has its own page, with the details and prices.",
    voir: "See the service",
    services: [
      { href: "/en/services/meta-ads", mark: "meta", nom: "Meta ads", ligne: "Leads from Facebook and Instagram.", prix: `From ${price(949)} a month`, badge: "Core service" },
      { href: "/en/services/website-design", mark: "web", nom: "Website design", ligne: "A fast site, ready in 5 business days.", prix: `${price(web)} or ${price(google)} with Google` },
      { href: "/en/services/social-media-management", mark: "social", nom: "Social media management", ligne: "Active profiles without spending your evenings on them.", prix: `From ${price(349)} a month` },
      { href: "/en/services/video-production", mark: "video", nom: "Video production + marketing", ligne: "Videos shot on site to feed your ads.", prix: `From ${price(1999)}` },
      { href: "/services/alfa-prospection-b2b", mark: "alfa", nom: "ALFA, B2B prospecting", ligne: "An AI agent that finds and scores your next customers.", prix: `From ${price(649)} a month` },
      { href: "/services/flair-receptionniste-ia", mark: "flair", nom: "FLAIR, AI receptionist", ligne: "An AI agent that answers your customers, day and night.", prix: `From ${price(949)}` },
      { href: "/services/jess-secretaire-ia", mark: "jess", nom: "JESS, AI secretary", ligne: "An AI secretary for your email, calendar and follow-ups.", prix: `From ${price(249)} a month` },
    ] satisfies CarteService[],
    sansIntermediaire: [
      { icone: "personne", texte: "One point of contact: the studio that knows your file." },
      { icone: "bouclier", texte: "No junior handed your budget." },
      { icone: "rapport", texte: "Campaigns, replies and monthly report, all in one place." },
    ],
    autresQuestions: "See more questions",
    detailCampagne: "See the campaign details",
  },
} as const;
