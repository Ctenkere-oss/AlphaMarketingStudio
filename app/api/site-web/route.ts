import { NextResponse } from "next/server";
import { fieldErrors, siteWebSchema } from "@/lib/validation";
import { envoyerAN8n } from "@/lib/n8n";
import { sendSiteWebEmail, type DemandeSiteWeb } from "@/lib/mail";
import { verifyTurnstile } from "@/lib/turnstile";
import { clientIp, hit } from "@/lib/ratelimit";
import { questionsSiteWeb } from "@/content/site-web";
import { site } from "@/content/site";

export const runtime = "nodejs";

/**
 * Formulaire de l'offre de site web. La demande part au workflow n8n
 * (alerte et premier aperçu) ; si n8n n'est pas branché ou ne répond pas,
 * elle arrive par courriel. Elle n'est jamais perdue en silence.
 */
export async function POST(request: Request) {
  const ip = clientIp(request);

  const limite = hit(`site-web:${ip}`, 3, 15 * 60 * 1000);
  if (!limite.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Trop d'envois depuis cette connexion. Réessayez dans ${Math.ceil(
          limite.retryAfterSeconds / 60,
        )} minutes, ou écrivez-moi directement.`,
      },
      { status: 429, headers: { "Retry-After": String(limite.retryAfterSeconds) } },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Requête illisible." }, { status: 400 });
  }

  const parsed = siteWebSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Quelques réponses demandent une correction.", errors: fieldErrors(parsed.error) },
      { status: 422 },
    );
  }
  const data = parsed.data as Record<string, string>;

  if (data.site_web_secondaire) {
    // Robot : réponse positive, rien n'est transmis.
    return NextResponse.json({ ok: true, message: "Merci, c'est bien reçu." });
  }

  if (!(await verifyTurnstile(data.turnstileToken, ip))) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "La vérification anti-robot n'a pas abouti. Rechargez la page et réessayez — ou écrivez-moi directement.",
      },
      { status: 400 },
    );
  }

  const questions = questionsSiteWeb.map((q) => ({ id: q.id, question: q.libelle, reponse: data[q.id] ?? "" }));
  const demande: DemandeSiteWeb = {
    type: "site-web-500",
    recuLe: new Date().toISOString(),
    site: site.url,
    contact: { nom: data.nom, courriel: data.courriel, telephone: data.telephone },
    reponses: Object.fromEntries(questions.map((q) => [q.id, q.reponse])),
    questions,
  };

  const transmise = (await envoyerAN8n(demande)) || (await sendSiteWebEmail(demande));
  if (!transmise) {
    return NextResponse.json(
      {
        ok: false,
        message: `Le service d'envoi ne répond pas. Écrivez-moi directement à ${site.email} ou appelez au ${site.phone} — je réponds sous 48 h ouvrables.`,
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, message: "Merci, c'est bien reçu." });
}
