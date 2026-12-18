"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * Visuel de l'accueil : un téléphone qui fait défiler, sans son, des
 * extraits du portfolio (Adrian, Me Barry, Rama et d'autres, mélangés). Il apparaît en fondu après le texte, qui reste
 * le premier élément affiché (et la plus grande image peinte).
 *
 * Purement décoratif : masqué aux lecteurs d'écran, aucun contrôle. Sous
 * `prefers-reduced-motion`, ni fondu ni lecture : la première image reste.
 */

/**
 * Extraits par personne en vedette. L'ordre est mélangé à chaque visite,
 * sans jamais deux extraits du même groupe à la suite (y compris entre
 * le dernier et le premier). Le premier reste fixe : c'est le seul que
 * le serveur affiche, et il doit être le même des deux côtés.
 */
const groupes: Record<string, number[]> = {
  // Publicités tournées par Adrian (AC Productions), sans personne cliente en vedette.
  adrian: [11, 13, 12, 6],
  // Me Barry : Loi C-12, Permis refusé, Demandeur d'asile, Convocation ASFC, Day in the Life.
  barry: [4, 3, 14, 15, 16],
  // Rama : Les 3 mythes, Entrée express (version sous-titrée).
  rama: [8, 10],
  // 5 raisons : une autre personne.
  autre: [1],
};
const premier = 11;
const groupeDe = (id: number) => Object.keys(groupes).find((g) => groupes[g].includes(id));
const ordreDeSecours = [11, 4, 8, 14, 13, 15, 10, 16, 12, 3, 6, 1];

function melanger(): number[] {
  const reste = Object.values(groupes).flat().filter((id) => id !== premier);
  for (let essai = 0; essai < 3000; essai++) {
    const tirage = [...reste];
    for (let k = tirage.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [tirage[k], tirage[j]] = [tirage[j], tirage[k]];
    }
    const ordre = [premier, ...tirage];
    if (ordre.every((id, n) => groupeDe(id) !== groupeDe(ordre[(n + 1) % ordre.length]))) return ordre;
  }
  return ordreDeSecours;
}

const requete = "(prefers-reduced-motion: reduce)";
function suivre(rappel: () => void) {
  const q = window.matchMedia(requete);
  q.addEventListener("change", rappel);
  return () => q.removeEventListener("change", rappel);
}

export function HeroVisuel() {
  const [extraits] = useState(melanger);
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
