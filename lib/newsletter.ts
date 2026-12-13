/**
 * Couche d'abstraction de l'infolettre.
 *
 * Tout le site appelle `subscribe(email, source)` et rien d'autre.
 * Pour changer d'outil, il suffit d'écrire un nouvel objet
 * `NewsletterProvider` et de le brancher dans `provider` en bas de ce
 * fichier. Aucun composant, aucune route à toucher.
 */

import { infolettreConfiguree, inscrire } from "./infolettre";

export type SubscribeResult =
  | { status: "ok"; message: string }
  | { status: "deja-inscrit"; message: string }
  | { status: "erreur"; message: string };

export interface NewsletterProvider {
  readonly name: string;
  /** `true` quand les variables d'environnement nécessaires sont présentes. */
  isConfigured(): boolean;
  subscribe(email: string, source: string): Promise<SubscribeResult>;
}

const CONFIRMATION =
  "Presque terminé. Ouvrez le courriel de confirmation que nous venons de vous envoyer — le guide part dès que vous aurez cliqué.";

const DEJA_INSCRIT =
  "Vous êtes déjà sur la liste. Le guide vous a été envoyé lors de votre inscription ; écrivez-nous si vous ne le trouvez plus.";

/**
 * Microsoft 365 — voir infolettre.ts. Double opt-in : le contact reste
 * « en attente » tant que la personne n'a pas confirmé, ce qui constitue
 * aussi la preuve de consentement exigée par la LCAP.
 */
const microsoft365: NewsletterProvider = {
  name: "microsoft365",

  isConfigured() {
    return infolettreConfiguree();
  },

  async subscribe(email, source) {
    const resultat = await inscrire(email, source);
    return resultat === "deja-inscrit"
      ? { status: "deja-inscrit", message: DEJA_INSCRIT }
      : { status: "ok", message: CONFIRMATION };
  },
};

/** Utilisé en développement quand aucune clé n'est configurée. */
const journal: NewsletterProvider = {
  name: "journal",
  isConfigured() {
    return true;
  },
  async subscribe(email, source) {
    console.info(`[infolettre] (aucun fournisseur configuré) ${email} — source : ${source}`);
    return { status: "ok", message: CONFIRMATION };
  },
};

const provider: NewsletterProvider = microsoft365;

export async function subscribe(email: string, source: string): Promise<SubscribeResult> {
  const active = provider.isConfigured() ? provider : journal;
  try {
    return await active.subscribe(email, source);
  } catch (error) {
    console.error(`[infolettre] échec du fournisseur « ${active.name} »`, error);
    return {
      status: "erreur",
      message:
        "Le service d'infolettre ne répond pas. Réessayez dans quelques minutes, ou écrivez-nous directement.",
    };
  }
}
