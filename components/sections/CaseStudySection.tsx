import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { barryAvocat } from "@/content/realisations";
import { caseStudy } from "@/content/home";

/**
 * Étude de cas : la campagne Loi C-12 de Barry Avocat.
 *
 * Les chiffres viennent du bilan de campagne remis au client (voir
 * content/home.ts). Les deux vignettes sont des publications réellement
 * faites pour le cabinet ; leur définition native plafonne à 308 px,
 * d'où leur largeur maximale de 300 px.
 */
const visuels = [
  { src: "/images/creas/crea-4.webp", alt: "Vidéo produite pour le cabinet, habillage de marque du client" },
  { src: "/images/creas/crea-7.webp", alt: "Publication soulignant un an de collaboration avec le cabinet" },
];

const coutMax = Math.max(...caseStudy.evolution.map((s) => s.cout));
const dollars = (n: number) => `${n.toLocaleString("fr-CA", { minimumFractionDigits: 2 })}\u00A0$`;

export function CaseStudySection() {
  return (
    <section id="etude-de-cas" className="border-y border-line-faint bg-ink-sunken py-section">
      <Container>
        <div className="grid-12 gap-y-shelf">
          <div className="col-span-12 lg:col-span-5">
            <p className="flex items-center gap-3 text-small text-mute">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              {caseStudy.eyebrow} · Publicité Meta
            </p>
            <h2 className="mt-6 text-display-2 text-bone">{caseStudy.title}</h2>
            <p className="mt-6 font-display text-display-3 text-link">{caseStudy.client}</p>
            <p className="mt-3 text-small text-mist">
              <TextLink href={barryAvocat.url}>
                {barryAvocat.domaine}
                <span aria-hidden="true">&nbsp;↗</span>
                <span className="sr-only"> (s&apos;ouvre dans un nouvel onglet)</span>
              </TextLink>{" "}
              — site conçu et mis en ligne par le studio.
            </p>
            <p className="mt-6 max-w-read text-mist">{caseStudy.context}</p>

            {/* Les quatre chiffres qui résument la campagne. */}
            <dl className="mt-shelf grid grid-cols-2 gap-px overflow-hidden rounded-frame border border-line bg-line">
              {caseStudy.chiffres.map((c) => (
                <div key={c.libelle} className="bg-ink-raised p-5 sm:p-6">
                  <dt className="sr-only">{c.libelle}</dt>
                  <dd>
                    <span className="text-gradient block font-display text-[clamp(2rem,1.6rem+1.6vw,2.8rem)] leading-none font-bold whitespace-nowrap">
                      {c.valeur}
                    </span>
                    <span aria-hidden="true" className="mt-3 block text-small text-mist">
                      {c.libelle}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-small text-mute">{caseStudy.budget}</p>

            <div className="mt-shelf flex gap-gap">
              {visuels.map((v) => (
                <Image
                  key={v.src}
                  src={v.src}
                  alt={v.alt}
                  width={462}
                  height={616}
                  sizes="(min-width: 1024px) 300px, 45vw"
                  data-media
                  className="w-full min-w-0 max-w-[300px] flex-1 rounded-card border border-line object-cover"
                />
              ))}
            </div>
            <p className="mt-5 max-w-read border-l-2 border-line-strong pl-5 text-small text-mute">
              {caseStudy.contenu}
            </p>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h3 className="text-small font-semibold text-bone">{caseStudy.qualiteTitre}</h3>
            <dl className="mt-6 space-y-px overflow-hidden rounded-card border border-line bg-line">
              {caseStudy.qualite.map((q) => (
                <div key={q.libelle} className="flex items-baseline gap-5 bg-ink-raised px-5 py-4">
                  <dt className="sr-only">{q.libelle}</dt>
                  <dd className="flex items-baseline gap-5">
                    <span className="w-[4.5rem] shrink-0 font-display text-subtitle font-bold whitespace-nowrap text-bone">
                      {q.valeur}
                    </span>
                    <span aria-hidden="true" className="text-small text-mist">
                      {q.libelle}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-shelf text-small font-semibold text-bone">{caseStudy.evolutionTitre}</h3>
            <ol className="mt-6 space-y-4">
              {caseStudy.evolution.map((s, i) => {
                const derniere = i === caseStudy.evolution.length - 1;
                return (
                  <li key={s.periode} className="grid grid-cols-[7.5rem_minmax(0,1fr)_4.75rem] items-center gap-4">
                    <span className="text-small text-mist">
                      {s.periode}
                      <span className="block text-micro text-mute">
                        {s.demandes} demandes
                      </span>
                    </span>
                    <span aria-hidden="true" className="h-2.5 overflow-hidden rounded-full bg-line">
                      <span
                        className={derniere ? "block h-full rounded-full bg-accent" : "block h-full rounded-full bg-line-strong"}
                        style={{ width: `${(s.cout / coutMax) * 100}%` }}
                      />
                    </span>
                    <span className={derniere ? "text-right font-display text-subtitle font-bold whitespace-nowrap text-link" : "text-right text-small font-semibold whitespace-nowrap text-bone"}>
                      {dollars(s.cout)}
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-5 max-w-read text-small text-mist">{caseStudy.evolutionNote}</p>

            <h3 className="mt-shelf text-small font-semibold text-bone">Ce qui a été fait</h3>
            <ul className="mt-6 space-y-4 border-t border-line pt-6">
              {caseStudy.work.map((item) => (
                <li key={item} className="relative max-w-read pl-6 text-mist">
                  <span
                    aria-hidden="true"
                    className="absolute top-[0.65em] left-0 size-1.5 rounded-full bg-accent"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-read text-micro text-mute">{caseStudy.source}</p>

            <ButtonLink href="/reservation" variant="secondary" className="mt-shelf">
              Discuter d&apos;une campagne semblable
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
