"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Recherche dans le site : un bouton loupe dans l'en-tête ouvre une boîte de
 * recherche (aussi avec Ctrl/⌘ + K ou « / »). L'index public/recherche.json
 * est construit au build (scripts/build-search-index.mjs) et chargé une seule
 * fois, à la première ouverture. Tout se passe dans le navigateur.
 */

type Page = { u: string; t: string; d: string; h: string[]; x: string };
type PagePrete = Page & { nt: string; nd: string; nh: string; nx: string };

const libelles = {
  fr: {
    bouton: "Rechercher dans le site",
    champ: "Rechercher une page, un service, un mot-clé…",
    fermer: "Fermer la recherche",
    chargement: "Chargement…",
    erreur: "La recherche n'est pas disponible pour le moment.",
    aucun: (q: string) => `Aucun résultat pour « ${q} ».`,
    aide: "Essayez un autre mot, ou écrivez-nous :",
    contact: "page Contact",
    suggestions: "Suggestions",
    resultats: (n: number) => (n > 1 ? `${n} résultats` : "1 résultat"),
    mots: ["prix", "site web", "publicité Meta", "ALFA", "FLAIR", "budget"],
    raccourci: "Entrée pour ouvrir · Échap pour fermer",
  },
  en: {
    bouton: "Search the site",
    champ: "Search for a page, a service, a keyword…",
    fermer: "Close search",
    chargement: "Loading…",
    erreur: "Search isn't available right now.",
    aucun: (q: string) => `No results for “${q}”.`,
    aide: "Try another word, or write to us:",
    contact: "Contact page",
    suggestions: "Suggestions",
    resultats: (n: number) => (n > 1 ? `${n} results` : "1 result"),
    mots: ["pricing", "website", "Meta ads", "video", "budget", "about"],
    raccourci: "Enter to open · Esc to close",
  },
};

/** Minuscules, sans accents : « Création » et « creation » se trouvent. */
const normaliser = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

let cache: Promise<PagePrete[]> | null = null;
function chargerIndex() {
  cache ??= fetch("/recherche.json")
    .then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json() as Promise<Page[]>;
    })
    .then((pages) =>
      pages.map((p) => ({
        ...p,
        nt: normaliser(p.t),
        nd: normaliser(p.d),
        nh: normaliser(p.h.join(" · ")),
        nx: normaliser(p.x),
      })),
    )
    .catch((e) => {
      cache = null;
      throw e;
    });
  return cache;
}

function compter(texte: string, mot: string, max: number) {
  let n = 0;
  let i = texte.indexOf(mot);
  while (i !== -1 && n < max) {
    n++;
    i = texte.indexOf(mot, i + mot.length);
  }
  return n;
}

function chercher(pages: PagePrete[], requete: string) {
  const phrase = normaliser(requete).trim();
  const mots = [...new Set(phrase.split(/[^a-z0-9$]+/).filter((m) => m.length >= 2 || /\d/.test(m)))];
  if (mots.length === 0) return [];
  return pages
    .map((p) => {
      let score = 0;
      let manquants = 0;
      for (const m of mots) {
        const s =
          (p.nt.includes(m) ? 12 : 0) +
          (p.nh.includes(m) ? 6 : 0) +
          (p.nd.includes(m) ? 4 : 0) +
          compter(p.nx, m, 6);
        if (s === 0) manquants++;
        score += s;
      }
      if (mots.length > 1 && phrase.length > 3) {
        if (p.nt.includes(phrase)) score += 15;
        else if (p.nh.includes(phrase) || p.nx.includes(phrase)) score += 6;
      }
      return { p, score, manquants };
    })
    .filter((r) => r.score > 0 && r.manquants === 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map(({ p }) => ({ page: p, extrait: extrait(p, phrase, mots) }));
}

/** Un passage du texte autour du premier mot trouvé (la description sinon). */
function extrait(p: PagePrete, phrase: string, mots: string[]) {
  const cibles = [phrase, ...mots];
  for (const c of cibles) {
    const i = p.nx.indexOf(c);
    if (i === -1) continue;
    const debut = Math.max(0, p.x.lastIndexOf(" ", Math.max(0, i - 60)) + 1);
    const fin = Math.min(p.x.length, i + 120);
    const coupe = p.x.indexOf(" ", fin);
    const bout = p.x.slice(debut, coupe === -1 ? p.x.length : coupe);
    return `${debut > 0 ? "… " : ""}${bout}${coupe !== -1 && coupe < p.x.length ? " …" : ""}`;
  }
  return p.d;
}

/** Met en évidence les mots cherchés dans un texte affiché. */
function Surligne({ texte, mots }: { texte: string; mots: string[] }) {
  if (mots.length === 0) return <>{texte}</>;
  const n = normaliser(texte);
  const marques: [number, number][] = [];
  for (const m of mots) {
    let i = n.indexOf(m);
    while (i !== -1) {
      marques.push([i, i + m.length]);
      i = n.indexOf(m, i + m.length);
    }
  }
  if (marques.length === 0) return <>{texte}</>;
  marques.sort((a, b) => a[0] - b[0]);
  const morceaux: React.ReactNode[] = [];
  let pos = 0;
  for (const [a, b] of marques) {
    if (a < pos) continue;
    if (a > pos) morceaux.push(texte.slice(pos, a));
    morceaux.push(
      <mark key={a} className="rounded-sm bg-indigo/30 px-0.5 text-bone">
        {texte.slice(a, b)}
      </mark>,
    );
    pos = b;
  }
  morceaux.push(texte.slice(pos));
  return <>{morceaux}</>;
}

function rubrique(u: string, en: boolean) {
  const c = u.replace(/^\/en(?=\/|$)/, "") || "/";
  if (c.startsWith("/services/")) return en ? "Service" : "Service";
  if (c.startsWith("/blogue/")) return en ? "Article" : "Article";
  if (c === "/") return en ? "Home" : "Accueil";
  return en ? "Page" : "Page";
}

export function Recherche({ en }: { en: boolean }) {
  const t = en ? libelles.en : libelles.fr;
  const router = useRouter();
  const [ouvert, setOuvert] = useState(false);
  const [requete, setRequete] = useState("");
  const [pages, setPages] = useState<PagePrete[] | null>(null);
  const [erreur, setErreur] = useState(false);
  const [actif, setActif] = useState(0);
  const champRef = useRef<HTMLInputElement>(null);
  const boutonRef = useRef<HTMLButtonElement>(null);
  const boiteRef = useRef<HTMLDivElement>(null);
  const idListe = useId();

  const ouvrir = useCallback(() => {
    setOuvert(true);
    setErreur(false);
    chargerIndex().then(setPages, () => setErreur(true));
  }, []);

  const fermer = useCallback(() => {
    setOuvert(false);
    boutonRef.current?.focus();
  }, []);

  // Raccourcis : Ctrl/⌘ + K partout, « / » hors d'un champ de saisie.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const cible = e.target as HTMLElement;
      const saisie = cible.closest("input, textarea, select, [contenteditable='true']");
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        ouvrir();
      } else if (e.key === "/" && !saisie && !ouvert) {
        e.preventDefault();
        ouvrir();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [ouvert, ouvrir]);

  // Boîte ouverte : focus dans le champ, défilement bloqué, Échap et piège à focus.
  useEffect(() => {
    if (!ouvert) return;
    const avant = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    champRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        fermer();
        return;
      }
      if (e.key !== "Tab") return;
      const f = boiteRef.current?.querySelectorAll<HTMLElement>("input, a[href], button:not([disabled])");
      if (!f || f.length === 0) return;
      const premier = f[0];
      const dernier = f[f.length - 1];
      if (e.shiftKey && document.activeElement === premier) {
        e.preventDefault();
        dernier.focus();
      } else if (!e.shiftKey && document.activeElement === dernier) {
        e.preventDefault();
        premier.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = avant;
      document.removeEventListener("keydown", onKey);
    };
  }, [ouvert, fermer]);

  const langue = useMemo(
    () => (pages ?? []).filter((p) => (p.u === "/en" || p.u.startsWith("/en/")) === en),
    [pages, en],
  );
  const resultats = useMemo(() => chercher(langue, requete), [langue, requete]);
  const mots = useMemo(
    () => normaliser(requete).split(/[^a-z0-9$]+/).filter((m) => m.length >= 2 || /\d/.test(m)),
    [requete],
  );

  const aller = (u: string) => {
    setOuvert(false);
    router.push(u);
  };

  const onChampKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (resultats.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActif((a) => (a + 1) % resultats.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActif((a) => (a - 1 + resultats.length) % resultats.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      aller(resultats[Math.min(actif, resultats.length - 1)].page.u);
    }
  };

  return (
    <>
      <button
        ref={boutonRef}
        type="button"
        onClick={ouvrir}
        aria-haspopup="dialog"
        className="grid size-11 place-items-center rounded-control border border-line-strong text-mist
                   transition-colors hover:border-white/25 hover:text-bone"
      >
        <Search size={18} aria-hidden="true" />
        <span className="sr-only">{t.bouton}</span>
      </button>

      {/* Rendue dans <body> : le flou de l'en-tête limiterait une boîte fixe à sa hauteur. */}
      {ouvert ? createPortal(
        <div
          className="fixed inset-0 z-[120] flex items-start justify-center bg-ink/80 px-gutter pt-[max(4rem,10vh)]
                     supports-[backdrop-filter]:backdrop-blur-sm"
          onPointerDown={(e) => {
            if (e.target === e.currentTarget) fermer();
          }}
        >
          <div
            ref={boiteRef}
            role="dialog"
            aria-modal="true"
            aria-label={t.bouton}
            className="flex max-h-[min(36rem,80vh)] w-full max-w-2xl flex-col overflow-hidden rounded-frame border border-line
                       bg-ink-raised shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)]"
          >
            <span aria-hidden="true" className="block h-px shrink-0 bg-accent" />
            <div className="flex shrink-0 items-center gap-3 border-b border-line px-5">
              <Search size={18} aria-hidden="true" className="shrink-0 text-mute" />
              <input
                ref={champRef}
                type="search"
                value={requete}
                onChange={(e) => {
                  setRequete(e.target.value);
                  setActif(0);
                }}
                onKeyDown={onChampKey}
                placeholder={t.champ}
                aria-label={t.champ}
                aria-controls={idListe}
                aria-activedescendant={resultats.length ? `${idListe}-${actif}` : undefined}
                autoComplete="off"
                spellCheck={false}
                enterKeyHint="search"
                className="h-15 min-w-0 flex-1 bg-transparent text-body text-bone placeholder:text-mute
                           focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              <button
                type="button"
                onClick={fermer}
                className="grid size-10 shrink-0 place-items-center rounded-md text-mist transition-colors hover:bg-white/6 hover:text-bone"
              >
                <X size={18} aria-hidden="true" />
                <span className="sr-only">{t.fermer}</span>
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3" aria-live="polite">
              {erreur ? (
                <p className="px-3 py-6 text-small text-mist">{t.erreur}</p>
              ) : !pages ? (
                <p className="px-3 py-6 text-small text-mist">{t.chargement}</p>
              ) : mots.length === 0 ? (
                <div className="px-3 py-4">
                  <p className="text-micro text-mute">{t.suggestions}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {t.mots.map((m) => (
                      <li key={m}>
                        <button
                          type="button"
                          onClick={() => {
                            setRequete(m);
                            setActif(0);
                            champRef.current?.focus();
                          }}
                          className="min-h-10 rounded-full border border-line-strong px-4 text-small text-mist transition-colors
                                     hover:border-white/25 hover:text-bone"
                        >
                          {m}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : resultats.length === 0 ? (
                <div className="px-3 py-6 text-small text-mist">
                  <p className="text-bone">{t.aucun(requete.trim())}</p>
                  <p className="mt-2">
                    {t.aide}{" "}
                    <Link
                      href={en ? "/en/contact" : "/contact"}
                      onClick={() => setOuvert(false)}
                      className="font-semibold text-link underline underline-offset-4"
                    >
                      {t.contact}
                    </Link>
                  </p>
                </div>
              ) : (
                <>
                  <p className="sr-only">{t.resultats(resultats.length)}</p>
                  <ul id={idListe} role="listbox" aria-label={t.resultats(resultats.length)}>
                    {resultats.map(({ page, extrait: passage }, i) => (
                      <li key={page.u} id={`${idListe}-${i}`} role="option" aria-selected={i === actif}>
                        <Link
                          href={page.u}
                          onClick={() => setOuvert(false)}
                          onMouseEnter={() => setActif(i)}
                          className={cn(
                            "block rounded-md px-3 py-3 transition-colors",
                            i === actif ? "bg-white/6" : "hover:bg-white/4",
                          )}
                        >
                          <span className="flex items-baseline justify-between gap-3">
                            <span className="font-semibold text-bone">
                              <Surligne texte={page.t} mots={mots} />
                            </span>
                            <span className="shrink-0 text-micro text-mute">{rubrique(page.u, en)}</span>
                          </span>
                          <span className="mt-1 line-clamp-2 block text-small text-mist">
                            <Surligne texte={passage} mots={mots} />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <p className="hidden shrink-0 border-t border-line px-5 py-2.5 text-micro text-mute sm:block">{t.raccourci}</p>
          </div>
        </div>,
        document.body,
      ) : null}
    </>
  );
}
