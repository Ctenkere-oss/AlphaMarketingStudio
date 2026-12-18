"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { demoAlfa, demoFlair } from "@/content/demos-agents";
import { cn } from "@/lib/cn";

/**
 * Démonstrations animées de FLAIR (conversation) et d'ALFA (rapport).
 * Dessinées en code : aucune image. Sous `prefers-reduced-motion`, tout
 * s'affiche d'un coup, sans animation ni défilement automatique.
 */

const requete = "(prefers-reduced-motion: reduce)";
function suivre(rappel: () => void) {
  const q = window.matchMedia(requete);
  q.addEventListener("change", rappel);
  return () => q.removeEventListener("change", rappel);
}
function useReduit() {
  return useSyncExternalStore(suivre, () => window.matchMedia(requete).matches, () => false);
}

const cadre =
  "relative mx-auto w-full max-w-[26rem] overflow-hidden rounded-[1.75rem] border border-white/12 bg-ink-raised shadow-[0_30px_80px_-24px_rgba(79,99,255,0.45)]";

function Libelle({ texte }: { texte: string }) {
  return <p className="mt-3 text-center text-micro text-mute">{texte}</p>;
}

// ---------------------------------------------------------------------------
// FLAIR : une conversation qui s'écrit, puis la suivante
// ---------------------------------------------------------------------------

export function DemoFlair() {
  const reduit = useReduit();
  const scenarios = demoFlair.scenarios;
  const [s, setS] = useState(0);
  // Étape : 2 par message (frappe, puis message). Au-delà : pause, puis scénario suivant.
  const [etape, setEtape] = useState(0);
  const sc = scenarios[s];
  const total = sc.messages.length * 2;

  // Le message i apparaît à l'étape 2i+1 ; aux étapes paires, on attend
  // (ou FLAIR « tape » si le message suivant est le sien).
  const frappeEnCours = !reduit && etape < total && etape % 2 === 0 && sc.messages[etape / 2].de === "flair";

  useEffect(() => {
    if (reduit) return;
    const delai = etape >= total ? 3800 : etape % 2 === 1 ? 650 : frappeEnCours ? 1300 : 600;
    const t = window.setTimeout(() => {
      if (etape >= total) {
        setS((n) => (n + 1) % scenarios.length);
        setEtape(0);
      } else setEtape((n) => n + 1);
    }, delai);
    return () => window.clearTimeout(t);
  }, [etape, total, reduit, frappeEnCours, scenarios.length]);

  const visibles = reduit ? sc.messages.length : Math.floor((etape + 1) / 2);

  return (
    <figure aria-label={demoFlair.ariaLabel} className="demo-entree">
      <div className={cadre}>
        <div className="flex items-center justify-between gap-3 border-b border-line bg-ink-panel/80 px-5 py-3.5">
          <div className="min-w-0">
            <p className="truncate text-small font-semibold text-bone">{sc.entreprise}</p>
            <p className="text-micro text-mute">
              {sc.canal} · {sc.heure}
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-indigo/45 bg-indigo/12 px-2.5 py-1 text-micro font-semibold text-link">
            FLAIR
          </span>
        </div>

        <ol className="flex min-h-[22rem] flex-col gap-2.5 px-4 py-5" aria-live="off">
          {sc.messages.slice(0, visibles).map((m, i) => (
            <li
              key={`${s}-${i}`}
              className={cn(
                "demo-bulle max-w-[85%] rounded-2xl px-3.5 py-2.5 text-small leading-snug",
                m.de === "client"
                  ? "self-start rounded-bl-md bg-white/8 text-bone"
                  : "self-end rounded-br-md bg-accent-deep text-white",
              )}
            >
              <span className="sr-only">{m.de === "client" ? "Client : " : "FLAIR : "}</span>
              {m.texte}
              {m.lien ? (
                <span className="mt-2 block rounded-xl bg-white/15 px-3 py-2 text-center text-micro font-semibold">
                  {m.lien} →
                </span>
              ) : null}
            </li>
          ))}
          {frappeEnCours ? (
            <li aria-hidden="true" className="demo-bulle flex gap-1 self-end rounded-2xl rounded-br-md bg-accent-deep/70 px-3.5 py-3">
              <span className="demo-point size-1.5 rounded-full bg-white" />
              <span className="demo-point size-1.5 rounded-full bg-white [animation-delay:150ms]" />
              <span className="demo-point size-1.5 rounded-full bg-white [animation-delay:300ms]" />
            </li>
          ) : null}
        </ol>

        <div className="flex justify-center gap-2 border-t border-line px-4 py-3" role="tablist" aria-label="Choisir un exemple">
          {scenarios.map((x, i) => (
            <button
              key={x.canal}
              type="button"
              role="tab"
              aria-selected={i === s}
              onClick={() => {
                setS(i);
                setEtape(0);
              }}
              className={cn(
                "min-h-9 rounded-full border px-3 text-micro font-semibold motion-safe:transition-colors",
                i === s ? "border-indigo/60 bg-indigo/15 text-link" : "border-line text-mist hover:border-white/25",
              )}
            >
              {x.canal}
            </button>
          ))}
        </div>
      </div>
      <Libelle texte={demoFlair.libelle} />
    </figure>
  );
}

// ---------------------------------------------------------------------------
// ALFA : le parcours d'un prospect, de la recherche à l'appel
// ---------------------------------------------------------------------------

const icones: Record<string, string> = {
  loupe: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M20 20l-4-4",
  bouclier: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4",
  enveloppe: "M3 6h18v12H3z M3 7l9 7 9-7",
  fiche: "M5 4h14v16H5z M9 9h6 M9 13h6 M9 17h3",
  etoile: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  telephone: "M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
};

function Icone({ nom, className }: { nom: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={icones[nom]} />
    </svg>
  );
}

function Coche({ texte }: { texte: string }) {
  return (
    <li className="demo-bulle flex items-center gap-2.5 text-small text-bone">
      <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
        <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
      </span>
      {texte}
    </li>
  );
}

function PanneauAlfa({ cle }: { cle: string }) {
  const d = demoAlfa;
  if (cle === "recherche")
    return (
      <div>
        <p className="flex items-center gap-2 rounded-xl border border-line bg-white/5 px-3 py-2.5 text-small text-bone">
          <Icone nom="loupe" className="size-4 text-link" />
          {d.recherche.requete}
        </p>
        <ul className="mt-3 space-y-1.5">
          {d.recherche.resultats.map((r, i) => (
            <li
              key={r}
              style={{ animationDelay: `${i * 160}ms` }}
              className={cn(
                "demo-bulle flex items-center justify-between rounded-xl px-3 py-2 text-small",
                i === d.recherche.trouve ? "border border-indigo/50 bg-indigo/12 text-bone" : "text-mist",
              )}
            >
              {r}
              {i === d.recherche.trouve ? <span className="text-micro font-semibold text-link">Prospect trouvé</span> : null}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-micro text-mute">{d.recherche.note}</p>
      </div>
    );
  if (cle === "verification")
    return (
      <div>
        <p className="text-small font-semibold text-bone">{d.recherche.resultats[d.recherche.trouve]}</p>
        <ul className="mt-4 space-y-3">
          {d.verification.map((v) => (
            <Coche key={v} texte={v} />
          ))}
        </ul>
      </div>
    );
  if (cle === "note")
    return (
      <div>
        <p className="text-micro font-semibold text-mute">{d.note.titre}</p>
        <ul className="mt-3 space-y-2">
          {d.note.lignes.map((l, n) => (
            <li
              key={l.entreprise}
              style={{ animationDelay: `${n * 180}ms` }}
              className={cn(
                "demo-bulle flex items-center gap-3 rounded-xl border px-3 py-2.5",
                n === 0 ? "border-indigo/50 bg-indigo/12" : "border-line bg-white/4",
              )}
            >
              <span className="w-11 shrink-0 font-display text-subtitle font-bold text-bone">{l.note}</span>
              <span className="min-w-0">
                <span className="block truncate text-small font-semibold text-bone">{l.entreprise}</span>
                <span className="block text-micro text-mist">{l.commentaire}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  if (cle === "courriel")
    return (
      <div className="demo-bulle rounded-xl border border-line bg-white/5 p-4 text-small">
        <p className="text-micro text-mute">
          De : <span className="text-mist">{d.courriel.de}</span>
        </p>
        <p className="text-micro text-mute">
          À : <span className="text-mist">{d.courriel.a}</span>
        </p>
        <p className="mt-2 font-semibold text-bone">{d.courriel.objet}</p>
        <p className="mt-2 text-mist">{d.courriel.corps}</p>
        <p className="mt-3 border-t border-line pt-2 text-micro text-mute">{d.courriel.pied}</p>
        <p className="mt-3 flex items-center gap-2 text-micro font-semibold text-emerald-300">
          <span aria-hidden="true" className="size-2 rounded-full bg-emerald-400" />
          Envoyé depuis votre boîte
        </p>
      </div>
    );
  if (cle === "livraison")
    return (
      <div className="demo-bulle rounded-xl border border-emerald-400/35 bg-emerald-400/8 p-4">
        <p className="text-micro font-semibold text-emerald-300">{d.livraison.titre}</p>
        <p className="mt-2 font-display text-subtitle font-bold text-bone">{d.livraison.entreprise}</p>
        <p className="mt-1 font-display text-title font-bold text-bone">{d.livraison.telephone}</p>
        <p className="mt-2 text-micro text-mist">{d.livraison.note}</p>
        <p className="mt-1 text-micro text-mute">{d.livraison.source}</p>
      </div>
    );
  return (
    <div>
      <p className="demo-bulle flex items-start gap-2.5 rounded-xl border border-indigo/45 bg-indigo/12 px-3 py-2.5 text-small text-bone">
        <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-link" />
        {d.appel.alerte}
      </p>
      <div className="demo-bulle mt-4 flex items-center gap-4 rounded-xl border border-line bg-white/5 p-4 [animation-delay:250ms]">
        <span aria-hidden="true" className="demo-sonne grid size-11 shrink-0 place-items-center rounded-full bg-accent-deep text-white">
          <Icone nom="telephone" className="size-5" />
        </span>
        <div>
          <p className="text-small font-semibold text-bone">{d.appel.titre}</p>
          <p className="text-micro text-mist">{d.appel.texte}</p>
        </div>
      </div>
    </div>
  );
}

export function DemoAlfa() {
  const reduit = useReduit();
  const etapes = demoAlfa.etapes;
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (reduit || !auto) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % etapes.length), i === etapes.length - 1 ? 4200 : 2800);
    return () => window.clearTimeout(t);
  }, [i, auto, reduit, etapes.length]);

  return (
    <figure aria-label={demoAlfa.ariaLabel} className="demo-entree">
      <div className={cadre}>
        {/* Le parcours : cinq étapes, la progression se remplit. */}
        <ol className="relative grid grid-cols-6 gap-0.5 border-b border-line bg-ink-panel/80 px-3 pt-4 pb-3" role="tablist" aria-label="Étapes du parcours">
          <span aria-hidden="true" className="absolute top-[2.15rem] h-px bg-line" style={{ left: `${50 / etapes.length}%`, right: `${50 / etapes.length}%` }} />
          <span
            aria-hidden="true"
            className="absolute top-[2.15rem] h-px bg-accent motion-safe:transition-[width] motion-safe:duration-700"
            style={{ left: `${50 / etapes.length}%`, width: `${(i / (etapes.length - 1)) * (100 - 100 / etapes.length)}%` }}
          />
          {etapes.map((e, n) => (
            <li key={e.cle} className="relative flex justify-center">
              <button
                type="button"
                role="tab"
                aria-selected={n === i}
                onClick={() => {
                  setI(n);
                  setAuto(false);
                }}
                className="flex min-h-11 flex-col items-center gap-1.5"
              >
                <span
                  className={cn(
                    "grid size-9 place-items-center rounded-full border motion-safe:transition-colors",
                    n < i ? "border-indigo/60 bg-indigo/25 text-link" : n === i ? "border-indigo bg-accent-deep text-white" : "border-line bg-ink-raised text-mute",
                  )}
                >
                  <Icone nom={e.icone} className="size-4" />
                </span>
                <span className={cn("text-[0.62rem] leading-tight font-semibold whitespace-nowrap", n === i ? "text-bone" : "text-mute max-sm:invisible")}>{e.titre}</span>
              </button>
            </li>
          ))}
        </ol>

        <div key={i} role="tabpanel" className="min-h-[18.5rem] px-5 py-5">
          <PanneauAlfa cle={etapes[i].cle} />
        </div>
      </div>
      <Libelle texte={demoAlfa.libelle} />
    </figure>
  );
}
