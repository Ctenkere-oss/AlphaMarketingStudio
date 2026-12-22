/**
 * JESS — Just an Epic Super Secretary. Page en préparation (décembre 2026).
 *
 * Page publique depuis le 21 déc. 2026 : menu Services, grille des services,
 * sitemap et recherche.
 * Prix proposés le 21 déc. 2026 (249 / 549 / 1 149 $ par mois), avec
 * installation offerte sur engagement de 3 mois, ou payée sans engagement.
 * Les capacités décrites sont celles de la version en construction
 * (courriels, rappels, briefing du matin, notes vocales) : à valider avant
 * la mise en ligne.
 */

import type { Etape, Qa } from "./agents";

export type ForfaitJess = {
  nom: string;
  /** Clé du forfait : lien Stripe (Essentiel, Pro) et sujet du formulaire de contact. */
  cle: "jess-essentiel" | "jess-pro" | "jess-premium";
  /** Prix par mois (CAD). */
  prix: number;
  /** Frais d'installation uniques, payés seulement sans engagement (CAD). */
  installation: number;
  resume: string;
  inclus: string[];
  badge?: string;
};

export const jess = {
  slug: "jess-secretaire-ia",
  nom: "JESS",
  acronyme: "Just an Epic Super Secretary",
  metaTitle: "JESS, secrétaire IA | Alpha Marketing Studio",
  metaDescription:
    "JESS envoie vos courriels depuis votre propre boîte, vous rappelle vos rendez-vous et vos tâches, et vous prépare chaque matin le résumé de votre journée.",

  carte:
    "Une secrétaire IA pour vos courriels, votre agenda et vos suivis : réponses envoyées depuis votre boîte, rappels, résumé du matin et consignes par message vocal.",
  prixCarte: "À partir de 249 $ / mois",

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
      titre: "Vos règles, pas les siennes",
      texte: "Vous décidez ce que JESS envoie seule, comme une confirmation de rendez-vous, et ce qu'elle vous soumet d'abord.",
    },
    {
      titre: "Seulement les outils choisis",
      texte: "Elle n'a accès qu'aux boîtes et aux outils que vous branchez lors de l'installation.",
    },
  ],

  forfaitsTitre: "Trois forfaits, de l'assistante à la super secrétaire",
  forfaitsIntro:
    "Commencez par l'essentiel du courriel et du suivi client, ou confiez tout à JESS. Prix en dollars canadiens.",
  forfaits: [
    {
      nom: "JESS Essentiel",
      cle: "jess-essentiel",
      prix: 249,
      installation: 249,
      resume: "Une assistante pour votre boîte courriel et vos contacts.",
      inclus: [
        "Réception et tri de vos courriels, par priorité",
        "Réponses rédigées et envoyées depuis votre boîte, à votre demande",
        "Suivi de vos clients dans un CRM : fiche, historique, prochaine étape",
        "Rappels de vos rendez-vous et de vos tâches",
        "Une boîte courriel branchée",
      ],
    },
    {
      nom: "JESS Pro",
      cle: "jess-pro",
      prix: 549,
      installation: 349,
      badge: "Recommandé",
      resume: "Une adjointe qui organise vos journées et fait vos suivis.",
      inclus: [
        "Tout le forfait Essentiel",
        "Gestion de votre agenda : créneaux proposés, rendez-vous confirmés, rappels envoyés à vos clients",
        "Relances des clients et des soumissions restées sans réponse, selon vos règles",
        "Résumé de votre journée chaque matin et bilan de la semaine",
        "Consignes par message vocal",
        "Connaissance de votre entreprise : services, prix, procédures",
        "Documents préparés : soumissions, courriels types, comptes rendus",
        "Jusqu'à trois boîtes courriel branchées",
      ],
    },
    {
      nom: "JESS Premium",
      cle: "jess-premium",
      prix: 1149,
      installation: 749,
      badge: "La super secrétaire",
      resume: "Notre version la plus avancée de JESS, qui peut tout faire.",
      inclus: [
        "Tout le forfait Pro",
        "Notre modèle d'IA le plus avancé, avec la mémoire complète de votre entreprise : historique, procédures, projets en cours",
        "Les fonctions d'ALFA : prospects trouvés et notés dans vos niches, premiers courriels envoyés depuis votre boîte, dans le respect de la LCAP",
        "Workflows sur mesure branchés sur vos outils",
        "Boîtes courriel et outils branchés selon vos besoins",
        "Bilan mensuel avec notre équipe",
      ],
    },
  ] satisfies ForfaitJess[],
  premiumRendezVous: "Prendre rendez-vous",
  premiumNote:
    "Une installation sur mesure demande de bien connaître votre entreprise : on commence par un appel de 30 minutes.",
  forfaitsConditions: [
    "Le prix par mois est le même avec ou sans engagement. Seule l'installation change.",
    "Avec un engagement de 3 mois, l'installation est gratuite : vous payez l'abonnement pendant au moins 3 mois, puis de mois en mois.",
    "Sans engagement, vous payez l'installation une seule fois (249 $, 349 $ ou 749 $ selon le forfait), puis le même abonnement. Vous arrêtez quand vous voulez.",
    "Exemple : JESS Pro sans engagement, c'est 349 $ au départ, puis 549 $ par mois.",
  ],

  faq: [
    {
      question: "Depuis quelle adresse JESS envoie-t-elle les courriels ?",
      reponse: ["Depuis votre propre boîte, celle que vous choisissez pour chaque courriel."],
    },
    {
      question: "Est-ce que JESS envoie des courriels sans me le demander ?",
      reponse: [
        "Seulement si vous l'autorisez. À l'installation, vous choisissez ce qu'elle peut envoyer seule et ce qu'elle doit vous soumettre avant l'envoi.",
      ],
    },
    {
      question: "Quelle différence entre JESS Premium et ALFA ?",
      reponse: [
        "ALFA fait une seule chose : trouver des prospects et leur écrire. JESS Premium intègre ses fonctions dans une même secrétaire, avec tout le travail de courriel, d'agenda et de suivi.",
      ],
    },
    {
      question: "Puis-je annuler ?",
      reponse: [
        "Oui. Sans engagement, vous annulez quand vous voulez. Avec l'engagement de 3 mois, qui vous évite les frais d'installation, vous annulez en tout temps une fois ces 3 mois passés.",
      ],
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
