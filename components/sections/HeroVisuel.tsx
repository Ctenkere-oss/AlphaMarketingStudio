"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * Visuel de l'accueil : un téléphone qui fait défiler, sans son, des
 * extraits du portfolio (Adrian, Me Barry et Rama, mélangés). Il apparaît en fondu après le texte, qui reste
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
  adrian: [11, 13, 12, 1],
  barry: [4, 10, 3],
  immobilier: [6],
  rama: [8],
};
const premier = 11;
const groupeDe = (id: number) => Object.keys(groupes).find((g) => groupes[g].includes(id));
const ordreDeSecours = [11, 4, 8, 13, 10, 12, 6, 1, 3];

function melanger(): number[] {
  const reste = Object.values(groupes).flat().filter((id) => id !== premier);
  for (let essai = 0; essai < 400; essai++) {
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
  const cadre = useRef<HTMLDivElement>(null);
  const [fondu, setFondu] = useState(false);
  const prochain = (i + 1) % extraits.length;
  const reduit = useSyncExternalStore(suivre, () => window.matchMedia(requete).matches, () => true);

  useEffect(() => {
    const videos = cadre.current?.querySelectorAll("video");
    if (!videos?.length) return;
    const [actuel, suivant] = videos;
    if (reduit) {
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
