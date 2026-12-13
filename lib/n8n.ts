/**
 * Envoi des demandes de site web au workflow n8n du studio.
 *
 *   N8N_SITE_WEB_WEBHOOK_URL  adresse du nœud « Webhook » du workflow (https)
 *   N8N_WEBHOOK_SECRET        secret partagé, envoyé dans l'en-tête
 *                             `X-AMS-Secret`. Dans n8n, nœud Webhook →
 *                             Authentication : Header Auth, nom
 *                             `X-AMS-Secret`, valeur identique.
 *
 * Renvoie `false` sans lever d'exception si l'adresse manque ou si n8n
 * ne répond pas : l'appelant passe alors au courriel de secours.
 */
export async function envoyerAN8n(evenement: unknown): Promise<boolean> {
  const url = process.env.N8N_SITE_WEB_WEBHOOK_URL;
  if (!url) return false;

  const secret = process.env.N8N_WEBHOOK_SECRET;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(secret ? { "X-AMS-Secret": secret } : {}),
      },
      body: JSON.stringify(evenement),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return true;
    console.error("[n8n] le workflow a refusé la demande", response.status);
    return false;
  } catch (error) {
    console.error("[n8n] workflow injoignable", error);
    return false;
  }
}
