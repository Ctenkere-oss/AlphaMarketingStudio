import { site } from "./site";

/**
 * Les deux forfaits de création de site web, en français et en anglais.
 * Les montants viennent de `site.pricing` : les changer là les change ici.
 */

const web = site.pricing.website.amount;
const google = site.pricing.websiteGoogle.amount;
const entretien = site.pricing.maintenance.amount;

export type ForfaitSiteWeb = {
  nom: string;
  montant: number;
  badge?: string;
  points: readonly string[];
};

export const forfaitsSiteWeb = {
  fr: {
    titre: "Deux forfaits",
    intro:
      "Le site seul, ou le site avec votre présence sur Google. Les deux comprennent la même conception, les mêmes textes rédigés et la même mise en ligne.",
    unite: "forfaitaire",
    forfaits: [
      {
        nom: "Site web",
        montant: web,
        points: [
          "Site de 3 à 6 pages, textes rédigés pour vous",
          "Conçu pour le téléphone d'abord",
          "Formulaire de contact relié à votre boîte courriel",
          "Mise en ligne, hébergement configuré et certificat de sécurité",
          "Une première version avant de payer, si vous le préférez",
        ],
      },
      {
        nom: "Site web + Google",
        montant: google,
        badge: "Le plus complet",
        points: [
          "Tout le forfait Site web",
          "Fiche d'établissement Google créée ou reprise, vérifiée et optimisée : catégories, services, zone desservie, heures, photos et description",
          "Référencement du site : mots-clés de votre métier et de votre secteur, titres et descriptions des pages, données structurées",
          "Site déclaré à Google (Search Console et plan du site) et relié à votre fiche",
          "Coordonnées identiques sur le site, la fiche Google et vos principaux profils en ligne",
          "Un lien direct pour demander des avis Google à vos clients",
        ],
      },
    ] satisfies readonly ForfaitSiteWeb[],
    note: `Entretien à partir de ${site.pricing.maintenance.label} par mois pour les deux forfaits (${site.pricing.maintenance.variable}). La vérification de la fiche par Google peut prendre quelques jours, et aucun classement n'est garanti : Google décide seul de l'ordre de ses résultats.`,
    boutonGoogle: "Prendre un rendez-vous",
  },
  en: {
    titre: "Two packages",
    intro:
      "The website on its own, or the website with your presence on Google. Both include the same design, the same written copy and the same launch.",
    unite: "flat",
    forfaits: [
      {
        nom: "Website",
        montant: web,
        points: [
          "A 3 to 6 page site, copy written for you",
          "Designed for phones first",
          "Contact form connected to your inbox",
          "Launch, hosting setup and security certificate",
          "A first version before you pay, if you prefer",
        ],
      },
      {
        nom: "Website + Google",
        montant: google,
        badge: "Most complete",
        points: [
          "Everything in the Website package",
          "Google Business Profile created or taken over, verified and optimized: categories, services, service area, hours, photos and description",
          "On-site SEO: keywords for your trade and your area, page titles and descriptions, structured data",
          "Site submitted to Google (Search Console and sitemap) and linked to your profile",
          "Consistent contact details across the site, your Google profile and your main online listings",
          "A direct link to ask your customers for Google reviews",
        ],
      },
    ] satisfies readonly ForfaitSiteWeb[],
    note: `Maintenance from $${entretien} a month for both packages (rate varies with certain criteria). Google can take a few days to verify the profile, and no ranking is guaranteed: Google alone decides the order of its results.`,
    boutonGoogle: "Book a call",
  },
} as const;
