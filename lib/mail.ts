import { site } from "@/content/site";
import { lireSujet, sujets } from "@/content/sujets";
import { isGraphConfigured, sendGraphMail } from "./microsoft-graph";
import type { ContactInput, JessInput } from "./validation";
import { nomsForfaits, questionsPour } from "@/content/jess-demarrage";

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

/** Réponses au questionnaire de démarrage de JESS, envoyées à la boîte du studio. */
export async function sendJessEmail(input: JessInput): Promise<boolean> {
  if (!isGraphConfigured()) {
    console.warn("[jess] identifiants Microsoft 365 absents — questionnaire reçu mais non expédié :", {
      nom: input.nom,
      forfait: input.forfait,
    });
    return false;
  }

  const forfait = nomsForfaits[input.forfait].nom;
  const ligne = (cle: string, valeur: string) =>
    `<tr>
       <td style="padding:6px 12px 6px 0;color:#666;vertical-align:top;width:42%">${escapeHtml(cle)}</td>
       <td style="padding:6px 0;white-space:pre-wrap"><strong>${escapeHtml(valeur)}</strong></td>
     </tr>`;

  const sections = questionsPour(input.forfait)
    .map((s) => {
      const lignes = s.questions
        .map((q) => {
          const v = input.reponses[q.id];
          const texte = Array.isArray(v) ? v.join(", ") : (v ?? "");
          return ligne(q.libelle, texte.trim() || "—");
        })
        .join("");
      return `<h3 style="margin:22px 0 6px;font-size:15px">${escapeHtml(s.titre)}</h3>
        <table style="border-collapse:collapse;width:100%;max-width:640px">${lignes}</table>`;
    })
    .join("");

  const html = `
    <div style="font-family:ui-sans-serif,system-ui,sans-serif;font-size:15px;line-height:1.6;color:#1a1a1a">
      <h2 style="margin:0 0 16px;font-size:18px">Questionnaire JESS — ${escapeHtml(forfait)}</h2>
      <table style="border-collapse:collapse;width:100%;max-width:640px">
        ${ligne("Forfait", forfait)}
        ${ligne("Nom", input.nom)}
        ${ligne("Courriel", input.courriel)}
        ${ligne("Téléphone", input.telephone)}
      </table>
      <p style="margin:14px 0 0">
        <a href="mailto:${escapeHtml(input.courriel)}" style="color:#4f46e5">Répondre par courriel</a>
        &nbsp;·&nbsp;
        <a href="tel:${escapeHtml(telLink(input.telephone))}" style="color:#4f46e5">Appeler</a>
      </p>
      ${sections}
    </div>`;

  return sendGraphMail({
    to: [process.env.CONTACT_TO_EMAIL || site.email],
    replyTo: input.courriel,
    subject: `JESS — ${input.nom} — ${forfait}`,
    html,
  });
}
