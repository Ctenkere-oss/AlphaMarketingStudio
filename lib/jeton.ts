import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Jetons signés pour les liens des courriels de l'infolettre.
 *
 * Un jeton dit « cette adresse, pour cette action, jusqu'à cette date »,
 * et la signature HMAC prouve que c'est le site qui l'a émis. Pas de base
 * de données : la clé `NEWSLETTER_SECRET` suffit à vérifier.
 *
 * Changer la clé invalide tous les liens déjà envoyés. C'est le moyen de
 * couper court si elle fuit.
 */

export type Action = "confirmer" | "desabonner";

type Contenu = { e: string; a: Action; x: number };

const cle = () => process.env.NEWSLETTER_SECRET ?? "";

/** `true` quand une clé assez longue est définie. */
export const jetonsConfigures = () => cle().length >= 32;

const b64 = (data: Buffer | string) => Buffer.from(data).toString("base64url");

const signer = (charge: string) => createHmac("sha256", cle()).update(charge).digest();

/** Émet un jeton valable `dureeJours` jours. */
export function emettreJeton(email: string, action: Action, dureeJours: number): string {
  const contenu: Contenu = {
    e: email,
    a: action,
    x: Date.now() + dureeJours * 24 * 60 * 60 * 1000,
  };
  const charge = b64(JSON.stringify(contenu));
  return `${charge}.${b64(signer(charge))}`;
}

/**
 * Renvoie l'adresse du jeton s'il est intact, non expiré et émis pour
 * `action`. Sinon `null`, sans dire pourquoi : un jeton refusé ne doit
 * rien apprendre à qui l'a fabriqué.
 */
export function lireJeton(jeton: string, action: Action): string | null {
  if (!jetonsConfigures() || typeof jeton !== "string") return null;

  const [charge, signature, ...reste] = jeton.split(".");
  if (!charge || !signature || reste.length) return null;

  const attendue = signer(charge);
  const recue = Buffer.from(signature, "base64url");
  // Comparaison à temps constant : la durée de la vérification ne doit
  // pas révéler combien d'octets de la signature étaient justes.
  if (recue.length !== attendue.length || !timingSafeEqual(recue, attendue)) return null;

  try {
    const contenu = JSON.parse(Buffer.from(charge, "base64url").toString("utf8")) as Contenu;
    if (contenu.a !== action || typeof contenu.e !== "string") return null;
    if (typeof contenu.x !== "number" || contenu.x < Date.now()) return null;
    return contenu.e;
  } catch {
    return null;
  }
}
