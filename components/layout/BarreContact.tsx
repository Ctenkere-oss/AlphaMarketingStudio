"use client";

import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { estAnglais } from "@/lib/langue";

/**
 * Barre « Appeler / Texter » fixée en bas de l'écran, sur mobile seulement.
 * Utilise la ligne d'affaires du studio (site.phoneTel). Masquée si aucun
 * téléphone n'est configuré. Le bandeau de témoins (z-90) passe par-dessus.
 */
export function BarreContact() {
  const en = estAnglais(usePathname());
  if (!site.phone) return null;
  const lien =
    "flex min-h-11 flex-1 items-center justify-center gap-2 rounded-control text-small font-semibold " +
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link";
  return (
    <>
      {/* Réserve la hauteur de la barre pour que le pied de page reste lisible. */}
      <div aria-hidden="true" className="h-20 md:hidden" />
      <nav
        aria-label={en ? "Reach us quickly" : "Nous joindre rapidement"}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden"
      >
        <div className="mx-auto flex max-w-md gap-2">
          <a href={`tel:${site.phoneTel}`} className={`${lien} bg-accent-deep text-white`}>
            <span aria-hidden="true">✆</span> {en ? "Call" : "Appeler"}
          </a>
          <a href={`sms:${site.phoneTel}`} className={`${lien} border border-line-strong bg-white/4 text-bone`}>
            <span aria-hidden="true">✉</span> {en ? "Text" : "Texter"}
          </a>
        </div>
      </nav>
    </>
  );
}
