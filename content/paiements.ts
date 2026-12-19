/**
 * Paiement par carte avec Stripe (liens de paiement).
 *
 * Chaque offre payable en ligne a son lien Stripe (https://buy.stripe.com/…).
 * Ce sont des adresses publiques : aucune clé secrète ici, ni ailleurs dans
 * le dépôt. Un lien vide = le bouton « Payer par carte » n'apparaît pas, et
 * l'offre garde son parcours habituel (formulaire, rendez-vous, contact).
 *
 * Dans Stripe, chaque lien redirige après paiement vers sa page de
 * confirmation : /paiement-confirme/site-web ou /paiement-confirme/alfa,
 * sur le domaine en ligne (à mettre à jour le jour du lancement).
 */
export type OffrePayable = "site-web" | "site-web-google" | "alfa-essentiel" | "alfa-croissance";

// Liens du compte Stripe RÉEL (https://buy.stripe.com/…), à coller ici après
// l'activation du compte. Jamais de lien de test (buy.stripe.com/test_…) en production.
export const liensPaiement: Record<OffrePayable, string> = {
  "site-web": "",
  "site-web-google": "",
  "alfa-essentiel": "",
  "alfa-croissance": "",
};

export const lienRemboursement = "/conditions-utilisation#remboursement-et-annulation";

export const paiement = {
  fr: {
    bouton: "Payer par carte",
    securite: "Paiement sécurisé par Stripe : Visa, Mastercard, American Express, Apple Pay et Google Pay.",
    siteWebApres: "Livré en 5 jours ouvrables après vos réponses. Vous préférez voir une première version avant de payer ? C'est possible aussi.",
    alfaApres: "Abonnement mensuel, engagement minimal de 3 mois. Vous préférez en parler d'abord ?",
    alfaAutre: "Réserver un appel",
    remboursement: "Politique de remboursement",
  },
  en: {
    bouton: "Pay by card",
    securite: "Secure payment by Stripe: Visa, Mastercard, American Express, Apple Pay and Google Pay.",
    siteWebApres: "Delivered within 5 business days of your answers. Prefer to see a first version before paying? You can do that too.",
    alfaApres: "Monthly subscription, 3-month minimum. Prefer to talk first?",
    alfaAutre: "Book a call",
    remboursement: "Refund policy (FR)",
  },
} as const;
