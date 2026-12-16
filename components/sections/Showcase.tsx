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
  ["31, rue Lucille", "31 Rue Lucille", "31ruelucille", "", ""],
  ["357 Obier", "357 Obier", "357obier", "", ""],
  ["2171, chemin Petite Côte", "2171 Chemin Petite Côte", "2171chpetitecote", "", ""],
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
  const all = work.map((_, position) => position);
  const production = [3, 10, 7, 8, 9];
  const groups = [all, all.slice(0, 2), all.slice(2), production.slice(2)];
  const ids = slot === 3 ? production : slot === undefined ? groups[filter] : [slot];
  const id = ids[index];
  const title = work[id][en ? 1 : 0];
  const move = (d: number) => set((index+d+ids.length)%ids.length);
  return (
    <Container as="section" id="portfolio" className="py-section">
      <h2 className="font-display text-display-2 text-bone">{slot===3 ? "Adrien · AC Production" : slot===5 ? (en?"Social media":"Gestion des réseaux sociaux") : slot===6 ? (en?"Campaign video":"Vidéo de campagne") : "Portfolio"}</h2>
      <div className={slot===undefined?"my-7 flex flex-wrap gap-2":"hidden"}>
        {(en ? ["All","Images","Videos","Real estate"] : ["Tout","Images","Vidéos","Immobilier"]).map((label,i) =>
          <button className={button} key={label} aria-pressed={filter===i} onClick={()=>{select(i);set(0)}}>{label}</button>)}
      </div>
      <div className="mt-6 grid overflow-hidden rounded-frame border border-line bg-ink-raised lg:grid-cols-2"
        onTouchStart={e=>{start.current=e.touches[0].clientX}}
        onTouchEnd={e=>{if(start.current!==null){const d=e.changedTouches[0].clientX-start.current;if(Math.abs(d)>65)move(d<0?1:-1)}start.current=null}}>
        <div className="relative grid h-[min(62svh,640px)] place-items-center bg-black">
          {files[id] ? id<2 ?
            <Image src={files[id]} unoptimized fill className="object-contain" alt={title} /> :
            <video key={files[id]} src={files[id]} controls playsInline preload="metadata" aria-label={title} className="absolute size-full object-contain" /> :
            <div className="relative isolate flex size-full flex-col justify-between overflow-hidden bg-[#101229] p-8 sm:p-12">
              <svg aria-hidden="true" className="absolute inset-0 -z-10 size-full" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
                {Array.from({length:22},(_,i)=><ellipse key={i} cx="310" cy="185" rx={90+i*9} ry={40+i*6} transform={"rotate("+(i*4+id*25)+" 310 185)"} stroke={id%2?"#aab4ff":"#637aff"} strokeOpacity=".65" fill="none"/>)}
              </svg>
              <span className="text-xs uppercase tracking-widest">{en ? "Layout preview" : "Maquette"} / {id+1}</span>
              <strong className="bg-linear-to-t from-[#101229] to-transparent pt-14 font-display text-4xl text-white sm:text-5xl">{work[id][en?4:3]||title}</strong>
            </div>}
        </div>
        <div className="flex min-w-0 flex-col justify-center gap-6 p-6 sm:p-10">
          <div aria-live="polite">
            <p className="mb-4 text-sm tracking-widest text-[#aab4ff]">{id<2?"IMAGE":en?"VIDEO":"VIDÉO"} · {index+1} / {ids.length}</p>
            <h3 className="font-display text-3xl wrap-anywhere text-bone">{title}</h3>
          </div>
          {id===3 && <p>{en?"Video produced and edited by Adrien at AC Production, our video and marketing partner.":"Adrien, notre partenaire chez AC Production, signe la réalisation et le montage de cette vidéo."}</p>}
          {id===10 && <p>{en?"Rama on camera · Produced by Adrien, AC Production.":"Rama devant la caméra · Réalisation par Adrien, AC Production."}</p>}
          {id>=7 && id<=9 && <p>{en?"Real estate tour filmed by Adrien at AC Production.":"Visite immobilière filmée par Adrien, AC Production."}</p>}
          {id===5 && <p>{en?"An example from the social accounts we manage for Barry Avocat.":"Un exemple de publication pour Barry Avocat, dont le studio gère les réseaux sociaux."}</p>}
          <div className={ids.length>1?"flex gap-3":"hidden"}>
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
    </Container>
  );
}

export function Steps({ en = false }) {
  return <ol className="my-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
    {(en?["Set goals","Create","Launch","Measure"]:["Cadrer","Créer","Diffuser","Mesurer"]).map((s,i)=>
      <li key={s} className="group rounded-2xl border border-line p-4"><ServiceMark name={["alfa","video","meta","web"][i]}/><p><span className="mr-2 text-[#aab4ff]">0{i+1}</span>{s}</p></li>)}
  </ol>;
}
