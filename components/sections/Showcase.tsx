"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { ServiceMark } from "./ServiceBlock";

const work = [
  ["Concessionnaires auto", "Auto dealerships", "carfr", "Des acheteurs ou des comparateurs de prix ?", "Buyers or price shoppers?"],
  ["Construction et métiers", "Construction and trades", "construction", "Les mêmes prospects que vos concurrents ?", "Sharing leads with competitors?"],
  ["Entrée express", "Express Entry", "entreeexpress", "", ""],
  ["5 raisons · AC Production", "5 reasons · AC Production", "5raisons", "", ""],
  ["Mes services", "My services", "messervices", "", ""],
  ["Permis refusé · Barry Avocat", "Permit refused · Barry Avocat", "permisrefuse", "", ""],
  ["Loi C-12 · Barry Avocat", "Bill C-12 · Barry Avocat", "024ef31d", "", ""],
  ["Vidéo immobilière réalisée par Adrian", "Real estate video by Adrian", "31ruelucille", "", ""],
  ["Vidéo immobilière réalisée par Adrian", "Real estate video by Adrian", "357obier", "", ""],
  ["Vidéo immobilière réalisée par Adrian", "Real estate video by Adrian", "2171chpetitecote", "", ""],
  ["Les trois erreurs · Rama", "Three mistakes · Rama", "3mythes", "", ""],
  ["Capsule vidéo", "Video clip", "417c3329", "", ""],
];
const button = "rounded-full border border-white/25 px-4 py-3 text-sm hover:border-[#aab4ff] aria-pressed:bg-[#aab4ff] aria-pressed:text-black motion-safe:transition-colors";

export function Showcase({ en = false, slot }: { en?: boolean; slot?: number }) {
  const [filter, select] = useState(0);
  const [index, set] = useState(0);
  const [files, load] = useState<Record<number,string>>({});
  const urls = useRef<string[]>([]);
  const start = useRef<number | null>(null);
  useEffect(() => {
    const saved = urls.current;
    return () => saved.forEach(url => URL.revokeObjectURL(url));
  }, []);
  const viewer = useRef<HTMLDivElement>(null);
  const all = work.map((_, position) => position);
  const production = [3, 10, 7, 8, 9];
  const groups = [all, all.slice(0, 2), all.slice(2), production.slice(2), [2, 5, 6, 10], [0], [1]];
  const ids = slot === 3 ? production : slot === undefined ? groups[filter] : [slot];
  const id = ids[index];
  const title = work[id][en ? 1 : 0];
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState<string | null>(null);
  const count = ids.length;
  const watching = playing !== null && playing === files[id];
  useEffect(() => {
    if (count < 2 || paused || watching) return;
    const timer = window.setTimeout(() => set((index + 1) % count), 5000);
    return () => window.clearTimeout(timer);
  }, [count, index, id, paused, watching, filter, files]);

  const move = (d: number) => { setPlaying(null); set((index+d+count)%count); };
  return (
    <Container as="section" id="portfolio" className="py-section">
      <h2 className="font-display text-display-2 text-bone">{slot===3 ? "Adrian · AC Production" : slot===5 ? (en?"Social media":"Gestion des réseaux sociaux") : slot===6 ? (en?"Campaign video":"Vidéo de campagne") : "Portfolio"}</h2>
      <div className={slot===undefined?"my-7 flex flex-wrap gap-2":"hidden"}>
        {(en ? ["All","Images","Videos","Real estate","Immigration","Automotive","Construction"] : ["Tout","Images","Vidéos","Immobilier","Immigration","Automobile","Construction"]).map((label,i) =>
          <button className={button} key={label} aria-pressed={filter===i} onClick={()=>{setPlaying(null);select(i);set(0)}}>{label} · {groups[i].length}</button>)}
      </div>
      <div ref={viewer} tabIndex={-1} className="mt-6 scroll-mt-24 grid overflow-hidden rounded-frame border border-line bg-ink-raised lg:grid-cols-2"
        onTouchStart={e=>{start.current=e.touches[0].clientX}}
        onTouchEnd={e=>{if(start.current!==null){const d=e.changedTouches[0].clientX-start.current;if(Math.abs(d)>65)move(d<0?1:-1)}start.current=null}}>
        <style>{`@media (prefers-reduced-motion: no-preference) {
          @keyframes showcaseEnter { from { opacity: 0; transform: translateX(12px); } }
          .showcase-enter { animation: showcaseEnter 500ms ease-out; }
        }`}</style>
        <div key={id} className="showcase-enter relative grid h-[min(62svh,640px)] place-items-center bg-black">
          {files[id] ? id<2 ?
            <Image src={files[id]} unoptimized fill className="object-contain" alt={title} /> :
            <video onPlay={() => setPlaying(files[id])} onPause={() => setPlaying(null)} onEnded={() => setPlaying(null)} key={files[id]} src={files[id]} controls playsInline preload="metadata" aria-label={title} className="absolute size-full object-contain" /> :
            <div className="relative isolate flex size-full flex-col justify-between overflow-hidden bg-[#101229] p-8 sm:p-12">
              <svg aria-hidden="true" className="absolute inset-0 -z-10 size-full" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
                {Array.from({length:22},(_,i)=><ellipse key={i} cx="310" cy="185" rx={90+i*9} ry={40+i*6} transform={"rotate("+(i*4+id*25)+" 310 185)"} stroke={id%2?"#aab4ff":"#637aff"} strokeOpacity=".65" fill="none"/>)}
              </svg>
              <span className="text-xs uppercase tracking-widest">{en ? "Layout preview" : "Maquette"} / {id+1}</span>
              <strong className="bg-linear-to-t from-[#101229] to-transparent pt-14 font-display text-4xl text-white sm:text-5xl">{work[id][en?4:3]||title}</strong>
            </div>}
        </div>
        <div className="flex min-w-0 flex-col justify-center gap-6 p-6 sm:p-10">
          <div key={id} className="showcase-enter" aria-live={paused ? "polite" : "off"}>
            <p className="mb-4 text-sm tracking-widest text-[#aab4ff]">{id<2?"IMAGE":en?"VIDEO":"VIDÉO"} · {index+1} / {ids.length}</p>
            <h3 className="font-display text-3xl wrap-anywhere text-bone">{title}</h3>
          </div>
          {id===3 && <p>{en?"Video produced and edited by Adrian at AC Production, our video and marketing partner.":"Adrian, notre partenaire chez AC Production, signe la réalisation et le montage de cette vidéo."}</p>}
          {id===10 && <p>{en?"Rama on camera · Produced by Adrian, AC Production.":"Rama devant la caméra · Réalisation par Adrian, AC Production."}</p>}

          {id===5 && <p>{en?"An example from the social accounts we manage for Barry Avocat.":"Un exemple de publication pour Barry Avocat, dont le studio gère les réseaux sociaux."}</p>}
          <div className={ids.length>1?"flex flex-wrap gap-3":"hidden"}>
            <button className={button} onClick={() => setPaused(value => !value)}>{paused ? (en ? "Resume" : "Reprendre") : "Pause"}</button>
            <button className={button} aria-label={en?"Previous":"Précédent"} onClick={()=>move(-1)}>←</button>
            <button className={button} aria-label={en?"Next":"Suivant"} onClick={()=>move(1)}>→</button>
          </div>
          <label className="border-t border-line pt-5 text-sm text-mist">
            {en?"Preview files from this device only":"Aperçu local sur cet appareil seulement"}
            <input className="mt-3 block w-full min-w-0 text-xs file:mr-3 file:rounded-full file:bg-white file:px-4 file:py-3 file:text-black" type="file" multiple accept="image/*,video/*" onChange={e=>{
              const next = {...files};
              let first = -1;
              for(const file of Array.from(e.target.files||[])){
                const name=file.name.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g,"");
                const match=work.findIndex(row=>name.includes(row[2]));
                if (match < 0 && (e.target.files?.length ?? 0) > 1) continue;
                const target = match < 0 ? id : match;
                if (slot !== undefined && !ids.includes(target)) continue;
                if(!file.type.startsWith(target<2?"image/":"video/"))continue;
                const url=URL.createObjectURL(file);
                urls.current.push(url);
                next[target]=url;
                if(first<0)first=target;
              }
              if(first>=0){select(0);set(slot===undefined ? first : ids.indexOf(first));load(next)}
              e.target.value="";
            }}/>
          </label>
        </div>
      </div>
      {ids.length > 1 && (
        <div className="mt-8">
          <h3 className="mb-4 font-display text-2xl text-bone">
            {en ? "Choose a project" : "Choisir une réalisation"}
          </h3>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {ids.map((project, position) => (
              <button
                key={project}
                aria-pressed={position === index}
                className="group overflow-hidden rounded-2xl border border-line bg-ink-raised text-left hover:border-[#aab4ff] aria-pressed:border-[#aab4ff] aria-pressed:bg-[#4f63ff]/15"
                onClick={() => {
                  setPlaying(null);
                  set(position);
                  setPaused(true);
                  viewer.current?.focus({ preventScroll: true });
                  viewer.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
                }}
              >
                {files[project] && (
                  <span className="relative block aspect-video bg-black">
                    {project < 2 ? (
                      <Image unoptimized fill src={files[project]} alt="" className="object-contain" />
                    ) : (
                      <video aria-hidden="true" muted playsInline preload="metadata" src={files[project] + "#t=0.1"} className="pointer-events-none size-full object-contain" />
                    )}
                  </span>
                )}
                <span className="block p-4">
                  <span className="mb-2 block text-xs text-[#aab4ff]">
                    {project < 2 ? "Image" : en ? "Video" : "Vidéo"} {position + 1}
                  </span>
                  <span className="block text-sm font-semibold text-bone sm:text-base">{work[project][en ? 1 : 0]}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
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
