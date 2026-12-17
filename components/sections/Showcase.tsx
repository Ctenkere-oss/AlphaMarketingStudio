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

const libraryName = "ams-preview-videos";

function openLibrary(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(libraryName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore("clips");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function updateLibrary(entries: Map<number, File> | null) {
  const db = await openLibrary();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction("clips", "readwrite");
      const store = tx.objectStore("clips");
      tx.oncomplete = () => resolve();
      tx.onabort = () => reject(tx.error);
      if (entries) entries.forEach((file, key) => store.put(file, key));
      else store.clear();
    });
  } finally {
    db.close();
  }
}

async function readLibrary(ids: number[]) {
  const db = await openLibrary();
  try {
    const store = db.transaction("clips").objectStore("clips");
    return await Promise.all(ids.map(key => new Promise<File | undefined>((resolve, reject) => {
      const request = store.get(key);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    })));
  } finally {
    db.close();
  }
}

export function Showcase({ en = false, slot }: { en?: boolean; slot?: number }) {
  const ids = slot === undefined ? portfolio : galleries[slot];
  const [index, setIndex] = useState(0);
  const [files, setFiles] = useState<Record<number, string>>({});
  const [paused, setPaused] = useState(false);
  const player = useRef<HTMLVideoElement>(null);


  const available = ids.filter(id => files[id]);
  const slides = available;
  const count = slides.length;
  const id = slides[index];
  const heading = slot === 3 ? "AC Productions" : "Portfolio";
  const intro = introduction(slot, en);

  const [revision, refresh] = useState(0);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    let active = true;
    const urls: string[] = [];
    const sync = () => refresh(value => value + 1);
    window.addEventListener("storage", syncPreview);
    function syncPreview(event: StorageEvent) {
      if (event.key === libraryName) sync();
    }
    readLibrary(ids).then(saved => {
      if (!active) return;
      const next: Record<number, string> = {};
      saved.forEach((file, position) => {
        if (!file) return;
        const url = URL.createObjectURL(file);
        urls.push(url);
        next[ids[position]] = url;
      });

      setIndex(0);
      setFiles(next);
    }).catch(() => {
      if (active) setNotice(en ? "Local storage unavailable." : "Stockage local indisponible.");
    });
    return () => {
      active = false;
      window.removeEventListener("storage", syncPreview);
      urls.forEach(url => URL.revokeObjectURL(url));
    };
  }, [ids, revision, en]);



  useEffect(() => {
    const video = player.current;
    if (!video || !count) return;
    if (paused) {
      video.pause();
      return;
    }

    let frame = 0;
    let finished = false;
    function advance() {
      if (finished || !video) return;
      finished = true;
      video.pause();
      if (count > 1) {
        setIndex((index + 1) % count);
      } else {
        video.currentTime = 0;
        finished = false;
        void video.play().catch(() => setPaused(true));
      }
    }
    function checkTime() {
      if (!video || finished) return;
      if (video.currentTime >= 5 || video.ended) advance();
      if (!finished) frame = requestAnimationFrame(checkTime);
    }
    void video.play().catch(error => {
      if (error.name === "NotAllowedError") setPaused(true);
    });
    const enforceLimit = () => { if (video.currentTime >= 5) advance(); };
    video.addEventListener("timeupdate", enforceLimit);
    frame = requestAnimationFrame(checkTime);
    return () => {
      video.removeEventListener("timeupdate", enforceLimit);
      cancelAnimationFrame(frame);
    };
  }, [count, index, paused, files]);

  async function preview(selection: FileList | null) {
    const entries = new Map<number, File>();
    if (selection) {
      for (const file of Array.from(selection)) {
        const name = file.name.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
        const key = clips.findIndex(clip => name.includes(clip[0]));
        if (key >= 0) entries.set(key, file);
      }
      if (!entries.size) {
        setNotice(en ? "No matching videos." : "Aucune vidéo reconnue.");
        return;
      }
    }
    try {
      setNotice(en ? "Saving…" : "Enregistrement…");
      await updateLibrary(selection ? entries : null);
      refresh(value => value + 1);
      localStorage.setItem(libraryName, String(Date.now()));
      setNotice(en ? "Local preview updated." : "Aperçu local mis à jour.");
    } catch {
      setNotice(en ? "Unable to save. Check free space." : "Échec de l’enregistrement. Vérifiez l’espace disponible.");
    }
  }

  if (!available.length && slot !== undefined) return null;

  return (
    <Container as="section" id="portfolio" className="py-section">
      {slot === undefined && <h1 className="font-display text-display-2 text-bone">{heading}</h1>}
      {slot === 3 && <h2 className="font-display text-title text-bone">{heading}</h2>}
      <p className="mt-4 max-w-read text-lead text-mist">{intro}</p>
      {count > 0 && <>
      <style>{`@media (prefers-reduced-motion: no-preference) {
        @keyframes studioSlide { from { opacity: 0; transform: translateX(18px); } }
        .studio-slide { animation: studioSlide 450ms ease-out; }
      }`}</style>
      <div className="mt-8 overflow-hidden rounded-frame border border-line bg-black"
      >
        <div key={id} className="studio-slide relative grid h-[min(68svh,680px)] place-items-center">
          <video
            ref={player}
            src={files[id]}
            aria-label={clips[id][en ? 2 : 1]}
            playsInline muted disablePictureInPicture disableRemotePlayback
            className="pointer-events-none absolute size-full object-contain"
          />
          <button
            type="button"
            className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-full border border-white/30 bg-black/65 text-white hover:bg-black"
            aria-label={paused ? (en ? "Resume" : "Reprendre") : "Pause"}
            onClick={() => setPaused(value => !value)}
          >
            <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
          </button>
        </div>
      </div>
      </>}
      {slot === undefined && <details open className="mt-6 text-sm text-mist">
        <summary className="cursor-pointer">{en ? "Preview local videos" : "Aperçu des vidéos locales"}</summary>
        <p>{en ? "Select all ten originals once. Videos are stored in this browser for both languages and all service pages." : "Sélectionnez les dix originaux une fois. Les vidéos sont enregistrées dans ce navigateur pour les deux langues et toutes les pages de services."}</p>
        <input className="mt-3 max-w-full" type="file" multiple accept="video/*" onChange={event => {
          preview(event.target.files);
          event.target.value = "";
        }} />
        <p role="status">{notice}</p>
        {count > 0 && <button className={control} onClick={() => preview(null)}>{en ? "Clear local preview" : "Effacer l’aperçu local"}</button>}
      <ClipExport /></details>}
    </Container>
  );
}

export function Steps({ en = false }) {
  return <ol className="my-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
    {(en?["Set goals","Create","Launch","Measure"]:["Cadrer","Créer","Diffuser","Mesurer"]).map((s,i)=>
      <li key={s} className="group rounded-2xl border border-line p-4"><ServiceMark name={["alfa","video","meta","web"][i]}/><p><span className="mr-2 text-[#aab4ff]">0{i+1}</span>{s}</p></li>)}
  </ol>;
}

// Temporary local preview export. Only silent re-encoded frames can leave this player.
function ClipExport() {
  const [status, setStatus] = useState("");
  const [exports, setExports] = useState<{name:string; url:string; data:string}[]>([]);
  const [busy, setBusy] = useState(false);

  async function encode() {
    setBusy(true);
    try {
      const files = await readLibrary(clips.map((_, i) => i));
      for (let i = exports.length; i < files.length; i++) {
        const file = files[i];
        if (!file) throw Error("Missing source " + i);
        setStatus("Encoding " + (i + 1));
        const video = document.createElement("video");
        video.muted = true;
        video.playsInline = true;
        video.src = URL.createObjectURL(file);
        await new Promise<void>((resolve,reject) => {
          video.onloadeddata = () => resolve();
          video.onerror = () => reject(Error("Cannot read " + i));
        });
        const canvas = document.createElement("canvas");
        canvas.width = 504;
        canvas.height = 896;
        const ctx = canvas.getContext("2d")!;
        const chunks: Blob[] = [];
        const stream = canvas.captureStream(25);
        const recorder = new MediaRecorder(stream, {
          mimeType: "video/mp4;codecs=avc1.42E01F",
          videoBitsPerSecond: 950000
        });
        const result = new Promise<Blob>((resolve, reject) => {
          recorder.ondataavailable = e => chunks.push(e.data);
          recorder.onstop = () => resolve(new Blob(chunks, {type:"video/mp4"}));
          recorder.onerror = () => reject(Error("Encoding failed"));
        });
        const draw = () => {
          if (video.currentTime < 4.98) ctx.drawImage(video,0,0,504,896);
          if (recorder.state === "recording") video.requestVideoFrameCallback(draw);
        };
        await video.play();
        recorder.start();
        draw();
        await new Promise(resolve => setTimeout(resolve, 4970));
        recorder.stop();
        video.pause();
        stream.getTracks().forEach(track => track.stop());
        URL.revokeObjectURL(video.src);
        const blob = await result;
        const url = URL.createObjectURL(blob);
        const check = document.createElement("video");
        await new Promise<void>((resolve,reject) => {
          check.onloadedmetadata = () => resolve();
          check.onerror = () => reject(Error("Invalid output"));
          check.src = url;
        });
        if (!(check.duration > 4.6 && check.duration <= 5.08)) throw Error("Duration " + check.duration);
        const name = "ams-clip-" + i + ".mp4";
        const data = await new Promise<string>(resolve => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.readAsDataURL(blob);
        });
        setExports(prev => [...prev, {name, url, data}]);
        setStatus(name + " " + check.duration.toFixed(3) + " s");
      }
      setStatus("Ready");
    } catch (error) {
      setStatus(String(error));
    } finally {
      setBusy(false);
    }
  }
  return <div>
    <button type="button" disabled={busy} onClick={encode}>Prepare silent previews</button>
    <p role="status">{status}</p>
    {exports.map(({name,url,data}) => <div key={name}>
      <a href={url} download={name}>{name}</a>
      <button type="button" onClick={() => navigator.clipboard.writeText(data)}>Copy {name}</button>
    </div>)}
  </div>;
}
