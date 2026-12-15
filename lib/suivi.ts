/**
 * Événements de mesure (Pixel Meta et GA4).
 *
 * Les deux scripts ne sont chargés qu'après un consentement explicite
 * (<Analytics />) : sans accord, `window.fbq` et `window.gtag`
 * n'existent pas et ces fonctions ne font rien. Aucune donnée
 * personnelle n'est envoyée, seulement le nom de l'événement et, au
 * besoin, une étiquette (« contact », « site-web », « FLAIR »…).
 */

type Fbq = (commande: string, evenement: string, donnees?: Record<string, string>) => void;
type Gtag = (commande: string, evenement: string, donnees?: Record<string, string>) => void;

export type EvenementMeta = "Lead" | "Contact" | "Schedule" | "PageView";

/* Noms d'événements recommandés par GA4. PageView est déjà compté par
   la mesure améliorée de GA4 (changements d'historique compris). */
const equivalentsGa: Partial<Record<EvenementMeta, string>> = {
  Lead: "generate_lead",
  Contact: "contact",
  Schedule: "schedule",
};

export function suivre(evenement: EvenementMeta, etiquette?: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { fbq?: Fbq; gtag?: Gtag };
  try {
    if (typeof w.fbq === "function") {
      if (etiquette) w.fbq("track", evenement, { content_name: etiquette });
      else w.fbq("track", evenement);
    }
    const ga = equivalentsGa[evenement];
    if (ga && typeof w.gtag === "function") {
      w.gtag("event", ga, etiquette ? { method: etiquette } : undefined);
    }
  } catch {
    // Un bloqueur de publicité peut remplacer fbq ou gtag : on ignore l'erreur.
  }
}
