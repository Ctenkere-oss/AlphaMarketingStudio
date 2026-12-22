import { NextResponse } from "next/server";
import { fieldErrors, jessSchema } from "@/lib/validation";
import { sendJessEmail } from "@/lib/mail";
import { verifyTurnstile } from "@/lib/turnstile";
import { clientIp, hit } from "@/lib/ratelimit";

export const runtime = "nodejs";

/** Questionnaire de démarrage de JESS : validé ici, puis envoyé par courriel au studio. */
export async function POST(request: Request) {
  const ip = clientIp(request);

  const limit = hit(`jess:${ip}`, 3, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Trop d'envois depuis cette connexion. Réessayez dans ${Math.ceil(
          limit.retryAfterSeconds / 60,
        )} minutes, ou écrivez-nous directement.`,
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Requête illisible." }, { status: 400 });
  }

  const parsed = jessSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Quelques réponses demandent une correction.", errors: fieldErrors(parsed.error) },
      { status: 422 },
    );
  }

  const data = parsed.data;

  if (data.site_web_secondaire) {
    // Robot : réponse positive, aucun courriel envoyé.
    return NextResponse.json({ ok: true });
  }

  if (!(await verifyTurnstile(data.turnstileToken, ip))) {
    return NextResponse.json(
      {
        ok: false,
        message: "La vérification anti-robot n'a pas abouti. Rechargez la page et réessayez, ou écrivez-nous directement.",
      },
      { status: 400 },
    );
  }

  if (!(await sendJessEmail(data))) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Le service d'envoi ne répond pas. Écrivez-nous à l'adresse affichée à côté du formulaire : nous répondons sous 48 h ouvrables.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
