"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ordreAvecDebut } from "@/lib/ordre-videos";
import { TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ServiceMark } from "./ServiceBlock";

// Libellés accessibles (français, anglais), dans l'ordre des fichiers ams-clip-0 à ams-clip-16.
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
  ["Entrée express, version sous-titrée par Adrian", "Express Entry, subtitled version by Adrian"],
  ["Publicité pour la construction réalisée par Adrian", "Construction ad by Adrian"],
  ["Capsule « grandes marques » réalisée par Adrian", "“Big brands” video by Adrian"],
  ["Publicité pour concessionnaire automobile réalisée par Adrian", "Car dealership ad by Adrian"],
  ["Demandeur d'asile : pas encore de représentant ?", "Asylum claimant: no representative yet?"],
  ["Convocation de l'ASFC : ce qu'il faut faire", "CBSA summons: what to do"],
  ["Day in the Life", "Day in the Life"],
];
const galleries: Record<number, number[]> = {
  3: [1, 8, 10, 11, 12, 13, 5, 6, 7],
  5: [3],
  6: [4],
};
// Portfolio : Adrian, Rama, Adrian, Rama, Me Barry, puis le reste mélangé (voir lib/ordre-videos).
// La version sous-titrée d'Entrée express (10) remplace l'ancienne (0).
const restePortfolio = [5, 6, 12, 7, 4, 14, 3, 9, 15, 2, 1];
const siteAcProductions = "https://www.ac-production.com/";

// Légende très courte sous chaque vidéo du portfolio : type · secteur.
const capsule: [string, string] = ["Capsule · Immigration", "Short video · Immigration"];
const visite: [string, string] = ["Visite immobilière", "Property tour"];
const legendes: Record<number, [string, string]> = {
  0: capsule, 1: ["Capsule · Réseaux sociaux", "Short video · Social media"], 2: capsule, 3: capsule,
  4: ["Publicité · Immigration", "Ad · Immigration"], 5: visite, 6: visite, 7: visite, 8: capsule, 9: capsule,
  10: capsule, 11: ["Publicité · Construction", "Ad · Construction"], 12: ["Capsule · Marketing", "Short video · Marketing"],
  13: ["Publicité · Concessionnaire auto", "Ad · Car dealership"], 14: capsule, 15: capsule,
  16: ["Day in the Life · Cabinet d'avocats", "Day in the life · Law firm"],
};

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
  const [ids] = useState(() => (slot === undefined ? ordreAvecDebut(restePortfolio) : galleries[slot]));
  const [index, setIndex] = useState(0);
  // Lecture continue, sans pause ; seul un appareil réglé pour réduire les animations l'arrête.
  const reduced = useSyncExternalStore(watchMotion, () => window.matchMedia(motionQuery).matches, () => false);
  const [failed, setFailed] = useState<number[]>([]);
  const player = useRef<HTMLVideoElement>(null);
  const touch = useRef<number | null>(null);

  const slides = ids.filter(clip => !failed.includes(clip));
  const count = slides.length;
  const current = count ? index % count : 0;
  const id = slides[current];
  const heading = slot === 3 ? "AC Productions" : "Portfolio";
  const intro = introduction(slot, en);
  const go = (step: number) => setIndex(value => (((value % count) + step) % count + count) % count);

  useEffect(() => {
    const video = player.current;
    if (!video || !count) return;
    if (reduced) {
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
        void video.play().catch(() => {});
      }
    }
    const check = () => { if (video.currentTime >= limit) advance(); };
    video.addEventListener("timeupdate", check);
    video.addEventListener("ended", advance);
    void video.play().catch(() => {});
    return () => {
      video.removeEventListener("timeupdate", check);
      video.removeEventListener("ended", advance);
    };
  }, [count, id, reduced]);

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
      <div
        className="relative mt-8 overflow-hidden rounded-frame border border-line bg-black"
        onTouchStart={event => { touch.current = event.touches[0].clientX; }}
        onTouchEnd={event => {
          if (touch.current === null || count < 2) return;
          const distance = event.changedTouches[0].clientX - touch.current;
          touch.current = null;
          if (Math.abs(distance) > 40) go(distance < 0 ? 1 : -1);
        }}
      >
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
        </div>
        {count > 1 && ([-1, 1] as const).map(step => (
          <button
            key={step}
            type="button"
            className={`absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/65 text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${step < 0 ? "left-3" : "right-3"}`}
            aria-label={step < 0 ? (en ? "Previous video" : "Vidéo précédente") : (en ? "Next video" : "Vidéo suivante")}
            onClick={() => go(step)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
              <path d={step < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
            </svg>
          </button>
        ))}
      </div>
      {slot === undefined && id !== undefined && legendes[id] ? (
        <p className="mt-3 text-small text-mist">{legendes[id][en ? 1 : 0]}</p>
      ) : null}
      {slot === 3 && (
        <p className="mt-4">
          <TextLink href={siteAcProductions} standalone>
            {en ? "Visit the AC Productions website" : "Visiter le site d’AC Productions"}
            <span aria-hidden="true">&nbsp;↗</span>
            <span className="sr-only">{en ? " (opens in a new tab)" : " (s’ouvre dans un nouvel onglet)"}</span>
          </TextLink>
        </p>
      )}
    </Container>
  );
}

export function Steps({ en = false }) {
  return <ol className="my-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
    {(en?["Set goals","Create","Launch","Measure"]:["Cadrer","Créer","Diffuser","Mesurer"]).map((s,i)=>
      <li key={s} className="group rounded-2xl border border-line p-4"><ServiceMark name={["alfa","video","meta","web"][i]}/><p><span className="mr-2 text-[#aab4ff]">0{i+1}</span>{s}</p></li>)}
  </ol>;
}
