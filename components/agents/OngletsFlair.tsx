"use client";

import { useId, useRef, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Comparatif FLAIR sur petit écran : un onglet par forfait, la liste de
 * ses fonctionnalités dessous. Remplace le tableau qui défilait de côté.
 * Même motif que les grilles de prix (components/tarifs/GrilleTarifs).
 */
export function OngletsFlair({
  forfaits,
  lignes,
}: {
  forfaits: { cle: string; nom: string; badge?: string }[];
  lignes: { fonction: string; valeurs: readonly (boolean | string)[] }[];
}) {
  const base = useId();
  const [actif, setActif] = useState(0);
  const onglets = useRef<(HTMLButtonElement | null)[]>([]);
  const n = forfaits.length;

  function clavier(e: React.KeyboardEvent, i: number) {
    const cible =
      e.key === "ArrowRight" ? (i + 1) % n
      : e.key === "ArrowLeft" ? (i - 1 + n) % n
      : e.key === "Home" ? 0
      : e.key === "End" ? n - 1
      : null;
    if (cible === null) return;
    e.preventDefault();
    setActif(cible);
    onglets.current[cible]?.focus();
  }

  return (
    <div className="px-3 pt-4">
      {/* Défile à l'horizontale si les onglets débordent. Le rembourrage
          (compensé par la marge négative) laisse de la place à l'anneau de
          focus, que le cadre défilant couperait sinon. */}
      <div
        role="tablist"
        aria-label="Forfaits FLAIR"
        className="relative -m-2 flex gap-2 overflow-x-auto overscroll-x-contain p-2"
      >
        {forfaits.map((f, i) => (
          <button
            key={f.cle}
            ref={(el) => {
              onglets.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-onglet-${i}`}
            aria-selected={actif === i}
            aria-controls={`${base}-panneau-${i}`}
            tabIndex={actif === i ? 0 : -1}
            onClick={() => setActif(i)}
            onKeyDown={(e) => clavier(e, i)}
            className={cn(
              "min-h-11 shrink-0 rounded-full border px-4 text-small font-semibold whitespace-nowrap transition-colors",
              actif === i
                ? "border-indigo/60 bg-indigo/20 text-bone"
                : f.badge
                  ? "border-line-strong text-link hover:text-bone"
                  : "border-line-strong text-mist hover:text-bone",
            )}
          >
            {f.nom}
          </button>
        ))}
      </div>

      {forfaits.map((f, i) => (
        <div
          key={f.cle}
          role="tabpanel"
          id={`${base}-panneau-${i}`}
          aria-labelledby={`${base}-onglet-${i}`}
          hidden={actif !== i}
          className="mt-4"
        >
          <dl className="divide-y divide-line-faint border-y border-line-faint">
            {lignes.map((ligne) => {
              const v = ligne.valeurs[i];
              return (
                <div key={ligne.fonction} className="flex items-center justify-between gap-4 py-3">
                  <dt className={cn("text-small", v === false ? "text-mute" : "text-mist")}>{ligne.fonction}</dt>
                  <dd className="shrink-0 text-right">
                    {v === true ? (
                      <>
                        <Check aria-hidden="true" className="size-[1.15rem] text-link" strokeWidth={2.25} />
                        <span className="sr-only">Inclus</span>
                      </>
                    ) : v === false ? (
                      <>
                        <span aria-hidden="true" className="text-mute">
                          —
                        </span>
                        <span className="sr-only">Non inclus</span>
                      </>
                    ) : (
                      <span className="text-small font-semibold whitespace-nowrap text-bone">{v}</span>
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      ))}
    </div>
  );
}
