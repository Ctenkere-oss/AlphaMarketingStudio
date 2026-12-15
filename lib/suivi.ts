/**
 * Événements du Pixel Meta.
 *
 * Le pixel n'est chargé qu'après un consentement explicite
 * (<Analytics />) : sans accord, `window.fbq` n'existe pas et ces
 * fonctions ne font rien. Aucune donnée personnelle n'est envoyée,
 * seulement le nom de l'événement et, au besoin, une étiquette.
 */

type Fbq = (commande: string, evenement: string, donnees?: Record<string, string>) => void;

export type EvenementMeta = "Lead" | "Contact" | "Schedule" | "PageView";

export function suivre(evenement: EvenementMeta, etiquette?: string) {
  if (typeof window === "undefined") return;
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (typeof fbq !== "function") return;
  try {
    if (etiquette) fbq("track", evenement, { content_name: etiquette });
    else fbq("track", evenement);
  } catch {
    // Un bloqueur de publicité peut remplacer fbq : on ignore l'erreur.
  }
}
