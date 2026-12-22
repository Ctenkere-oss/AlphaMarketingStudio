/**
 * Questionnaire de démarrage de JESS (/demarrer-jess).
 *
 * Un seul formulaire pour les trois forfaits ; chaque question dit pour
 * quels forfaits elle s'affiche :
 * - Essentiel : tout ce qu'il faut pour installer JESS sans rencontre,
 *   puisque ce forfait se paie directement par carte ;
 * - Pro : le plus possible, le reste se règle à l'appel d'accueil ;
 * - Premium : quelques questions pour commencer, puis un rendez-vous.
 *
 * Module léger, partagé par le navigateur (affichage, validation) et le
 * serveur (validation, courriel). Jamais de mot de passe demandé ici.
 */

export const FORFAITS_JESS = ["jess-essentiel", "jess-pro", "jess-premium"] as const;
export type CleForfaitJess = (typeof FORFAITS_JESS)[number];

export const nomsForfaits: Record<CleForfaitJess, { nom: string; prix: number; installation: number }> = {
  "jess-essentiel": { nom: "JESS Essentiel", prix: 249, installation: 249 },
  "jess-pro": { nom: "JESS Pro", prix: 549, installation: 349 },
  "jess-premium": { nom: "JESS Premium", prix: 1149, installation: 749 },
};

export type QuestionJess = {
  id: string;
  libelle: string;
  type: "texte" | "long" | "choix" | "multi";
  options?: readonly string[];
  aide?: string;
  placeholder?: string;
  /** Obligatoire pour ces forfaits (facultatif pour les autres où elle s'affiche). */
  requisPour?: readonly CleForfaitJess[];
  forfaits: readonly CleForfaitJess[];
};

export type SectionJess = { titre: string; questions: readonly QuestionJess[] };

const TOUS = FORFAITS_JESS;
const COURRIEL: readonly CleForfaitJess[] = ["jess-essentiel", "jess-pro"];
const PRO: readonly CleForfaitJess[] = ["jess-pro"];
const PREMIUM: readonly CleForfaitJess[] = ["jess-premium"];

export const sectionsJess: readonly SectionJess[] = [
  {
    titre: "Votre entreprise",
    questions: [
      { id: "entreprise", libelle: "Nom de votre entreprise", type: "texte", forfaits: TOUS, requisPour: TOUS },
      {
        id: "activite",
        libelle: "Ce que fait votre entreprise, en une phrase",
        type: "texte",
        placeholder: "Ex. : entreprise de rénovation résidentielle à Laval",
        forfaits: TOUS,
        requisPour: TOUS,
      },
      { id: "site", libelle: "Votre site web", type: "texte", placeholder: "exemple.ca", forfaits: TOUS },
      {
        id: "langue",
        libelle: "Dans quelle langue JESS doit-elle écrire ?",
        type: "choix",
        options: ["Français", "Anglais", "Les deux"],
        forfaits: TOUS,
        requisPour: TOUS,
      },
    ],
  },
  {
    titre: "Vos courriels",
    questions: [
      {
        id: "fournisseur",
        libelle: "Où est votre boîte courriel ?",
        type: "choix",
        options: ["Microsoft 365 / Outlook", "Gmail / Google Workspace", "Autre"],
        forfaits: COURRIEL,
        requisPour: COURRIEL,
      },
      {
        id: "boites",
        libelle: "Adresse courriel à brancher",
        type: "texte",
        aide: "Essentiel : une boîte. Pro : jusqu'à trois, séparées par une virgule. Ne nous envoyez jamais de mot de passe : on branche vos boîtes ensemble, de façon sécurisée.",
        forfaits: COURRIEL,
        requisPour: COURRIEL,
      },
      {
        id: "priorites",
        libelle: "Quels courriels sont les plus importants pour vous ?",
        type: "long",
        placeholder: "Ex. : demandes de soumission, clients actuels, fournisseurs",
        forfaits: COURRIEL,
        requisPour: COURRIEL,
      },
      {
        id: "ton",
        libelle: "Comment JESS doit-elle écrire à vos clients ?",
        type: "choix",
        options: [
          "Vouvoiement, plutôt formel",
          "Tutoiement, plutôt amical",
          "Comme moi : je fournirai quelques courriels en exemple",
        ],
        forfaits: COURRIEL,
        requisPour: COURRIEL,
      },
      {
        id: "envoi",
        libelle: "Que peut-elle envoyer sans vous demander ?",
        type: "choix",
        options: [
          "Rien : tout m'est soumis avant l'envoi",
          "Les réponses simples (confirmations, accusés de réception) ; le reste m'est soumis",
        ],
        forfaits: COURRIEL,
        requisPour: COURRIEL,
      },
      {
        id: "crm",
        libelle: "Où suivez-vous vos clients aujourd'hui ?",
        type: "choix",
        options: [
          "Nulle part : JESS crée le suivi",
          "Google Sheets ou Excel",
          "Un CRM (HubSpot, Pipedrive, autre)",
          "Autre",
        ],
        forfaits: COURRIEL,
        requisPour: COURRIEL,
      },
      {
        id: "rappels",
        libelle: "Où voulez-vous recevoir vos rappels ?",
        type: "choix",
        options: ["Par courriel", "Par texto", "Les deux"],
        forfaits: COURRIEL,
        requisPour: COURRIEL,
      },
    ],
  },
  {
    titre: "Votre agenda et vos suivis",
    questions: [
      {
        id: "agenda",
        libelle: "Quel agenda utilisez-vous ?",
        type: "choix",
        options: ["Outlook", "Google Agenda", "Calendly", "Autre ou aucun"],
        forfaits: PRO,
        requisPour: PRO,
      },
      {
        id: "disponibilites",
        libelle: "Vos heures pour les rendez-vous",
        type: "texte",
        placeholder: "Ex. : lundi au vendredi, 9 h à 17 h, rendez-vous de 30 minutes",
        forfaits: PRO,
        requisPour: PRO,
      },
      {
        id: "relance",
        libelle: "Après combien de jours sans réponse relancer un client ?",
        type: "choix",
        options: ["2 jours", "3 jours", "5 jours", "7 jours"],
        forfaits: PRO,
        requisPour: PRO,
      },
      {
        id: "resume",
        libelle: "À quelle heure voulez-vous votre résumé du matin ?",
        type: "choix",
        options: ["7 h", "8 h", "9 h"],
        forfaits: PRO,
      },
      {
        id: "documents",
        libelle: "Quels documents JESS doit-elle préparer ?",
        type: "multi",
        options: ["Soumissions", "Courriels types", "Comptes rendus"],
        forfaits: PRO,
      },
      {
        id: "services",
        libelle: "Vos principaux services et vos prix",
        type: "long",
        aide: "Ou un lien vers la page de votre site qui les présente.",
        forfaits: PRO,
        requisPour: PRO,
      },
    ],
  },
  {
    titre: "Pour préparer votre installation",
    questions: [
      {
        id: "outils",
        libelle: "Les outils que vous utilisez",
        type: "long",
        placeholder: "Ex. : Outlook, Google Agenda, HubSpot, QuickBooks",
        forfaits: PREMIUM,
        requisPour: PREMIUM,
      },
      {
        id: "priorite",
        libelle: "Ce que JESS devrait prendre en charge en premier",
        type: "long",
        forfaits: PREMIUM,
        requisPour: PREMIUM,
      },
      {
        id: "prospection",
        libelle: "Pour la prospection : vos secteurs et vos villes cibles",
        type: "texte",
        forfaits: PREMIUM,
      },
    ],
  },
  {
    titre: "Pour finir",
    questions: [{ id: "commentaire", libelle: "Autre chose à nous dire ?", type: "long", forfaits: TOUS }],
  },
];

export const questionsPour = (forfait: CleForfaitJess) =>
  sectionsJess
    .map((s) => ({ ...s, questions: s.questions.filter((q) => q.forfaits.includes(forfait)) }))
    .filter((s) => s.questions.length > 0);

export const lireForfaitJess = (valeur: unknown): CleForfaitJess | null =>
  typeof valeur === "string" && (FORFAITS_JESS as readonly string[]).includes(valeur)
    ? (valeur as CleForfaitJess)
    : null;
