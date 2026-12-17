"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { ServiceMark } from "./ServiceBlock";

const clips = [
  ["entreeexpress", "Entrée express", "Express Entry"],
  ["5raisons", "5 raisons", "5 reasons"],
  ["messervices", "Mes services", "My services"],
  ["permisrefuse", "Permis refusé", "Permit refused"],
  ["024ef31d", "Loi C-12", "Bill C-12"],
  ["31ruelucille", "Vidéo immobilière réalisée par Adrian", "Real estate video by Adrian"],
  ["357obier", "Vidéo immobilière réalisée par Adrian", "Real estate video by Adrian"],
  ["2171chpetitecote", "Vidéo immobilière réalisée par Adrian", "Real estate video by Adrian"],
  ["3mythes", "Les trois erreurs avec Rama", "Three mistakes with Rama"],
  ["417c3329", "Capsule vidéo", "Video clip"],
];
const galleries: Record<number, number[]> = {
  3: [1, 8, 5, 6, 7],
  5: [3],
  6: [4],
};
const portfolio = [4, 1, 5, 8, 3, 6, 0, 9, 7, 2];
const control = "min-h-11 rounded-full border border-white/30 px-5 hover:border-[#aab4ff]";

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

export function Showcase({ en = false, slot }: { en?: boolean; slot?: number }) {
  const ids = slot === undefined ? portfolio : galleries[slot];
  const [index, setIndex] = useState(0);
  const [files, setFiles] = useState<Record<number, string>>({});
  const [paused, setPaused] = useState(false);
  const [watching, setWatching] = useState(false);
  const urls = useRef<string[]>([]);
  const start = useRef<number | null>(null);
  const available = ids.filter(id => files[id]);
  const slides = available.length ? available : ids;
  const count = slides.length;
  const id = slides[index];
  const heading = slot === 3 ? "AC Productions" : "Portfolio";
  const intro = introduction(slot, en);

  useEffect(() => {
    const saved = urls.current;
    return () => saved.forEach(url => URL.revokeObjectURL(url));
  }, []);

  useEffect(() => {
    if (count < 2 || paused || watching) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % count), 5000);
    return () => window.clearTimeout(timer);
  }, [count, index, paused, watching, files]);

  function move(direction: number) {
    setWatching(false);
    setIndex((index + direction + count) % count);
  }

  function preview(selection: FileList | null) {
    const next = { ...files };
    for (const file of Array.from(selection ?? [])) {
      const name = file.name.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
      const match = ids.find(candidate => name.includes(clips[candidate][0]));
      if (match === undefined) continue;
      const url = URL.createObjectURL(file);
      urls.current.push(url);
      next[match] = url;
    }
    setWatching(false);
    setIndex(0);
    setFiles(next);
  }

  return (
    <Container as="section" id="portfolio" className="py-section">
      {slot === undefined && <h1 className="font-display text-display-2 text-bone">{heading}</h1>}
      {slot === 3 && <h2 className="font-display text-title text-bone">{heading}</h2>}
      <p className="mt-4 max-w-read text-lead text-mist">{intro}</p>
      <style>{`@media (prefers-reduced-motion: no-preference) {
        @keyframes studioSlide { from { opacity: 0; transform: translateX(18px); } }
        .studio-slide { animation: studioSlide 450ms ease-out; }
      }`}</style>
      <div className="mt-8 overflow-hidden rounded-frame border border-line bg-black"
        onTouchStart={event => { start.current = event.touches[0].clientX; }}
        onTouchEnd={event => {
          if (start.current === null || count < 2) return;
          const delta = event.changedTouches[0].clientX - start.current;
          if (Math.abs(delta) > 65) move(delta < 0 ? 1 : -1);
          start.current = null;
        }}>
        <div key={id} className="studio-slide relative grid h-[min(68svh,680px)] place-items-center">
          {files[id] ? (
            <video src={files[id]} aria-label={clips[id][en ? 2 : 1]} controls playsInline
              autoPlay={!paused} muted preload="metadata" className="absolute size-full object-contain"
              onPlay={event => { if (!event.currentTarget.muted) setWatching(true); }}
              onVolumeChange={event => setWatching(!event.currentTarget.muted)}
              onPointerDown={() => setWatching(true)}
              onEnded={() => setWatching(false)} />
          ) : (
            <div className="grid size-full place-items-center" style={{background: "radial-gradient(ellipse at " + (15 + id * 7) + "% 38%, #3846a0, #101229 55%, #07070b)"}}>
              <span className="text-sm text-white/80">{en ? "Video preview pending" : "Aperçu vidéo à venir"}</span>
            </div>
          )}
        </div>
      </div>
      {count > 1 && <div className="mt-5 flex justify-center gap-3">
        <button className={control} aria-label={en ? "Previous" : "Précédent"} onClick={() => move(-1)}>←</button>
        <button className={control} onClick={() => { setWatching(false); setPaused(!paused); }}>
          {paused ? (en ? "Resume" : "Reprendre") : "Pause"}
        </button>
        <button className={control} aria-label={en ? "Next" : "Suivant"} onClick={() => move(1)}>→</button>
      </div>}
      <details className="mt-6 text-sm text-mist">
        <summary className="cursor-pointer">{en ? "Preview local videos" : "Aperçu des vidéos locales"}</summary>
        <input className="mt-3 max-w-full" type="file" multiple accept="video/*" onChange={event => {
          preview(event.target.files);
          event.target.value = "";
        }} />
      </details>
    </Container>
  );
}

export function Steps({ en = false }) {
  return <ol className="my-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
    {(en?["Set goals","Create","Launch","Measure"]:["Cadrer","Créer","Diffuser","Mesurer"]).map((s,i)=>
      <li key={s} className="group rounded-2xl border border-line p-4"><ServiceMark name={["alfa","video","meta","web"][i]}/><p><span className="mr-2 text-[#aab4ff]">0{i+1}</span>{s}</p></li>)}
  </ol>;
}
