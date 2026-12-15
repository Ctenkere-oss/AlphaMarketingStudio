"use client";

import { useId, useRef, useState } from "react";
import { prix as prixFr, type Grille } from "@/content/tarifs";
import { price, type Langue } from "@/lib/langue";
import { cn } from "@/lib/cn";

/**
 * Grille de prix d'un service.
 *
 * À partir de `md` : un tableau, une ligne par forfait. En dessous : des
 * onglets, un par forfait, chacun montrant ses prix colonne par colonne.
 * Aucun défilement horizontal à 375 px. Les deux vues sont dans le HTML ;
 * celle qui ne s'affiche pas est en `display: none`, donc ignorée aussi
 * par les lecteurs d'écran.
 */

const badgeClasse =
  "rounded-full border border-indigo/45 bg-indigo/12 px-2.5 py-1 text-micro font-semibold text-link";

export function GrilleTarifs({
  grille,
  unite,
  langue = "fr",
}: {
  grille: Grille;
  unite?: string;
  langue?: Langue;
}) {
  const prix = langue === "en" ? price : prixFr;
  const base = useId();
  const [actif, setActif] = useState(0);
  const onglets = useRef<(HTMLButtonElement | null)[]>([]);
  const n = grille.lignes.length;

  // Flèches, Début et Fin : le motif d'onglets recommandé par l'ARIA APG.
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
    <div className="rounded-frame border border-line bg-ink-raised/60">
      {/* ---- Grand écran : tableau ---- */}
      <table className="hidden w-full border-collapse text-left md:table">
        <caption className="sr-only">{grille.legende}</caption>
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="px-5 py-4 text-micro font-semibold text-mute">
              {grille.entete}
            </th>
            {grille.colonnes.map((c) => (
              <th key={c} scope="col" className="px-4 py-4 text-right text-micro font-semibold text-mute">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {grille.lignes.map((ligne) => (
            <tr
              key={ligne.nom}
              className={cn("border-b border-line-faint last:border-0", ligne.badge && "bg-indigo/10")}
            >
              <th scope="row" className="px-5 py-4 align-middle text-small font-semibold text-bone">
                <span className="flex flex-wrap items-center gap-2">
                  {ligne.nom}
                  {ligne.badge ? <span className={badgeClasse}>{ligne.badge}</span> : null}
                </span>
              </th>
              {ligne.prix.map((p, i) => (
                <td key={grille.colonnes[i]} className="px-4 py-4 text-right align-middle whitespace-nowrap">
                  <span className="font-display text-subtitle font-bold text-bone">{prix(p)}</span>
                  {ligne.suffixe ? <span className="text-micro text-mist">{ligne.suffixe}</span> : null}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* ---- Petit écran : onglets, un par forfait ---- */}
      <div className="p-4 md:hidden">
        <div role="tablist" aria-label={grille.legende} className="flex flex-wrap gap-2">
          {grille.lignes.map((ligne, i) => (
            <button
              key={ligne.nom}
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
                "min-h-11 rounded-full border px-4 text-small font-semibold transition-colors",
                actif === i
                  ? "border-indigo/60 bg-indigo/20 text-bone"
                  : "border-line-strong text-mist hover:text-bone",
              )}
            >
              {ligne.court}
            </button>
          ))}
        </div>

        {grille.lignes.map((ligne, i) => (
          <div
            key={ligne.nom}
            role="tabpanel"
            id={`${base}-panneau-${i}`}
            aria-labelledby={`${base}-onglet-${i}`}
            hidden={actif !== i}
            className="mt-4"
          >
            <p className="flex flex-wrap items-center gap-2 text-small font-semibold text-bone">
              {ligne.nom}
              {ligne.badge ? <span className={badgeClasse}>{ligne.badge}</span> : null}
            </p>
            {unite ? <p className="mt-1 text-micro text-mute">{unite}</p> : null}
            <dl className="mt-3 divide-y divide-line-faint border-y border-line-faint">
              {ligne.prix.map((p, j) => (
                <div key={grille.colonnes[j]} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-small text-mist">{grille.colonnes[j]}</dt>
                  <dd className="shrink-0 text-right whitespace-nowrap">
                    <span className="font-display text-subtitle font-bold text-bone">{prix(p)}</span>
                    {ligne.suffixe ? <span className="text-micro text-mist">{ligne.suffixe}</span> : null}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
