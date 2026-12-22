/**
 * JESS — Just an Epic Super Secretary. Page en préparation (décembre 2026).
 *
 * La page existe à /services/jess-secretaire-ia mais reste cachée : absente
 * du menu, de la page Services, du sitemap, et non indexée (noIndex).
 * Les prix des forfaits sont volontairement vides : à fixer quand JESS sera
 * terminée. Les capacités décrites sont celles de la version en construction
 * (courriels, rappels, briefing du matin, notes vocales) : à valider avant
 * la mise en ligne.
 */

import type { Etape, Qa } from "./agents";

export type ForfaitJess = {
  nom: string;
  /** Vide tant que le prix n'est pas fixé : la carte affiche « Prix à venir ». */
  prix: string;
  resume: string;
  inclus: string[];
  badge?: string;
};

export const jess = {
  slug: "jess-secretaire-ia",
  nom: "JESS",
  acronyme: "Just an Epic Super Secretary",
  metaTitle: "JESS : secrétaire IA pour entrepreneurs | Alpha Marketing Studio",
  metaDescription:
    "JESS envoie vos courriels depuis votre propre boîte, vous rappelle vos rendez-vous et vos tâches, et vous prépare chaque matin le résumé de votre journée.",

  h1: "Une secrétaire IA qui s'occupe du suivi à votre place",
  promesse:
    "JESS rédige et envoie vos courriels depuis votre propre boîte, vous rappelle vos rendez-vous et vos tâches, et vous prépare chaque matin le résumé de votre journée. Vous lui parlez comme à une adjointe, par écrit ou par message vocal.",
  boutonHero: "Voir les forfaits",
  boutonSecondaire: "Être averti du lancement",

  capacitesTitre: "Ce que JESS fait pour vous",
  capacitesIntro: "Les tâches répétitives d'une secrétaire, sans horaire et sans oubli.",
  capacites: [
    {
      titre: "Vos courriels, envoyés en votre nom",
      texte: "Vous dites quoi écrire et depuis quelle boîte. JESS rédige le courriel et l'envoie depuis votre propre adresse.",
    },
    {
      titre: "Vos rendez-vous et vos tâches, rappelés",
      texte: "JESS vous rappelle ce qui s'en vient, au bon moment, pour que rien ne glisse entre deux journées chargées.",
    },
    {
      titre: "Le résumé de votre journée, chaque matin",
      texte: "Un briefing clair de ce qui vous attend : rendez-vous, tâches et suivis à faire.",
    },
    {
      titre: "Des consignes par message vocal",
      texte: "Entre deux clients, dictez une consigne en message vocal. JESS la comprend et s'en occupe.",
    },
    {
      titre: "Elle connaît votre entreprise",
      texte: "Vos services, vos procédures et vos informations : JESS les apprend pour écrire et répondre juste.",
    },
  ],

  etapesTitre: "Comment se passe l'installation",
  etapesIntro: "Un appel pour cadrer, puis JESS est branchée sur vos outils et prête à travailler.",
  etapes: [
    {
      titre: "L'appel d'accueil",
      texte: "On définit ensemble les boîtes courriel, l'agenda et les tâches que JESS prend en charge.",
    },
    {
      titre: "L'installation",
      texte: "Nous branchons JESS sur vos outils et réglons ce qu'elle peut faire seule ou après votre accord.",
    },
    {
      titre: "L'apprentissage de votre entreprise",
      texte: "Vous lui transmettez vos informations et vos façons de faire ; nous les intégrons.",
    },
    {
      titre: "Au quotidien",
      texte: "Vous lui écrivez ou lui laissez un message vocal, et JESS fait le suivi.",
    },
  ] satisfies Etape[],

  controleTitre: "Vous gardez le contrôle",
  controle: [
    {
      titre: "Seulement ce que vous demandez",
      texte: "JESS envoie les courriels que vous lui demandez, depuis la boîte que vous choisissez.",
    },
    {
      titre: "Seulement les outils choisis",
      texte: "Elle n'a accès qu'aux boîtes et aux outils que vous branchez lors de l'installation.",
    },
  ],

  forfaitsTitre: "Forfaits",
  forfaitsIntro: "Les forfaits et leurs prix seront annoncés au lancement de JESS.",
  prixAVenir: "Prix à venir",
  forfaits: [
    {
      nom: "JESS Essentiel",
      prix: "",
      resume: "À définir.",
      inclus: ["À définir", "À définir", "À définir"],
    },
    {
      nom: "JESS Pro",
      prix: "",
      badge: "Recommandé",
      resume: "À définir.",
      inclus: ["À définir", "À définir", "À définir"],
    },
  ] satisfies ForfaitJess[],

  faq: [
    {
      question: "Depuis quelle adresse JESS envoie-t-elle les courriels ?",
      reponse: ["Depuis votre propre boîte, celle que vous choisissez pour chaque courriel."],
    },
    {
      question: "Est-ce que JESS envoie des courriels sans me le demander ?",
      reponse: ["Non. Elle envoie les courriels que vous lui demandez."],
    },
    {
      question: "Quand JESS sera-t-elle disponible ?",
      reponse: ["Très bientôt. Écrivez-nous pour être averti du lancement."],
    },
  ] satisfies Qa[],

  finalTitre: "Soyez parmi les premiers à travailler avec JESS",
  finalTexte: "Laissez-nous vos coordonnées : nous vous écrivons dès que JESS est prête.",
  finalBouton: "Être averti du lancement",
  construitAvec: "Conçue, installée et entretenue par Alpha Marketing Studio.",
} as const;
