"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { suivre } from "@/lib/suivi";

/**
 * Complète la mesure pour un site à navigation côté client.
 *
 * 1. Pixel Meta : le script n'envoie PageView qu'au chargement initial.
 *    Les pages suivantes (y compris /merci après le formulaire) sont
 *    ouvertes sans rechargement, donc on envoie PageView à chaque
 *    changement de chemin. GA4 les compte déjà seul.
 * 2. Clics sur un lien téléphone, texto ou courriel : événement Contact.
 *
 * Sans consentement, `suivre` ne fait rien.
 */
export function SuiviPages() {
  const chemin = usePathname();
  const premier = useRef(true);

  useEffect(() => {
    if (premier.current) {
      premier.current = false;
      return;
    }
    suivre("PageView");
  }, [chemin]);

  useEffect(() => {
    function auClic(e: MouseEvent) {
      const lien = (e.target as Element | null)?.closest?.("a[href]");
      const href = lien?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) suivre("Contact", "appel");
      else if (href.startsWith("sms:")) suivre("Contact", "texto");
      else if (href.startsWith("mailto:")) suivre("Contact", "courriel");
    }
    document.addEventListener("click", auClic, { capture: true });
    return () => document.removeEventListener("click", auClic, { capture: true });
  }, []);

  return null;
}
