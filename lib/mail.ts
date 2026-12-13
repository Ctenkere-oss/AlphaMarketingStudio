import { site } from "@/content/site";
import { lireSujet, sujets } from "@/content/sujets";
import { isGraphConfigured, sendGraphMail } from "./microsoft-graph";
import type { ContactInput } from "./validation";

/**
 * Envoi du formulaire de contact par Microsoft 365 (voir microsoft-graph.ts).
 * Les identifiants ne quittent jamais le serveur : le formulaire passe par
 * un Route Handler, jamais par un appel direct depuis le navigateur.
 *
 * Destinataire : `CONTACT_TO_EMAIL` si elle est définie, sinon l'adresse
 * publique du site. Répondre au courriel reçu écrit directement au prospect.
 */

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** `tel:` n'accepte ni espaces ni ponctuation. */
const telLink = (value: string) => value.replace(/[^\d+]/g, "");

export async function sendContactEmail(input: ContactInput): Promise<boolean> {
  if (!isGraphConfigured()) {
    console.warn(
      "[contact] identifiants Microsoft 365 absents (MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET, MS_SENDER) — message reçu mais non expédié :",
      { nom: input.nom, courriel: input.courriel },
    );
    return false;
  }

  // Seuls les sujets de la liste blanche passent : une valeur trafiquée
  // dans l'adresse de la page n'arrive jamais dans le courriel.
  const cle = lireSujet(input.sujet);
  const sujet = cle ? sujets[cle].libelle : null;

  const rows: [string, string][] = [
    ...(sujet ? ([["Sujet", sujet]] as [string, string][]) : []),
    ["Nom", input.nom],
    ["Courriel", input.courriel],
    ["Téléphone", input.telephone],
    ["Infolettre", input.infolettre ? "Oui, a coché la case" : "Non"],
  ];

  const html = `
    <div style="font-family:ui-sans-serif,system-ui,sans-serif;font-size:15px;line-height:1.6;color:#1a1a1a">
      <h2 style="margin:0 0 16px;font-size:18px">Nouvelle demande depuis ${escapeHtml(site.url)}</h2>
      <table style="border-collapse:collapse;width:100%;max-width:560px">
        ${rows
          .map(
            ([key, value]) =>
              `<tr>
                 <td style="padding:6px 12px 6px 0;color:#666;white-space:nowrap;vertical-align:top">${key}</td>
                 <td style="padding:6px 0"><strong>${escapeHtml(value)}</strong></td>
               </tr>`,
          )
          .join("")}
      </table>
      <p style="margin:18px 0 0">
        <a href="mailto:${escapeHtml(input.courriel)}" style="color:#4f46e5">Répondre par courriel</a>
        &nbsp;·&nbsp;
        <a href="tel:${escapeHtml(telLink(input.telephone))}" style="color:#4f46e5">Appeler</a>
      </p>
      <h3 style="margin:24px 0 8px;font-size:15px">Demande</h3>
      <p style="white-space:pre-wrap;margin:0;padding:14px;background:#f5f5f7;border-radius:8px">${escapeHtml(
        input.message,
      )}</p>
    </div>`;

  return sendGraphMail({
    to: [process.env.CONTACT_TO_EMAIL || site.email],
    // Répondre depuis la boîte de réception écrit directement au prospect.
    replyTo: input.courriel,
    subject: sujet ? `Demande — ${input.nom} — ${sujet}` : `Demande — ${input.nom}`,
    html,
  });
}

/** Demande de site web : le contenu transmis à n8n, et au courriel de secours. */
export type DemandeSiteWeb = {
  type: "site-web-500";
  recuLe: string;
  site: string;
  contact: { nom: string; courriel: string; telephone: string };
  reponses: Record<string, string>;
  questions: { id: string; question: string; reponse: string }[];
};

/**
 * Courriel de secours, quand n8n n'est pas branché ou ne répond pas :
 * la demande arrive quand même dans votre boîte, complète.
 */
export async function sendSiteWebEmail(demande: DemandeSiteWeb): Promise<boolean> {
  if (!isGraphConfigured()) {
    console.warn("[site web] ni n8n ni Microsoft 365 configurés — demande reçue mais non transmise :", {
      nom: demande.contact.nom,
      courriel: demande.contact.courriel,
    });
    return false;
  }

  const ligne = (cle: string, valeur: string) =>
    `<tr>
       <td style="padding:6px 12px 6px 0;color:#666;vertical-align:top;width:40%">${escapeHtml(cle)}</td>
       <td style="padding:6px 0;white-space:pre-wrap"><strong>${escapeHtml(valeur || "—")}</strong></td>
     </tr>`;

  const html = `
    <div style="font-family:ui-sans-serif,system-ui,sans-serif;font-size:15px;line-height:1.6;color:#1a1a1a">
      <h2 style="margin:0 0 6px;font-size:18px">Nouvelle demande de site web à 500 $</h2>
      <p style="margin:0 0 16px;color:#666">Envoyée par courriel parce que le workflow n8n n'a pas pris la demande.</p>
      <table style="border-collapse:collapse;width:100%;max-width:620px">
        ${ligne("Nom", demande.contact.nom)}
        ${ligne("Courriel", demande.contact.courriel)}
        ${ligne("Téléphone", demande.contact.telephone)}
        ${demande.questions.map((q) => ligne(q.question, q.reponse)).join("")}
      </table>
      <p style="margin:18px 0 0">
        <a href="mailto:${escapeHtml(demande.contact.courriel)}" style="color:#4f46e5">Répondre par courriel</a>
        &nbsp;·&nbsp;
        <a href="tel:${escapeHtml(telLink(demande.contact.telephone))}" style="color:#4f46e5">Appeler</a>
      </p>
    </div>`;

  const entreprise = demande.reponses.entreprise || demande.contact.nom;
  return sendGraphMail({
    to: [process.env.CONTACT_TO_EMAIL || site.email],
    replyTo: demande.contact.courriel,
    subject: `Site web à 500 $ — ${entreprise}`,
    html,
  });
}
