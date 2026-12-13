import { z } from "zod";
import { questionsSiteWeb, type QuestionSiteWeb } from "@/content/site-web";

/**
 * Schémas partagés par le navigateur et le serveur.
 * Le client valide pour éviter un aller-retour inutile ; le serveur
 * valide parce que c'est le seul endroit où la validation compte.
 */

/** 10 à 15 chiffres, quel que soit le formatage saisi. */
const chiffres = (valeur: string) => valeur.replace(/\D/g, "");

export const contactSchema = z.object({
  nom: z
    .string()
    .trim()
    .min(2, "Indiquez votre nom complet.")
    .max(80, "Ce nom dépasse 80 caractères."),
  courriel: z
    .string()
    .trim()
    .min(1, "J'ai besoin d'une adresse courriel pour vous répondre.")
    .email("Cette adresse ne semble pas valide. Vérifiez le @ et le point.")
    .max(160)
    .transform((valeur) => valeur.toLowerCase()),
  telephone: z
    .string()
    .trim()
    .min(1, "Indiquez un numéro où vous rejoindre.")
    .max(30)
    .refine(
      (valeur) => chiffres(valeur).length >= 10 && chiffres(valeur).length <= 15,
      "Ce numéro semble incomplet. Dix chiffres, par exemple 514 555 0199.",
    ),
  message: z
    .string()
    .trim()
    .min(10, "Quelques mots de plus m'aideraient à préparer ma réponse.")
    .max(4000, "Ce message dépasse 4 000 caractères."),
  infolettre: z.boolean().default(false),
  /** Forfait ou service pré-rempli par un lien (content/sujets.ts). Filtré par liste blanche. */
  sujet: z.string().max(40).optional(),
  /**
   * Pot-de-miel : rempli seulement par un robot.
   *
   * Le champ est accepté par le schéma, volontairement. S'il était
   * rejeté ici, le robot recevrait une erreur de validation nommant le
   * champ à laisser vide — c'est-à-dire le mode d'emploi du piège. La
   * route vérifie sa valeur après coup et répond « merci » sans rien
   * envoyer.
   */
  site_web_secondaire: z.string().max(500).optional().default(""),
  turnstileToken: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

/**
 * Formulaire de l'offre de site web (/demarrer-mon-site).
 * Construit à partir de la liste de questions : remplacer les questions
 * dans content/site-web.ts suffit, la validation suit.
 */
const reponse = (q: QuestionSiteWeb) => {
  const max = q.max ?? 500;
  const texte = z
    .string({ error: "Réponse illisible." })
    .trim()
    .max(max, `Cette réponse dépasse ${max.toLocaleString("fr-CA")} caractères.`);

  if (q.type === "choix") {
    const choix = q.choix ?? [];
    const valide = texte.refine(
      (v) => v === "" || choix.includes(v),
      "Choisissez une des options proposées.",
    );
    return q.requis ? valide.refine((v) => v !== "", "Choisissez une option.") : valide;
  }
  return q.requis
    ? texte.min(1, "J'ai besoin de cette information pour préparer l'aperçu.")
    : texte;
};

export const siteWebSchema = z.object({
  ...Object.fromEntries(questionsSiteWeb.map((q) => [q.id, reponse(q)])),
  nom: contactSchema.shape.nom,
  courriel: contactSchema.shape.courriel,
  telephone: contactSchema.shape.telephone,
  site_web_secondaire: contactSchema.shape.site_web_secondaire,
  turnstileToken: contactSchema.shape.turnstileToken,
});

export type SiteWebInput = Record<string, string> & {
  nom: string;
  courriel: string;
  telephone: string;
  site_web_secondaire: string;
};

export const subscribeSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Entrez votre adresse courriel.")
    .email("Cette adresse ne semble pas valide.")
    .max(160)
    .transform((valeur) => valeur.toLowerCase()),
  source: z.string().trim().max(60).default("inconnu"),
  /** Pot-de-miel — accepté par le schéma, vérifié par la route. */
  site_web_secondaire: z.string().max(500).optional().default(""),
});

export type SubscribeInput = z.infer<typeof subscribeSchema>;

/** Messages d'erreur par champ, prêts à passer aux composants de formulaire. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "");
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
