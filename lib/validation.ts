import { z } from "zod";
import { formulaire1 } from "@/content/site-web";
import { FORFAITS_JESS, questionsPour } from "@/content/jess-demarrage";

/**
 * Schémas partagés par le navigateur et le serveur.
 * Le client valide pour éviter un aller-retour inutile ; le serveur
 * valide parce que c'est le seul endroit où la validation compte.
 */

/**
 * Messages par défaut en français : sans ça, une règle sans message
 * personnalisé renverrait l'anglais de zod (« Invalid input… »), et la
 * route d'infolettre affiche ce message tel quel. Les messages écrits à
 * la main dans les schémas restent prioritaires.
 */
z.config(z.locales.frCA());
z.config({
  customError: (issue) => {
    if (issue.code === "invalid_type" && issue.input === undefined) return "Ce champ est obligatoire.";
    if (issue.code === "invalid_type") return "Cette valeur est illisible.";
    if (issue.code === "too_big" && issue.origin === "string") {
      return `Ce texte dépasse ${String(issue.maximum)} caractères.`;
    }
    return undefined;
  },
});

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
    .min(1, "Nous avons besoin d'une adresse courriel pour vous répondre.")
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
    .min(1, "Dites-nous en quelques mots ce que vous cherchez.")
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

/** Ajoute https:// quand il manque, puis vérifie que c'est une vraie adresse web. */
export const normaliserUrl = (valeur: string) => {
  const v = valeur.trim();
  if (!v) return "";
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
};

const urlValide = (v: string) => {
  if (!v) return true;
  try {
    const u = new URL(v);
    return /^https?:$/.test(u.protocol) && u.hostname.includes(".");
  } catch {
    return false;
  }
};

const url = z
  .string()
  .trim()
  .max(300, "Cette adresse dépasse 300 caractères.")
  .transform(normaliserUrl)
  .refine(urlValide, "Cette adresse ne semble pas valide, par exemple https://monentreprise.ca");

const dans = (options: readonly { valeur: string }[], message: string) =>
  z.string().refine((v) => v === "" || options.some((o) => o.valeur === v), message);

/**
 * Formulaire 1 de l'offre de site web (fenêtre surgissante).
 * Validé dans le navigateur : l'envoi part directement au webhook n8n.
 * Le logo (fichier) est vérifié à part, dans le composant.
 */
export const formulaire1Schema = z
  .object({
    business_name: z
      .string()
      .trim()
      .min(1, "Indiquez le nom de votre entreprise.")
      .max(120, "Ce nom dépasse 120 caractères."),
    contact_name: contactSchema.shape.nom,
    email: contactSchema.shape.courriel,
    phone: contactSchema.shape.telephone,
    business_type: z
      .string()
      .trim()
      .min(1, "Décrivez votre entreprise en une ligne.")
      .max(200, "Cette description dépasse 200 caractères."),
    website_url: url,
    social_links: z.array(url).max(formulaire1.q5.maximum),
    brand_colors: z
      .array(z.string().regex(/^#[0-9a-f]{6}$/i, "Couleur illisible."))
      .max(formulaire1.q7.maximum),
    use_existing_colors: z.boolean(),
    style: dans(formulaire1.q8.options, "Choisissez un des styles proposés."),
    goal: z
      .string()
      .min(1, "Choisissez l'objectif principal de votre site.")
      .pipe(dans(formulaire1.q9.options, "Choisissez un des objectifs proposés.")),
    language: dans(formulaire1.q10.options, "Choisissez une des langues proposées."),
    call_requested: z.enum(["", "yes", "no"], { error: "Choisissez une des réponses proposées." }),
    call_availability: z.array(dans(formulaire1.q12.options, "Disponibilité illisible.")),
    call_preferred_times: z.string().trim().max(200, "Cette précision dépasse 200 caractères."),
    consent: z.literal(true, { error: "Cochez cette case pour que nous puissions vous contacter." }),
  })
  // Les disponibilités ne comptent que si un appel est demandé.
  .transform((d) =>
    d.call_requested === "yes" ? d : { ...d, call_availability: [], call_preferred_times: "" },
  );

export type Formulaire1 = z.input<typeof formulaire1Schema>;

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

/** Réponses du questionnaire JESS à corriger, par question (navigateur et serveur). */
export function erreursReponses(
  forfait: (typeof FORFAITS_JESS)[number],
  reponses: Record<string, string | string[] | undefined>,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const section of questionsPour(forfait)) {
    for (const q of section.questions) {
      const v = reponses[q.id];
      const vide = v === undefined || (Array.isArray(v) ? v.length === 0 : v.trim() === "");
      if (vide) {
        if (q.requisPour?.includes(forfait)) out[q.id] = "Cette réponse nous aide à préparer JESS.";
        continue;
      }
      const max = q.type === "long" ? 2000 : 200;
      if (typeof v === "string" && v.length > max) out[q.id] = `Ce texte dépasse ${max} caractères.`;
      else if (q.options && !(Array.isArray(v) ? v : [v]).every((x) => q.options?.includes(x))) {
        out[q.id] = "Choisissez une des réponses proposées.";
      }
    }
  }
  return out;
}

/**
 * Questionnaire de démarrage de JESS (/demarrer-jess). Les questions
 * viennent de content/jess-demarrage.ts : seules celles du forfait choisi
 * sont gardées, et les obligatoires sont vérifiées ici, côté serveur aussi.
 */
export const jessSchema = z
  .object({
    forfait: z.enum(FORFAITS_JESS, { error: "Choisissez un forfait." }),
    nom: contactSchema.shape.nom,
    courriel: contactSchema.shape.courriel,
    telephone: contactSchema.shape.telephone,
    reponses: z.record(z.string().max(40), z.union([z.string().trim().max(2000), z.array(z.string().max(120)).max(10)])),
    consentement: z.literal(true, { error: "Cochez cette case pour que nous puissions utiliser vos réponses." }),
    site_web_secondaire: z.string().max(500).optional().default(""),
    turnstileToken: z.string().optional(),
  })
  .superRefine((d, ctx) => {
    for (const [champ, message] of Object.entries(erreursReponses(d.forfait, d.reponses))) {
      ctx.addIssue({ code: "custom", path: [champ], message });
    }
  })
  // Ne garde que les réponses aux questions du forfait choisi.
  .transform((d) => {
    const ids = new Set(questionsPour(d.forfait).flatMap((s) => s.questions.map((q) => q.id)));
    return { ...d, reponses: Object.fromEntries(Object.entries(d.reponses).filter(([k]) => ids.has(k))) };
  });

export type JessInput = z.infer<typeof jessSchema>;
