/**
 * Paiement par carte avec Stripe (liens de paiement).
 *
 * Chaque offre payable en ligne a son lien Stripe (https://buy.stripe.com/…).
 * Ce sont des adresses publiques : aucune clé secrète ici, ni ailleurs dans
 * le dépôt. Un lien vide = le bouton « Payer par carte » n'apparaît pas, et
 * l'offre garde son parcours habituel (formulaire, rendez-vous, contact).
 *
 * Dans Stripe, chaque lien redirige après paiement vers sa page de
 * confirmation : /paiement-confirme/site-web, /paiement-confirme/alfa ou
 * /paiement-confirme/jess,
 * sur le domaine en ligne (à mettre à jour le jour du lancement).
 */
export type OffrePayable =
  | "site-web"
  | "site-web-google"
  | "alfa-essentiel"
  | "alfa-croissance"
  // ALFA sans engagement : abonnement mensuel + frais d'installation au premier paiement.
  | "alfa-essentiel-sans-engagement"
  | "alfa-croissance-sans-engagement"
  // JESS : Essentiel et Pro seulement. Premium passe par un rendez-vous.
  | "jess-essentiel"
  | "jess-pro"
  | "jess-essentiel-sans-engagement"
  | "jess-pro-sans-engagement";

// Liens du compte Stripe RÉEL (https://buy.stripe.com/…), à coller ici après
// l'activation du compte. Jamais de lien de test (buy.stripe.com/test_…) en production.
export const liensPaiement: Record<OffrePayable, string> = {
  "site-web": "",
  "site-web-google": "",
  "alfa-essentiel": "",
  "alfa-croissance": "",
  "alfa-essentiel-sans-engagement": "",
  "alfa-croissance-sans-engagement": "",
  "jess-essentiel": "",
  "jess-pro": "",
  "jess-essentiel-sans-engagement": "",
  "jess-pro-sans-engagement": "",
};

export const lienRemboursement = "/conditions-utilisation#remboursement-et-annulation";

export const paiement = {
  fr: {
    bouton: "Payer par carte",
    securite: "Paiement sécurisé par Stripe : Visa, Mastercard, American Express, Apple Pay et Google Pay.",
    siteWebApres: "Livré en 5 jours ouvrables après vos réponses. Vous préférez voir une première version avant de payer ? C'est possible aussi.",
    alfaApres: "Engagement de 3 mois, installation offerte. Vous préférez en parler d'abord ?",
    sansEngagement: "Sans engagement",
    alfaAutre: "Réserver un appel",
    remboursement: "Politique de remboursement",
  },
  en: {
    bouton: "Pay by card",
    securite: "Secure payment by Stripe: Visa, Mastercard, American Express, Apple Pay and Google Pay.",
    siteWebApres: "Delivered within 5 business days of your answers. Prefer to see a first version before paying? You can do that too.",
    alfaApres: "3-month commitment, setup included. Prefer to talk first?",
    sansEngagement: "No commitment",
    alfaAutre: "Book a call",
    remboursement: "Refund policy (FR)",
  },
} as const;
