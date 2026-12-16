/**
 * Tarifs des services Publicités Meta, Gestion des réseaux sociaux et
 * Tournage vidéo + marketing. Source unique : les grilles des pages, les
 * lignes « Prix » des cartes et les données structurées lisent ces
 * valeurs. Changer un prix ici le change partout.
 *
 * Création de site web, SEO local, ALFA et FLAIR ont leurs propres
 * sources (content/site.ts, content/services.ts, content/agents.ts).
 *
 * Règle de rédaction : on ne nomme jamais le vidéaste ni l'entreprise
 * partenaire. On écrit toujours « notre vidéaste partenaire ».
 */

import { mentionPrix, phraseTaxes } from "./site";

/** « 2 349 $ » : espaces insécables comme séparateur de milliers et devant le $. */
export const prix = (n: number) => `${n.toLocaleString("fr-CA").replace(/\s/g, " ")} $`;

export const NOTE_TAXES = mentionPrix;

/** Une ligne de grille : un forfait (ou une formule) et ses prix, colonne par colonne. */
export type LigneTarif = {
  nom: string;
  /** Libellé court de l'onglet, sur petit écran. */
  court: string;
  badge?: string;
  prix: number[];
  /** Ajouté après chaque prix de la ligne, par exemple « /mois ». */
  suffixe?: string;
};

export type Grille = {
  /** Légende du tableau, lue par les lecteurs d'écran. */
  legende: string;
  /** En-tête de la première colonne. */
  entete: string;
  colonnes: string[];
  lignes: LigneTarif[];
};

export type Lien = { avant?: string; texte: string; href: string };

const TOURNAGE = "/services/tournage-video-marketing";
const lienTournage: Lien = { texte: "Voyez notre offre Tournage vidéo + marketing.", href: TOURNAGE };

// ---------------------------------------------------------------------------
// 1. Publicités Meta
// ---------------------------------------------------------------------------

export const tarifsMeta = {
  titre: "Tarifs",
  intro:
    "Frais de gestion. Le budget publicitaire n'est pas inclus : vous le payez directement à Meta, en plus de ces frais.",
  /** Renvoi vers la section du budget minimum, plutôt que de la répéter. */
  renvoiBudget: {
    avant: "Pour le budget publicitaire à prévoir, voyez",
    texte: "le budget minimum pour que ça vaille la peine",
    ancre: "le-budget-minimum-pour-que-ca-vaille-la-peine",
  },
  grille: {
    legende: "Frais de gestion des publicités Meta, selon la formule et la gestion des leads",
    entete: "Formule",
    colonnes: ["Vous gérez vos leads", "Avec gestion des leads par notre agent IA"],
    lignes: [
      { nom: "Gestion mensuelle continue", court: "Gestion continue", prix: [949, 1199], suffixe: "/mois" },
      { nom: "Campagne d'un mois", court: "Campagne d'un mois", prix: [949, 1199] },
      { nom: "Campagne test de 2 semaines", court: "Test de 2 semaines", prix: [649, 799] },
      { nom: "Campagne test d'une semaine", court: "Test d'une semaine", prix: [349, 449] },
    ],
  } satisfies Grille,

  optionIa: {
    id: "option-agent-ia",
    titre: "Option : la gestion des leads par notre agent IA",
    points: [
      "Elle s'adresse seulement aux campagnes à objectif de leads : formulaires instantanés Meta et demandes de soumission. Elle est facultative, et la choisir change le prix (colonne de droite).",
      "Sans l'option, chaque nouveau lead vous est transmis automatiquement, par courriel ou dans un fichier Google Sheets, dès son arrivée. Vous le contactez vous-même : ce sont les prix de la colonne de gauche.",
      "Avec l'option, notre agent IA reçoit chaque lead en quelques secondes, envoie la première réponse et relance les leads qui ne répondent pas, par courriel et par texto quand le lead laisse un numéro de téléphone, en français ou en anglais. Vous approuvez chaque message avant le lancement.",
      `Frais de mise en place uniques de ${prix(249)} la première fois, offerts avec un engagement de 3 mois ou plus.`,
      "Les frais de textos sont inclus jusqu'à 300 leads par mois. Au-delà, les frais de messagerie de tiers sont facturés au coût.",
    ],
  },

  publication: {
    titre: "Publicité Meta + publication sur vos réseaux",
    intro: "Votre contenu, publié sur vos réseaux et utilisé dans votre campagne. Prix par mois.",
    forfaits: [
      { nom: "Départ", volume: "5 publications", prix: 1249 },
      { nom: "Essentiel", volume: "10 publications", prix: 1449 },
      { nom: "Croissance", volume: "15 publications", prix: 1649, badge: "Recommandé" },
      { nom: "Performance", volume: "20 publications", prix: 1849 },
    ],
    note: "Publication : image, vidéo ou carrousel. Budget publicitaire en sus.",
  },

  soumission: "Budget publicitaire important ou structure sur mesure : nous préparons une soumission.",

  /** Ligne « Prix » des cartes (page Services, colonne de la page). */
  carte: `À partir de ${prix(949)} par mois en gestion continue, budget publicitaire en sus. Gestion des leads par agent IA en option pour les campagnes de leads.`,
} as const;

// ---------------------------------------------------------------------------
// 2. Gestion des réseaux sociaux
// ---------------------------------------------------------------------------

export const tarifsReseaux = {
  titre: "Tarifs",
  grille: {
    legende: "Forfaits mensuels de gestion des réseaux sociaux, selon le nombre de publications",
    entete: "Forfait par mois",
    colonnes: ["5 publications", "10 publications", "15 publications", "20 publications"],
    lignes: [
      { nom: "Publication", court: "Publication", prix: [349, 599, 849, 1099] },
      {
        nom: "Gestion complète (Instagram, Facebook, TikTok)",
        court: "Gestion complète",
        prix: [699, 949, 1199, 1449],
      },
    ],
  } satisfies Grille,
  /** Affiché dans les onglets, sur petit écran. */
  unite: "Prix par mois",
  notes: [
    "Une publication peut être une image, une vidéo ou un carrousel.",
    "Publication : rédaction des descriptions et optimisation pour la recherche, planification et publication.",
    "Gestion complète : tout ce que comprend la publication, plus les réponses aux commentaires et aux messages, et la gestion de vos pages pendant le mois.",
  ],
  lien: { avant: "Le contenu est fourni par vous. Besoin qu'on le tourne ?", ...lienTournage } satisfies Lien,
  carte: `À partir de ${prix(349)} par mois.`,
} as const;

// ---------------------------------------------------------------------------
// 3. Tournage vidéo + marketing
// ---------------------------------------------------------------------------

export const tarifsTournage = {
  titre: "Tarifs",
  photos: "Chaque tournage comprend autant de photos que de vidéos.",
  grille: {
    legende: "Forfaits Tournage vidéo + marketing, selon le nombre de vidéos tournées",
    entete: "Forfait",
    colonnes: [
      "5 vidéos (photos incluses)",
      "10 vidéos (photos incluses)",
      "15 vidéos (photos incluses)",
      "20 vidéos (photos incluses)",
    ],
    lignes: [
      { nom: "Tournage + publicité Meta (1 mois)", court: "Publicité Meta", prix: [2599, 3449, 4349, 5249] },
      { nom: "Tournage + publication", court: "Publication", prix: [1999, 3099, 4249, 5399] },
      {
        nom: "Tournage + gestion des réseaux sociaux (1 mois)",
        court: "Gestion",
        prix: [2349, 3449, 4599, 5749],
      },
      {
        nom: "Tournage + gestion + publicité Meta (1 mois)",
        court: "Gestion + publicité",
        badge: "Le plus complet",
        prix: [3299, 4399, 5549, 6699],
      },
      {
        nom: "Tournage + publication + publicité Meta (1 mois)",
        court: "Publication + publicité",
        prix: [2949, 4049, 5199, 6349],
      },
    ],
  } satisfies Grille,
  deuxSemaines: `Campagne Meta de 2 semaines, avec 5 ou 10 vidéos : Tournage + publicité Meta ${prix(2299)} / ${prix(3149)} · Tournage + publication + publicité Meta ${prix(2649)} / ${prix(3749)}.`,
  comprendTitre: "Ce que comprend chaque forfait",
  comprend: [
    { terme: "Tournage", texte: "tournage sur place et montage en format vertical, vidéos et photos." },
    {
      terme: "Publicité Meta",
      texte:
        "montage ou reconstruction du compte publicitaire, pixel Meta et API de conversions, tests d'audiences en continu, rapport avec le coût par résultat.",
    },
    {
      terme: "Publication",
      texte: "descriptions, référencement, planification et publication sur Instagram, Facebook ou TikTok.",
    },
    {
      terme: "Gestion des réseaux sociaux",
      texte:
        "tout ce que comprend la publication, plus les réponses aux commentaires et aux messages et la gestion des pages pendant le mois.",
    },
  ],
  notes: [
    "Pour les forfaits avec publicité Meta, le budget publicitaire n'est pas inclus : vous le payez directement à Meta, en plus de ces frais.",
    "Mandat continu sur plusieurs mois : sur soumission.",
  ],
  optionIa: {
    texte: `Option de gestion des leads par notre agent IA, pour les forfaits avec publicité Meta et les campagnes à objectif de leads seulement, facultative : ${prix(149)} de plus pour une campagne de 2 semaines, ou ${prix(249)} de plus pour une campagne d'un mois, plus des frais de mise en place uniques de ${prix(249)}, offerts avec un engagement de 3 mois ou plus.`,
    lien: {
      texte: "Comment fonctionne l'option",
      href: "/services/publicite-meta#option-agent-ia",
    } satisfies Lien,
  },
  carte: `À partir de ${prix(1999)}.`,
} as const;

/** Offres des données structurées (schema.org), en prix « à partir de ». */
export const offresSchema: Record<string, { price: number; description: string }> = {
  "publicite-meta": {
    price: 949,
    description:
      `Frais de gestion à partir de 949 $ par mois en gestion continue. Budget publicitaire en sus, payé directement à Meta.${phraseTaxes}`,
  },
  "gestion-reseaux-sociaux": {
    price: 349,
    description: `Forfaits mensuels à partir de 349 $ pour 5 publications.${phraseTaxes}`,
  },
  "tournage-video-marketing": {
    price: 1999,
    description:
      `Tournage vidéo et photo, puis publication, gestion des réseaux sociaux ou publicité Meta. À partir de 1 999 $.${phraseTaxes}`,
  },
};
