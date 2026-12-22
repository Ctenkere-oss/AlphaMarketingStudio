import Link from "next/link";
import type { Service } from "@/content/services";

/**
 * Bloc de la page pilier. Le service phare reçoit un panneau plein
 * cadre ; les autres, une composition plus sobre sur la même grille.
 * Même information, poids visuel différent — c'est le classement
 * commercial qui décide, pas une envie de symétrie.
 */
export function ServiceBlock({ service, featured }: { service: Service; featured?: boolean }) {
  return (
    <article
      id={service.slug}
      data-reveal
      className={
        featured
          ? "surface relative scroll-mt-28 overflow-hidden rounded-frame p-6 sm:p-9 lg:p-11"
          : "scroll-mt-28 border-t border-line pt-10"
      }
    >
      <ServiceMark name={service.slug} />
      {featured ? <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent" /> : null}

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-14">
        <div className={featured ? "" : "lg:sticky lg:top-28 lg:self-start"}>
          <div className="flex flex-wrap items-center gap-3">
            <h3
              className={
                featured
                  ? "font-display text-[clamp(1.6rem,1.25rem+1.4vw,2.2rem)] leading-tight font-bold tracking-tight text-bone"
                  : "font-display text-title font-bold text-bone"
              }
            >
              {service.nav}
            </h3>
            {featured ? (
              <span className="rounded-full border border-indigo/45 bg-indigo/12 px-2.5 py-1 text-micro font-semibold text-link">
                Produit principal
              </span>
            ) : null}
          </div>

          <p className="mt-4 max-w-md text-lead text-mist">{service.promise}</p>

          <dl className="mt-7 space-y-4 border-t border-line pt-6">
            <div>
              <dt className="text-micro text-mute">Pour qui</dt>
              <dd className="mt-1 max-w-md text-small text-mist">{service.forWhom}</dd>
            </div>
            <div>
              <dt className="text-micro text-mute">Prix</dt>
              <dd className="mt-1 text-small text-bone">{service.price}</dd>
            </div>
          </dl>

          <Link
            href={`/services/${service.slug}`}
            className="mt-5 inline-flex min-h-11 items-center text-small font-semibold text-link
                       underline decoration-link/40 underline-offset-4 transition-colors
                       hover:decoration-link"
          >
            Page complète : {service.nav}
          </Link>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <h4 className="text-small font-semibold text-bone">Ce que nous livrons</h4>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 sm:gap-x-8">
              {service.deliverables.map((item) => (
                <li key={item} className="relative pl-5 text-small text-mist">
                  <span
                    aria-hidden="true"
                    className="absolute top-[0.62em] left-0 size-1.5 rounded-full bg-accent"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-small font-semibold text-bone">Comment on mesure</h4>
            <ul className="mt-4 space-y-2.5">
              {service.measure.map((item) => (
                <li key={item} className="relative pl-5 text-small text-mist">
                  <span
                    aria-hidden="true"
                    className="absolute top-[0.62em] left-0 size-1.5 rounded-full bg-accent"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-small font-semibold text-mute">Ce que ça ne couvre pas</h4>
            <ul className="mt-4 space-y-2.5">
              {service.excluded.map((item) => (
                <li key={item} className="relative pl-5 text-small text-mute">
                  <span
                    aria-hidden="true"
                    className="absolute top-[0.72em] left-0 h-px w-2.5 bg-line-strong"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}

const marks = {
  meta: "M4 10h7l9-5v14l-9-5H4z M7 14l2 6h3l-2-6 M16 8v8",
  web: "M3 4h18v16H3z M3 9h18 M6 6.5h.1m3 0h.1 M7 13h5m-5 3h9",
  social: "M3 4h18v13H11l-5 4v-4H3z M8 10h.1m4 0h.1m4 0h.1",
  video: "M2 6h13v12H2z M15 10l7-4v12l-7-4z M7 10l3 2-3 2z",
  local: "M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12z M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  alfa: "M21 12a9 9 0 1 1-9-9 M17 12a5 5 0 1 1-5-5 M12 12l9-9m-4 0v4h4",
  flair: "M3 14v-3a9 9 0 0 1 18 0v5q0 5-8 5 M3 11h4v7H3z M17 11h4v7h-4z",
  jess: "M3 5h18v12H3z M3 5l9 7 9-7 M17 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M17 16.5V18h1.2",
};

export function ServiceMark({ name }: { name: string }) {
  const key = /alfa/i.test(name) ? "alfa" : /flair/i.test(name) ? "flair" : /jess/i.test(name) ? "jess"
    : /seo|local/i.test(name) ? "local" : /site|web/i.test(name) ? "web"
    : /video|vidéo|tournage/i.test(name) ? "video" : /social|reseaux|réseaux/i.test(name) ? "social" : "meta";
  return (
    <span aria-hidden="true" className="mb-5 inline-grid size-16 place-items-center rounded-2xl border border-[#aab4ff]/20 bg-[#4f63ff]/15 text-[#aab4ff] motion-safe:transition-transform motion-safe:group-hover:-translate-y-1">
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d={marks[key]} />
      </svg>
    </span>
  );
}
