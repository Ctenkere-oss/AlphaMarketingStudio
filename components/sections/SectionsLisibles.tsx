import Link from "next/link";
import {
  AlertTriangle,
  BarChart3,
  CalendarCheck,
  Check,
  Clock,
  Layers,
  MessageCircle,
  PackageCheck,
  PiggyBank,
  Smartphone,
  Sparkles,
  Video,
  Wrench,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import type { ServiceSection } from "@/content/services";
import { slugify } from "@/lib/slug";
import type { Langue } from "@/lib/langue";

/**
 * Texte long des pages de service, rendu pour être survolé : chaque
 * section montre une icône, son titre et sa phrase clé ; le reste se
 * déplie avec « Lire la suite ». Tout le texte reste dans le HTML
 * (balise <details>), donc lisible par Google et sans JavaScript.
 */

const reperes: [RegExp, LucideIcon][] = [
  [/ne va pas|wrong|problème|problem/i, AlertTriangle],
  [/ne promett|won't promise|ce que ce n'est pas|what it isn't|isn't/i, XCircle],
  [/budget|minimum|coût|cost|prix|price/i, PiggyBank],
  [/entretien|maintenance|covers/i, Wrench],
  [/rapport|report|voyez|see each|mesure/i, BarChart3],
  [/structure|compte|account/i, Layers],
  [/contenu de vos|content of your|ad content|vidéo|video/i, Video],
  [/questions/i, MessageCircle],
  [/jours|days|délai/i, Clock],
  [/obtenez|you get|livr|deliver/i, PackageCheck],
  [/constance|consistent|publié|posted|calendrier/i, CalendarCheck],
  [/instagram|tiktok|facebook/i, Smartphone],
];

function iconePour(titre: string): LucideIcon {
  return reperes.find(([re]) => re.test(titre))?.[1] ?? Sparkles;
}

/** Coupe après la première phrase (point, point d'exclamation ou d'interrogation suivi d'une majuscule). */
function premierePhrase(texte: string): [string, string] {
  const m = texte.match(/^(.+?[.!?»])\s+(?=[A-ZÀ-ÝÉ«"“])/);
  if (!m || m[1].length < 40) return [texte, ""];
  return [m[1], texte.slice(m[0].length)];
}

function Plus({ langue, children }: { langue: Langue; children: React.ReactNode }) {
  return (
    <details className="group mt-3">
      <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-small font-semibold text-link [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">{langue === "en" ? "Read more" : "Lire la suite"}</span>
        <span className="hidden group-open:inline">{langue === "en" ? "Show less" : "Réduire"}</span>
        <span aria-hidden="true" className="motion-safe:transition-transform group-open:rotate-180">
          ▾
        </span>
      </summary>
      <div className="prose-ams mt-4 text-body">{children}</div>
    </details>
  );
}

export function SectionsLisibles({
  intro,
  sections,
  langue = "fr",
}: {
  intro: string[];
  sections: ServiceSection[];
  langue?: Langue;
}) {
  const [introTete, ...introReste] = intro;
  return (
    <div className="max-w-read">
      {introTete ? <p className="text-lead text-mist">{introTete}</p> : null}
      {introReste.length ? (
        <Plus langue={langue}>
          {introReste.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Plus>
      ) : null}

      <div className="mt-12 divide-y divide-line border-y border-line">
        {sections.map((section) => {
          const Icone = iconePour(section.heading);
          const [premier, ...autres] = section.paragraphs ?? [];
          const [phrase, suite] = premier ? premierePhrase(premier) : ["", ""];
          const reste = [suite, ...autres].filter(Boolean);
          const aSuite = reste.length > 0;
          return (
            <section key={section.heading} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-5 py-8">
              <span
                aria-hidden="true"
                className="grid size-11 place-items-center rounded-xl border border-indigo/35 bg-indigo/10 text-link"
              >
                <Icone className="size-5" strokeWidth={1.75} />
              </span>
              <div>
                <h2
                  id={slugify(section.heading)}
                  className="scroll-mt-24 font-display text-subtitle font-bold leading-snug text-bone"
                >
                  {section.heading}
                </h2>
                {phrase ? <p className="mt-2 text-body text-mist">{phrase}</p> : null}

                {section.list ? (
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {section.list.map((item, i) => (
                      <li
                        key={item.text}
                        className="flex items-start gap-3 rounded-card border border-line bg-ink-raised px-4 py-3 text-small text-mist"
                      >
                        {section.ordered ? (
                          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-indigo/15 text-micro font-bold text-link">
                            {i + 1}
                          </span>
                        ) : (
                          <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-link" strokeWidth={2.25} />
                        )}
                        <span>
                          {item.term ? (
                            <strong className="font-semibold text-bone">
                              {item.term}
                              {langue === "en" ? ": " : " : "}
                            </strong>
                          ) : null}
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {aSuite ? (
                  <Plus langue={langue}>
                    {reste.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </Plus>
                ) : null}
                {section.link ? (
                  <p className="mt-3 text-small text-mist">
                    {section.link.before ? <>{section.link.before} </> : null}
                    <Link href={section.link.href} className="font-semibold text-link underline underline-offset-4">
                      {section.link.label}
                    </Link>
                  </p>
                ) : null}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

/** Un texte court : sa première phrase visible, le reste dépliable. */
export function TexteDepliable({
  texte,
  langue = "fr",
  className,
}: {
  texte: string;
  langue?: Langue;
  className?: string;
}) {
  const [phrase, suite] = premierePhrase(texte);
  return (
    <div className={className}>
      <p>{phrase}</p>
      {suite ? (
        <details className="group mt-2">
          <summary className="cursor-pointer list-none font-semibold text-link [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">{langue === "en" ? "Read more ▾" : "Lire la suite ▾"}</span>
            <span className="hidden group-open:inline">{langue === "en" ? "Show less ▴" : "Réduire ▴"}</span>
          </summary>
          <p className="mt-2">{suite}</p>
        </details>
      ) : null}
    </div>
  );
}
