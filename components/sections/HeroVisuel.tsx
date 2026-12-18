"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ordreAvecDebut } from "@/lib/ordre-videos";

/**
 * Visuel de l'accueil : un téléphone qui fait défiler, sans son, des
 * extraits du portfolio : cinq vidéos de départ fixes, puis le reste mélangé. Il apparaît en fondu après le texte, qui reste
 * le premier élément affiché (et la plus grande image peinte).
 *
 * Purement décoratif : masqué aux lecteurs d'écran, aucun contrôle. Sous
 * `prefers-reduced-motion`, ni fondu ni lecture : la première image reste.
 */

// Téléphone : Adrian, Rama, Adrian, Rama, Me Barry, puis le reste mélangé (voir lib/ordre-videos).
const reste = [12, 6, 4, 3, 14, 15, 1];

const requete = "(prefers-reduced-motion: reduce)";
function suivre(rappel: () => void) {
  const q = window.matchMedia(requete);
  q.addEventListener("change", rappel);
  return () => q.removeEventListener("change", rappel);
}

export function HeroVisuel() {
  const [extraits] = useState(() => ordreAvecDebut(reste));
  const [i, setI] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const reduit = useSyncExternalStore(suivre, () => window.matchMedia(requete).matches, () => false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (reduit) {
      v.pause();
      return;
    }
    const suivant = () => setI((n) => (n + 1) % extraits.length);
    v.addEventListener("ended", suivant);
    void v.play().catch(() => {});
    return () => v.removeEventListener("ended", suivant);
  }, [i, reduit, extraits.length]);

  return (
    <div aria-hidden="true" className="hero-visuel relative mx-auto w-[min(64vw,17.5rem)] lg:w-[min(100%,19rem)]">
      <div className="absolute -inset-10 -z-10 rounded-full bg-indigo/25 blur-3xl" />
      <div className="overflow-hidden rounded-[2.25rem] border border-white/15 bg-black p-2 shadow-[0_30px_80px_-20px_rgba(79,99,255,0.45)]">
        <div className="relative aspect-[9/16] overflow-hidden rounded-[1.75rem] bg-ink-raised">
          <video
            key={extraits[i]}
            ref={video}
            src={`/media/ams-clip-${extraits[i]}.mp4`}
            muted
            playsInline
            preload="metadata"
            disablePictureInPicture
            disableRemotePlayback
            tabIndex={-1}
            className="hero-extrait absolute inset-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
