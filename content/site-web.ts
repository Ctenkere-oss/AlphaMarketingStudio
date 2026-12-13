import { site } from "./site";

/**
 * Offre de site web à 500 $ : parcours et formulaire 1.
 *
 * Source : « Website service ($500) — Client intake forms » (13 décembre
 * 2026). Le site ne gère que le formulaire 1 (fenêtre surgissante) et son
 * envoi au webhook n8n. Le reste — enregistrement des réponses, courriels
 * d'alerte, courriel de suivi, formulaire 2 — est construit dans n8n.
 *
 *   bouton « Choisir l'offre à 500 $ » → fenêtre du formulaire 1
 *   → envoi multipart/form-data à FORM1_WEBHOOK_URL (n8n)
 *   → message de confirmation dans la fenêtre
 *
 * Les valeurs envoyées à n8n (`valeur`) sont celles du tableau du README :
 * ne les changez pas sans adapter le workflow.
 */

export type Option = { valeur: string; libelle: string };

export const formulaire1 = {
  titre: "Démarrons votre site web",
  intro: "Environ 2 minutes. Les champs marqués d'un astérisque sont obligatoires.",

  q1: { libelle: "Nom de votre entreprise" },
  q2: {
    libelle: "Votre nom, votre courriel et votre téléphone",
    nom: "Votre nom",
    courriel: "Courriel",
    telephone: "Téléphone",
  },
  q3: {
    libelle: "Que fait votre entreprise ?",
    aide: "En une ligne, par exemple « Salon de coiffure à Laval ».",
  },
  q4: { libelle: "Site web actuel (seulement si vous en avez un)" },
  q5: { libelle: "Liens vers vos réseaux sociaux", ajouter: "+ Ajouter un lien", maximum: 5 },
  q6: {
    libelle: "Logo (si vous en avez un)",
    aide: "Image ou PDF, 10 Mo au maximum.",
    tailleMax: 10 * 1024 * 1024,
  },
  q7: {
    libelle: "Couleurs de votre marque",
    ajouter: "+ Ajouter une couleur",
    maximum: 4,
    utiliserExistantes: "Utiliser les couleurs de mon logo / mes réseaux sociaux",
  },
  q8: {
    libelle: "Le style que vous préférez",
    options: [
      { valeur: "Moderne et épuré", libelle: "Moderne et épuré" },
      { valeur: "Audacieux et coloré", libelle: "Audacieux et coloré" },
      { valeur: "Élégant et haut de gamme", libelle: "Élégant et haut de gamme" },
      { valeur: "Chaleureux et convivial", libelle: "Chaleureux et convivial" },
      { valeur: "Je vous laisse choisir", libelle: "Je vous laisse choisir" },
    ] satisfies Option[],
  },
  q9: {
    libelle: "Objectif principal du site web",
    options: [
      { valeur: "Recevoir des appels", libelle: "Recevoir des appels" },
      { valeur: "Recevoir des réservations", libelle: "Recevoir des réservations" },
      { valeur: "Recevoir des demandes de soumission", libelle: "Recevoir des demandes de soumission" },
      { valeur: "Présenter mes réalisations", libelle: "Présenter mes réalisations" },
    ] satisfies Option[],
  },
  q10: {
    libelle: "Langue du site web",
    options: [
      { valeur: "Français", libelle: "Français" },
      { valeur: "Anglais", libelle: "Anglais" },
      { valeur: "Les deux", libelle: "Les deux" },
    ] satisfies Option[],
  },
  q11: {
    libelle:
      "Souhaitez-vous un appel gratuit de 15 minutes où nous vous présentons un premier modèle de votre site web et discutons d'une collaboration ?",
    options: [
      { valeur: "yes", libelle: "Oui, j'accepte un appel" },
      { valeur: "no", libelle: "Non, pas pour l'instant" },
    ] satisfies Option[],
  },
  q12: {
    libelle: "Si oui : quand êtes-vous disponible cette semaine ou la semaine prochaine ?",
    options: [
      { valeur: "Cette semaine, en matinée", libelle: "Cette semaine, en matinée" },
      { valeur: "Cette semaine, en après-midi", libelle: "Cette semaine, en après-midi" },
      { valeur: "Cette semaine, en soirée", libelle: "Cette semaine, en soirée" },
      { valeur: "La semaine prochaine, en matinée", libelle: "La semaine prochaine, en matinée" },
      { valeur: "La semaine prochaine, en après-midi", libelle: "La semaine prochaine, en après-midi" },
      { valeur: "La semaine prochaine, en soirée", libelle: "La semaine prochaine, en soirée" },
    ] satisfies Option[],
    preferences: "Jours ou heures de préférence",
  },
  q13: {
    libelle: "J'accepte qu'Alpha Marketing Studio me contacte au sujet de mon projet.",
    politique: "Politique de confidentialité",
  },

  envoyer: "Envoyer ma demande",
  envoiEnCours: "Envoi en cours…",
  succes: "Merci ! Vous recevrez un courriel d'ici quelques minutes avec la prochaine étape.",
  /** Erreur, ou webhook pas encore configuré : jamais de faux « merci ». */
  echec: `Votre demande n'a pas pu être envoyée. Écrivez-nous à ${site.email} ou appelez-nous au ${site.phone} : nous vous répondrons rapidement.`,
} as const;

export const siteWeb = {
  chemin: "/demarrer-mon-site",
  bouton: `Choisir l'offre à ${site.pricing.website.label}`,

  metaTitle: "Démarrer votre site web à 500 $ — Alpha Marketing Studio",
  metaDescription:
    "Un formulaire de 2 minutes pour démarrer votre site web à 500 $ : votre entreprise, votre style, votre objectif. La suite arrive par courriel.",
  etiquette: `Site web à ${site.pricing.website.label}`,
  h1: "Démarrons votre site web",
  lead: "Deux minutes de questions sur votre entreprise. La suite arrive par courriel, et vous voyez une première version de votre site avant de payer quoi que ce soit.",

  etapesTitre: "Comment ça se passe",
  etapes: [
    {
      titre: "Le formulaire rapide",
      texte: "Environ 2 minutes : votre entreprise, votre style et l'objectif de votre site.",
    },
    {
      titre: "Le formulaire détaillé",
      texte:
        "Vous recevez par courriel un lien vers un formulaire d'environ 10 minutes, surtout des choix en un clic. Vous préférez parler ? On le remplit ensemble pendant un appel de 15 minutes.",
    },
    {
      titre: "Votre première version",
      texte: `Une fois vos réponses reçues, votre site est prêt en ${site.pricing.websiteDeliveryDays} jours ouvrables. Vous le voyez avant de payer quoi que ce soit.`,
    },
    {
      titre: "Retouches et mise en ligne",
      texte: `Vous nous dites ce qui doit changer, vous réglez les ${site.pricing.website.label}, et le site est mis en ligne.`,
    },
  ],
} as const;
