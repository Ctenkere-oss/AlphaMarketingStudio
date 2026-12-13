import { site } from "./site";

/**
 * Offre de site web à 500 $ : le parcours « Je choisis l'offre ».
 *
 *   bouton de l'offre → /demarrer-mon-site (court formulaire)
 *   → /api/site-web → workflow n8n (alerte + premier aperçu du site)
 *   → /demarrer-mon-site/merci
 *
 * Ensuite, hors du site : un courriel automatique avec des questions plus
 * précises, un court appel, les retouches, le paiement et la mise en ligne.
 */

export type QuestionSiteWeb = {
  /** Clé transmise telle quelle au workflow n8n. Ne pas la changer sans adapter n8n. */
  id: string;
  libelle: string;
  type: "texte" | "texteLong" | "choix";
  requis?: boolean;
  aide?: string;
  exemple?: string;
  choix?: string[];
  /** Longueur maximale de la réponse, en caractères. */
  max?: number;
};

/**
 * QUESTIONS PROVISOIRES — le studio fournira les siennes.
 *
 * Elles couvrent le strict nécessaire pour monter un premier aperçu.
 * Pour les remplacer : modifier cette liste, rien d'autre. Le formulaire,
 * la validation (navigateur et serveur), le courriel de secours et
 * l'envoi à n8n la lisent tous.
 */
export const questionsSiteWeb: QuestionSiteWeb[] = [
  {
    id: "entreprise",
    libelle: "Nom de votre entreprise",
    type: "texte",
    requis: true,
    exemple: "Plomberie Tremblay",
    max: 120,
  },
  {
    id: "activite",
    libelle: "Que fait votre entreprise ?",
    type: "texte",
    requis: true,
    exemple: "Plomberie résidentielle et commerciale",
    max: 200,
  },
  {
    id: "region",
    libelle: "Ville ou région que vous desservez",
    type: "texte",
    requis: true,
    exemple: "Laval et la Rive-Nord",
    max: 120,
  },
  {
    id: "services",
    libelle: "Vos principaux services",
    type: "texteLong",
    requis: true,
    aide: "Un par ligne. Trois à six suffisent.",
    max: 1500,
  },
  {
    id: "presence",
    libelle: "Votre site actuel, ou votre page Facebook ou Instagram",
    type: "texte",
    aide: "Je m'en sers pour reprendre vos photos et votre ton.",
    exemple: "https://…",
    max: 300,
  },
  {
    id: "ambiance",
    libelle: "L'ambiance que vous voulez donner",
    type: "choix",
    choix: [
      "Sobre et professionnelle",
      "Chaleureuse et accueillante",
      "Moderne et audacieuse",
      "Je ne sais pas encore",
    ],
  },
  {
    id: "couleurs",
    libelle: "Les couleurs de votre marque",
    type: "texte",
    exemple: "Bleu marine et doré, ou « aucune pour l'instant »",
    max: 160,
  },
];

export const siteWeb = {
  chemin: "/demarrer-mon-site",
  cheminMerci: "/demarrer-mon-site/merci",
  bouton: `Choisir l'offre à ${site.pricing.website.label}`,

  metaTitle: "Démarrer votre site web à 500 $ — Alpha Marketing Studio",
  metaDescription:
    "Quelques questions sur votre entreprise, et vous recevez un premier aperçu de votre site web avant de payer quoi que ce soit. Site complet à 500 $.",
  etiquette: `Site web à ${site.pricing.website.label}`,
  h1: "Démarrons votre site web",
  lead:
    "Quelques questions sur votre entreprise suffisent pour préparer un premier aperçu de votre site. Vous le voyez avant de payer quoi que ce soit.",

  entrepriseTitre: "Votre entreprise",
  coordonneesTitre: "Vos coordonnées",
  coordonneesAide: "Pour vous envoyer l'aperçu et vous joindre pour la suite.",
  apresEnvoi:
    "Après l'envoi, vous recevez par courriel quelques questions plus précises : elles servent à terminer votre site.",
  boutonEnvoi: "Envoyer mes réponses",

  etapesTitre: "Comment ça se passe",
  etapes: [
    {
      titre: "Le formulaire",
      texte: "Vous répondez à quelques questions sur votre entreprise.",
    },
    {
      titre: "Un premier aperçu",
      texte:
        "À partir de vos réponses, je prépare un premier aperçu de votre site. Vous recevez aussi par courriel quelques questions plus précises.",
    },
    {
      titre: "Un court appel",
      texte: "On regarde l'aperçu ensemble et vous me dites ce qui doit changer, en une seule fois.",
    },
    {
      titre: "Votre accord, puis la mise en ligne",
      texte: `Vous approuvez, vous réglez les ${site.pricing.website.label}, et le site est en ligne au plus tard ${site.pricing.websiteDeliveryDays} jours ouvrables après votre accord.`,
    },
  ],

  merciTitre: "C'est bien reçu",
  merciLead:
    "Vos réponses sont arrivées. Voici exactement ce qui se passe maintenant, pour que vous n'ayez pas à vous demander si quelque chose s'est perdu.",
} as const;
