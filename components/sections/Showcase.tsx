"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Container } from "@/components/ui/Container";
import { ServiceMark } from "./ServiceBlock";

// Libellés accessibles (français, anglais), dans l'ordre des fichiers ams-clip-0 à ams-clip-9.
const clips = [
  ["Entrée express", "Express Entry"],
  ["5 raisons", "5 reasons"],
  ["Mes services", "My services"],
  ["Permis refusé", "Permit refused"],
  ["Loi C-12", "Bill C-12"],
  ["Vidéo immobilière réalisée par Adrian", "Real estate video by Adrian"],
  ["Vidéo immobilière réalisée par Adrian", "Real estate video by Adrian"],
  ["Vidéo immobilière réalisée par Adrian", "Real estate video by Adrian"],
  ["Les trois erreurs avec Rama", "Three mistakes with Rama"],
  ["Capsule vidéo", "Video clip"],
];
const galleries: Record<number, number[]> = {
  3: [1, 8, 5, 6, 7],
  5: [3],
  6: [4],
};
const portfolio = [4, 1, 5, 8, 3, 6, 0, 9, 7, 2];

function introduction(slot: number | undefined, en: boolean) {
  if (slot === 6) return en ? "The video used in the Bill C-12 campaign" : "La publicité vidéo de la campagne sur la loi C-12";
  if (slot === 5) return en ? "Social media content for Barry Avocat" : "Une publication pour les réseaux sociaux de Barry Avocat";
  if (slot === 3) return en
    ? "Our video partner, AC Productions, films and edits content for our campaigns. Explore Adrian’s work, from on-camera interviews to real estate tours."
    : "Notre partenaire vidéo, AC Productions, assure le tournage et le montage de contenus pour nos campagnes. Découvrez le travail d’Adrian, des capsules face caméra aux visites immobilières.";
  return en
    ? "Explore video ads, social media content and property tours from our work with businesses across Greater Montréal."
    : "Découvrez une sélection de publicités vidéo, de capsules pour les réseaux sociaux et de visites immobilières réalisées pour des entreprises du Grand Montréal.";
}

const media = (id: number) => `/media/ams-clip-${id}.mp4`;
// Extraits muets de cinq secondes au plus : on enchaîne dès la fin de l'extrait.
const limit = 5;
const motionQuery = "(prefers-reduced-motion: reduce)";
function watchMotion(callback: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export function Showcase({ en = false, slot }: { en?: boolean; slot?: number }) {
  const ids = slot === undefined ? portfolio : galleries[slot];
  const [index, setIndex] = useState(0);
  // null : lecture automatique, sauf si l'appareil demande moins d'animations.
  const [choice, setPaused] = useState<boolean | null>(null);
  const reduced = useSyncExternalStore(watchMotion, () => window.matchMedia(motionQuery).matches, () => false);
  const paused = choice ?? reduced;
  const [failed, setFailed] = useState<number[]>([]);
  const player = useRef<HTMLVideoElement>(null);

  const slides = ids.filter(clip => !failed.includes(clip));
  const count = slides.length;
  const current = count ? index % count : 0;
  const id = slides[current];
  const heading = slot === 3 ? "AC Productions" : "Portfolio";
  const intro = introduction(slot, en);

  useEffect(() => {
    const video = player.current;
    if (!video || !count) return;
    if (paused) {
      video.pause();
      return;
    }

    let finished = false;
    function advance() {
      if (finished || !video) return;
      finished = true;
      if (count > 1) {
        video.pause();
        setIndex(value => (value + 1) % count);
      } else {
        video.currentTime = 0;
        finished = false;
        void video.play().catch(() => setPaused(true));
      }
    }
    const check = () => { if (video.currentTime >= limit) advance(); };
    video.addEventListener("timeupdate", check);
    video.addEventListener("ended", advance);
    void video.play().catch(error => {
      if (error.name === "NotAllowedError") setPaused(true);
    });
    return () => {
      video.removeEventListener("timeupdate", check);
      video.removeEventListener("ended", advance);
    };
  }, [count, id, paused]);

  if (!count) return null;

  return (
    <Container as="section" id={slot === undefined ? "portfolio" : undefined} className="py-section">
      {slot === undefined && <h1 className="font-display text-display-2 text-bone">{heading}</h1>}
      {slot === 3 && <h2 className="font-display text-title text-bone">{heading}</h2>}
      <p className="mt-4 max-w-read text-lead text-mist">{intro}</p>
      <style>{`@media (prefers-reduced-motion: no-preference) {
        @keyframes studioSlide { from { opacity: 0; transform: translateX(18px); } }
        .studio-slide { animation: studioSlide 450ms ease-out; }
      }`}</style>
      <div className="mt-8 overflow-hidden rounded-frame border border-line bg-black">
        <div key={id} className="studio-slide relative grid h-[min(68svh,680px)] place-items-center">
          <video
            ref={player}
            src={media(id)}
            aria-label={clips[id][en ? 1 : 0]}
            preload="auto"
            playsInline muted disablePictureInPicture disableRemotePlayback
            onError={() => setFailed(list => (list.includes(id) ? list : [...list, id]))}
            className="pointer-events-none absolute size-full object-contain"
          />
          <button
            type="button"
            className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-full border border-white/30 bg-black/65 text-white hover:bg-black"
            aria-label={paused ? (en ? "Resume" : "Reprendre") : "Pause"}
            onClick={() => setPaused(!paused)}
          >
            <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
          </button>
        </div>
      </div>
    </Container>
  );
}

export function Steps({ en = false }) {
  return <ol className="my-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
    {(en?["Set goals","Create","Launch","Measure"]:["Cadrer","Créer","Diffuser","Mesurer"]).map((s,i)=>
      <li key={s} className="group rounded-2xl border border-line p-4"><ServiceMark name={["alfa","video","meta","web"][i]}/><p><span className="mr-2 text-[#aab4ff]">0{i+1}</span>{s}</p></li>)}
  </ol>;
}
