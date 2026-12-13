import { z } from "zod";
import { desabonner, infolettreConfiguree, lireJeton } from "@/lib/infolettre";
import { clientIp, hit } from "@/lib/ratelimit";

export const runtime = "nodejs";

const retour = (etat: string) =>
  new Response(null, {
    status: 303,
    headers: { Location: `/infolettre/desabonnement?etat=${etat}` },
  });

const adresse = z.string().trim().email().max(160).transform((v) => v.toLowerCase());

/**
 * Désabonnement, en POST depuis le bouton de la page. Deux entrées :
 * le jeton d'un lien de courriel automatique, ou une adresse saisie à la
 * main (l'infolettre envoyée depuis Outlook n'a pas de lien personnel).
 * La réponse est la même que l'adresse figure ou non sur la liste.
 */
export async function POST(request: Request) {
  if (!hit(`infolettre-desabonnement:${clientIp(request)}`, 10, 10 * 60 * 1000).allowed) {
    return retour("erreur");
  }

  const form = await request.formData().catch(() => null);
  const jeton = String(form?.get("jeton") ?? "");
  const email = jeton
    ? lireJeton(jeton, "desabonner")
    : (adresse.safeParse(String(form?.get("courriel") ?? "")).data ?? null);

  if (!email) return retour(jeton ? "lien-invalide" : "adresse-invalide");

  if (!infolettreConfiguree()) {
    console.warn("[infolettre] désabonnement reçu, mais l'infolettre n'est pas configurée", email);
    return retour("erreur");
  }

  try {
    await desabonner(email);
    return retour("fait");
  } catch (error) {
    console.error("[infolettre] échec du désabonnement", error);
    return retour("erreur");
  }
}
