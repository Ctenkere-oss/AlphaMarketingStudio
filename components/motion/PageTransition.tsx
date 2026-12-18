"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Changement de page sans voile ni flash : la page suivante s'affiche
 * directement. On ne fait que repartir du haut, car le défilement
 * inertiel (Lenis) peut garder la position de la page précédente.
 */
export function PageTransition() {
  const pathname = usePathname();
  const premier = useRef(true);

  useEffect(() => {
    if (premier.current) {
      premier.current = false;
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
