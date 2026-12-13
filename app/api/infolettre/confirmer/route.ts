import { confirmer, infolettreConfiguree } from "@/lib/infolettre";
import { clientIp, hit } from "@/lib/ratelimit";

export const runtime = "nodejs";

/** Après l'action, on renvoie vers la page, qui affiche le résultat. */
const retour = (etat: string) =>
  new Response(null, { status: 303, headers: { Location: `/infolettre/confirmer?etat=${etat}` } });

/**
 * Confirmation d'inscription. Uniquement en POST, depuis le bouton de la
 * page : un simple GET sur le lien du courriel ne confirme rien, parce
 * que les filtres de sécurité des messageries ouvrent ces liens tout seuls.
 */
export async function POST(request: Request) {
  if (!hit(`infolettre-confirmer:${clientIp(request)}`, 20, 10 * 60 * 1000).allowed) {
    return retour("erreur");
  }
  if (!infolettreConfiguree()) {
    console.warn("[infolettre] confirmation reçue, mais l'infolettre n'est pas configurée");
    return retour("erreur");
  }

  const form = await request.formData().catch(() => null);
  const jeton = String(form?.get("jeton") ?? "");

  try {
    return retour(await confirmer(jeton));
  } catch (error) {
    console.error("[infolettre] échec de la confirmation", error);
    return retour("erreur");
  }
}
