/**
 * Envoi de courriels par Microsoft 365, via Microsoft Graph.
 *
 * Le site s'authentifie comme une application inscrite dans le locataire
 * Microsoft 365 du studio (flux « client credentials ») : aucun mot de
 * passe de boîte aux lettres n'est stocké, et l'envoi passe par l'API
 * officielle plutôt que par SMTP, dont Microsoft retire l'authentification
 * simple dans Exchange Online.
 *
 * Mise en place côté Microsoft : voir README.md § Courriels — Microsoft 365.
 * Point de sécurité essentiel : la permission `Mail.Send` d'une application
 * permet par défaut d'écrire au nom de N'IMPORTE QUELLE boîte du locataire.
 * Elle doit être restreinte à la seule boîte d'envoi du site.
 *
 * Variables d'environnement, toutes côté serveur :
 *   MS_TENANT_ID      identifiant du locataire (Directory / tenant ID)
 *   MS_CLIENT_ID      identifiant de l'application (Application / client ID)
 *   MS_CLIENT_SECRET  secret client de l'application
 *   MS_SENDER         adresse de la boîte qui expédie, dans le locataire
 */

const LOGIN = "https://login.microsoftonline.com";
const GRAPH = "https://graph.microsoft.com/v1.0";

type Config = { tenant: string; clientId: string; secret: string; sender: string };

function config(): Config | null {
  const tenant = process.env.MS_TENANT_ID;
  const clientId = process.env.MS_CLIENT_ID;
  const secret = process.env.MS_CLIENT_SECRET;
  const sender = process.env.MS_SENDER;
  if (!tenant || !clientId || !secret || !sender) return null;
  return { tenant, clientId, secret, sender };
}

/** `true` quand les quatre variables sont présentes. */
export const isGraphConfigured = () => config() !== null;

// Un jeton vaut environ une heure. On le garde en mémoire pour ne pas
// en redemander un à chaque message, en le renouvelant une minute avant
// son expiration.
let cache: { token: string; expiresAt: number } | null = null;

async function accessToken(c: Config): Promise<string> {
  if (cache && cache.expiresAt > Date.now()) return cache.token;

  const response = await fetch(`${LOGIN}/${encodeURIComponent(c.tenant)}/oauth2/v2.0/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: c.clientId,
      client_secret: c.secret,
      scope: "https://graph.microsoft.com/.default",
    }),
    signal: AbortSignal.timeout(10_000),
  });

  const body = (await response.json().catch(() => ({}))) as {
    access_token?: string;
    expires_in?: number;
    error?: string;
    error_description?: string;
  };

  if (!response.ok || !body.access_token) {
    // La description d'erreur de Microsoft ne contient jamais le secret,
    // et c'est elle qui dit quoi corriger (secret expiré, mauvais locataire).
    throw new Error(
      `jeton refusé (${response.status}) ${body.error ?? ""} ${body.error_description ?? ""}`.trim(),
    );
  }

  cache = {
    token: body.access_token,
    expiresAt: Date.now() + Math.max(0, (body.expires_in ?? 3600) - 60) * 1000,
  };
  return cache.token;
}

export type GraphMail = {
  to: string[];
  subject: string;
  html: string;
  replyTo?: string;
};

/**
 * Envoie un courriel depuis la boîte `MS_SENDER`.
 * Renvoie `false` sans lever d'exception : l'appelant décide quoi dire
 * à la personne en face.
 */
export async function sendGraphMail(mail: GraphMail): Promise<boolean> {
  const c = config();
  if (!c) return false;

  const address = (a: string) => ({ emailAddress: { address: a } });

  const send = async (token: string) =>
    fetch(`${GRAPH}/users/${encodeURIComponent(c.sender)}/sendMail`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        message: {
          subject: mail.subject,
          body: { contentType: "HTML", content: mail.html },
          toRecipients: mail.to.map(address),
          ...(mail.replyTo ? { replyTo: [address(mail.replyTo)] } : {}),
        },
        // Les avis du site n'ont rien à faire dans les éléments envoyés de
        // la boîte d'expédition : la copie utile arrive chez le destinataire.
        saveToSentItems: false,
      }),
      signal: AbortSignal.timeout(10_000),
    });

  try {
    let response = await send(await accessToken(c));

    // Jeton révoqué avant son expiration (secret changé, consentement
    // retiré) : on en redemande un, une seule fois.
    if (response.status === 401) {
      cache = null;
      response = await send(await accessToken(c));
    }

    // Graph répond 202 Accepted, sans corps, quand le message est pris en charge.
    if (response.status === 202) return true;

    const body = await response.text().catch(() => "");
    console.error("[courriel] Microsoft Graph a refusé l'envoi", response.status, body.slice(0, 500));
    return false;
  } catch (error) {
    console.error("[courriel] échec de l'envoi par Microsoft Graph", error);
    return false;
  }
}
