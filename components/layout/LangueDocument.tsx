"use client";

import { useEffect } from "react";

/**
 * Langue du document pour les pages de /en.
 *
 * Le gabarit racine écrit `lang="fr-CA"` : le français est la version
 * principale. Sur les pages anglaises, le contenu est déjà balisé
 * `lang="en-CA"` (app/en/layout.tsx) ; ce composant aligne en plus
 * l'élément <html>, puis remet le français en quittant la section.
 */
export function LangueDocument({ langue }: { langue: string }) {
  useEffect(() => {
    const html = document.documentElement;
    const avant = html.lang;
    html.lang = langue;
    return () => {
      html.lang = avant || "fr-CA";
    };
  }, [langue]);
  return null;
}
