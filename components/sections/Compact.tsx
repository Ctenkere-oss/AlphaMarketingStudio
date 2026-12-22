import Link from "next/link";
import { ServiceMark } from "@/components/sections/ServiceBlock";
import { accueil } from "@/content/accueil";
import type { Langue } from "@/lib/langue";
import { cn } from "@/lib/cn";

/**
 * Blocs courts de l'accueil, partagés par le français et l'anglais.
 */

/** Grille de services : une icône, un nom, une ligne et un prix par carte. */
export function GrilleServices({ langue = "fr" }: { langue?: Langue }) {
  const t = accueil[langue];
  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {t.services.map((s) => (
        // Le produit principal occupe toute la largeur : les autres cartes
        // remplissent ensuite les rangées sans case vide.
        <li key={s.href} data-reveal className={"badge" in s && s.badge ? "sm:col-span-2 lg:col-span-3" : undefined}>
          <Link
            href={s.href}
            className={cn(
              "group flex h-full flex-col rounded-card border p-6 motion-safe:transition-colors hover:border-indigo/60",
              "badge" in s && s.badge ? "border-indigo/45 bg-indigo/10" : "border-line bg-ink-raised",
            )}
          >
            <ServiceMark name={s.mark} />
            <span className="flex flex-wrap items-center gap-2">
              <span className="font-display text-subtitle font-bold text-bone">{s.nom}</span>
              {"badge" in s && s.badge ? (
                <span className="rounded-full border border-indigo/45 bg-indigo/12 px-2.5 py-1 text-micro font-semibold text-link">
                  {s.badge}
                </span>
              ) : null}
            </span>
            <span className="mt-2 flex-1 text-small text-mist">{s.ligne}</span>
            <span className="mt-5 flex items-center justify-between border-t border-line pt-4 text-small">
              <span className="font-semibold text-bone">{s.prix}</span>
              <span aria-hidden="true" className="text-link motion-safe:transition-transform motion-safe:group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const icones = {
  personne: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4 3.6-6 8-6s8 2 8 6",
  bouclier: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4",
  rapport: "M6 3h9l4 4v14H6z M14 3v5h5 M9 17v-3 M12 17v-5 M15 17v-2",
};

/** Trois points avec icône, à la place de deux paragraphes. */
export function PointsIcones({ langue = "fr" }: { langue?: Langue }) {
  const t = accueil[langue];
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-3">
      {t.sansIntermediaire.map((p) => (
        <li key={p.texte} className="flex items-start gap-4 rounded-card border border-line bg-ink-raised p-5">
          <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#aab4ff]/20 bg-[#4f63ff]/15 text-[#aab4ff]">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d={icones[p.icone]} />
            </svg>
          </span>
          <span className="text-small text-mist">{p.texte}</span>
        </li>
      ))}
    </ul>
  );
}
