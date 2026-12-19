"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ordreAvecDebut } from "@/lib/ordre-videos";

/**
 * Visuel de l'accueil : un téléphone qui fait défiler, sans son, des
 * extraits du portfolio. Il apparaît en fondu après le texte, qui reste
 * le premier élément affiché (et la plus grande image peinte).
 *
 * Ordre : Adrian, Rama, Adrian, Rama, Me Barry, puis le reste mélangé à
 * chaque visite (voir lib/ordre-videos). L'extrait suivant est préchargé et
 * apparaît en fondu de 600 ms ; lecture à 90 % de la vitesse.
 *
 * Purement décoratif : masqué aux lecteurs d'écran, aucun contrôle. Sous
 * `prefers-reduced-motion`, ni fondu ni lecture : la première image reste.
 */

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
  const cadre = useRef<HTMLDivElement>(null);
  const [fondu, setFondu] = useState(false);
  const prochain = (i + 1) % extraits.length;
  const reduit = useSyncExternalStore(suivre, () => window.matchMedia(requete).matches, () => true);

  useEffect(() => {
    const videos = cadre.current?.querySelectorAll("video");
    if (!videos?.length) return;
    const [actuel, suivant] = videos;
    if (reduit || !suivant) {
      actuel.pause();
      return;
    }
    actuel.playbackRate = 0.9;
    suivant.playbackRate = 0.9;
    let annule = false;
    let delai: number | undefined;
    const avancer = () => {
      void suivant.play().then(() => {
        if (annule) return;
        setFondu(true);
        delai = window.setTimeout(() => {
          setI(prochain);
          setFondu(false);
        }, 640);
      }).catch(() => {
        if (!annule) void actuel.play().catch(() => {});
      });
    };
    actuel.addEventListener("ended", avancer);
    if (actuel.ended) avancer();
    else void actuel.play().catch(() => {});
    return () => {
      annule = true;
      window.clearTimeout(delai);
      actuel.removeEventListener("ended", avancer);
    };
  }, [prochain, reduit]);

  return (
    <div aria-hidden="true" className="hero-visuel relative mx-auto w-[min(64vw,17.5rem)] lg:w-[min(100%,19rem)]">
      <div className="absolute -inset-10 -z-10 rounded-full bg-indigo/25 blur-3xl" />
      <div className="overflow-hidden rounded-[2.25rem] border border-white/15 bg-black p-2 shadow-[0_30px_80px_-20px_rgba(79,99,255,0.45)]">
        <div ref={cadre} className="relative aspect-[9/16] overflow-hidden rounded-[1.75rem] bg-ink-raised">
          {(reduit ? [i] : [i, prochain]).map((index) => (
            <video
              key={extraits[index]}
              src={`/media/ams-clip-${extraits[index]}.mp4`}
              muted
              playsInline
              preload={reduit ? "metadata" : "auto"}
              disablePictureInPicture
              disableRemotePlayback
              tabIndex={-1}
              className="absolute inset-0 size-full object-cover"
              style={{
                opacity: index === i || fondu ? 1 : 0,
                transition: index === i ? "none" : "opacity 600ms ease-in-out",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
