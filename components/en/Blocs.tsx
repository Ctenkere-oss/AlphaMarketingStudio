import Image from "next/image";
import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { GrilleTarifs } from "@/components/tarifs/GrilleTarifs";
import { barryAvocat } from "@/content/realisations";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { price } from "@/lib/langue";
import {
  aboutShortEn,
  agentsEn,
  caseStudyEn,
  faqSectionEn,
  faqsEn,
  heroEn,
  mainServiceEn,
  methodEn,
  problemEn,
  sectorsEn,
  serviceCardMetaEn,
  servicesPageEn,
  supportServicesEn,
  tarifsMetaEn,
  tarifsReseauxEn,
  tarifsTournageEn,
  taxNote,
  websiteOfferEn,
  type ServiceEn,
} from "@/content/en";

/*
 * Sections de la version anglaise. Même mise en page et mêmes jetons que
 * les sections françaises (components/sections) ; seul le texte change.
 * Les sections françaises restent intactes.
 */

const Puce = () => (
  <span aria-hidden="true" className="absolute top-[0.62em] left-0 size-1.5 rounded-full bg-accent" />
);

// ---------------------------------------------------------------------------
// Accueil
// ---------------------------------------------------------------------------

export function HeroEn() {
  return (
    <section className="relative isolate overflow-hidden pt-shelf pb-section">
      <div className="backdrop-halo" aria-hidden="true" />
      <div className="backdrop-grid" aria-hidden="true" />
      <Container className="relative z-10">
        <div className="grid-12">
          <h1 className="col-span-12 text-display-1 text-bone lg:col-span-11">{heroEn.h1}</h1>
          <p className="col-span-12 mt-shelf text-lead text-mist md:col-span-8 lg:col-span-5 lg:col-start-2">
            {heroEn.lead}
          </p>
          <div className="col-span-12 mt-10 flex flex-col gap-5 sm:flex-row sm:items-center lg:col-span-10 lg:col-start-2">
            <ButtonLink href={heroEn.ctaPrimary.href} size="lg">
              {heroEn.ctaPrimary.label}
            </ButtonLink>
            <ButtonLink href={heroEn.ctaSecondary.href} size="lg" variant="secondary">
              {heroEn.ctaSecondary.label}
            </ButtonLink>
          </div>
        </div>
      </Container>
      <Container className="relative z-10 mt-shelf">
        <ul className="grid-12 border-t border-line pt-6">
          {heroEn.assurances.map((item) => (
            <li key={item} className="col-span-12 py-2 text-title text-mist sm:col-span-4">
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function TestBoardEn() {
  return (
    <Container as="section" className="py-section">
      <div className="grid-12">
        <div className="col-span-12 lg:col-span-3">
          <p className="flex items-center gap-3 text-small text-mute">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            {heroEn.testsTitle}
          </p>
          <p className="mt-6 max-w-read text-lead text-mist">{heroEn.testsCaption}</p>
        </div>
        <ul className="col-span-12 mt-shelf grid grid-cols-2 gap-gap lg:col-span-8 lg:col-start-5 lg:mt-0 lg:grid-cols-3">
          {heroEn.tests.map((crea, i) => {
            const active = crea.state === "Active";
            return (
              <li
                key={crea.angle}
                className={[
                  "flex aspect-4/5 flex-col justify-between rounded-card border p-5",
                  i % 3 === 1 ? "lg:translate-y-10" : "",
                  i % 3 === 2 ? "lg:-translate-y-6" : "",
                  active ? "border-indigo/70 bg-ink-panel ring-1 ring-indigo/30" : "border-line bg-ink-raised",
                ].join(" ")}
              >
                <span className="text-micro text-mute">{crea.format}</span>
                <span
                  className={[
                    "font-display text-title leading-tight tracking-tight",
                    active ? "text-bone" : "text-mute",
                  ].join(" ")}
                >
                  {crea.angle}
                </span>
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={["size-1.5 rounded-full", active ? "bg-accent" : "bg-line-strong"].join(" ")}
                  />
                  <span className={active ? "text-micro font-semibold text-link" : "text-micro text-mute"}>
                    {crea.state}
                  </span>
                </span>
                {active ? <span className="text-micro leading-tight text-mute">{heroEn.winnerNote}</span> : null}
              </li>
            );
          })}
        </ul>
      </div>
    </Container>
  );
}

export function MarqueeEn() {
  const items = [
    mainServiceEn.nav,
    ...supportServicesEn.map((s) => s.nav),
    ...agentsEn.agents.map((a) => `${a.nom}, AI agent`),
    ...sectorsEn,
  ];
  return (
    <section aria-label="Who we work with" className="overflow-hidden border-y border-line bg-ink-sunken py-shelf">
      <ul data-marquee-track className="flex w-max items-center gap-10">
        {[...items, ...items].map((item, i) => (
          <li key={`${item}-${i}`} className="flex items-center gap-10" aria-hidden={i >= items.length}>
            <span className="font-display text-display-3 whitespace-nowrap text-mute">{item}</span>
            <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent opacity-60" />
          </li>
        ))}
      </ul>
    </section>
  );
}

const decalages = ["lg:col-start-1 lg:col-span-9", "lg:col-start-3 lg:col-span-9", "lg:col-start-2 lg:col-span-9"];

export function ProblemEn() {
  return (
    <Container as="section" id="problem" className="py-section">
      <SectionHeading title={problemEn.title} intro={problemEn.intro} />
      <ol className="mt-shelf grid-12 gap-y-shelf">
        {problemEn.items.map((item, i) => (
          <li key={item.quote} data-reveal className={`col-span-12 ${decalages[i]}`}>
            <div className="grid-12 items-start border-t border-line pt-8">
              <blockquote className="col-span-12 font-display text-display-3 text-bone lg:col-span-5">
                <span aria-hidden="true" className="text-gradient">
                  “
                </span>
                {item.quote}
                <span aria-hidden="true" className="text-gradient">
                  ”
                </span>
              </blockquote>
              <p className="col-span-12 mt-6 max-w-read text-mist lg:col-span-6 lg:col-start-7 lg:mt-0">
                {item.diagnosis}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Container>
  );
}

export function AgentCardsEn() {
  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-2">
      {agentsEn.agents.map((agent) => (
        <article
          key={agent.nom}
          className="relative flex flex-col overflow-hidden rounded-frame border border-line bg-ink-raised p-6 sm:p-8"
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent" />
          <h3 className="font-display text-display-3 text-bone">{agent.nom}</h3>
          <p className="mt-1 text-micro text-mute">{agent.acronyme}</p>
          <p className="mt-5 text-mist">{agent.carte}</p>
          <p className="mt-5 font-display text-subtitle font-bold text-bone">{agent.prix}</p>
          <p className="mt-auto pt-6">
            <TextLink href={agent.href} standalone>
              {agentsEn.pageInFrench}
              <span aria-hidden="true">&nbsp;→</span>
            </TextLink>
          </p>
        </article>
      ))}
    </div>
  );
}

const structure = [
  { level: 0, label: "Campaign", detail: "one business goal, budget managed here" },
  { level: 1, label: "Broad audience", detail: "the algorithm searches" },
  { level: 1, label: "Retargeting", detail: "site visitors and video viewers" },
  { level: 2, label: "Ads in testing", detail: "we keep the ones that hold up" },
];

export function ServicesHomeEn() {
  return (
    <Container as="section" id="services" className="py-section">
      <SectionHeading
        title={servicesPageEn.h1}
        intro="Meta advertising is our core service. The four others can be taken alone or with it, and each one makes it more profitable."
      />

      <p className="mt-shelf flex items-center gap-3 text-small text-mute">
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
        {servicesPageEn.mainLabel}
      </p>

      <article data-reveal className="mt-6 overflow-hidden rounded-frame border border-line bg-ink-raised">
        <span aria-hidden="true" className="block h-px w-full bg-accent" />
        <div className="grid-12 gap-y-shelf p-8 sm:p-12 lg:p-16">
          <div className="col-span-12 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-4">
              <h3 className="font-display text-display-2 text-bone">{mainServiceEn.nav}</h3>
              <span className="rounded-pill border border-indigo/45 bg-indigo/12 px-3 py-1.5 text-micro font-semibold text-link">
                {servicesPageEn.badge}
              </span>
            </div>
            <p className="mt-8 max-w-read text-lead text-mist">{mainServiceEn.promise}</p>

            <h4 className="mt-shelf text-small font-semibold text-bone">{servicesPageEn.deliver}</h4>
            <ul className="mt-5 space-y-3">
              {mainServiceEn.deliverables.map((item) => (
                <li key={item} className="relative max-w-read pl-6 text-mist">
                  <span aria-hidden="true" className="absolute top-[0.65em] left-0 size-1.5 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href={`/en/services/${mainServiceEn.slug}`}
              className="mt-shelf inline-flex min-h-11 items-center text-title font-semibold text-link
                         underline decoration-link/40 underline-offset-8"
            >
              How we build an ad account
            </Link>
          </div>

          <div className="col-span-12 rounded-card border border-line bg-ink-panel/70 p-6 lg:col-span-5 lg:col-start-8">
            <p className="text-micro text-mute">The structure we build</p>
            <ul className="mt-5 space-y-2.5">
              {structure.map((node) => (
                <li
                  key={node.label}
                  style={{ marginLeft: `${node.level * 18}px` }}
                  className="relative overflow-hidden rounded-[14px] border border-line bg-ink-raised px-4 py-3"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-0.5 bg-accent"
                    style={{ opacity: 1 - node.level * 0.28 }}
                  />
                  <span className="block text-small font-semibold text-bone">{node.label}</span>
                  <span className="block text-micro text-mute">{node.detail}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-micro text-mute">
              Simple by design: under $1,000 a month, every extra ad set delays the end of the learning phase.
            </p>
          </div>
        </div>
      </article>

      <p className="mt-shelf flex items-center gap-3 text-small text-mute">
        <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
        {servicesPageEn.supportLabel}
      </p>
      <p className="mt-4 max-w-read text-mist">{servicesPageEn.supportIntro}</p>

      <ul className="mt-shelf grid-12 gap-y-gap">
        {supportServicesEn.map((service, i) => (
          <li
            key={service.slug}
            data-reveal
            className={`col-span-12 md:col-span-6 ${i % 2 === 1 ? "lg:translate-y-10" : ""}`}
          >
            <Link
              href={`/en/services/${service.slug}`}
              className="group flex h-full flex-col justify-between rounded-card border border-line bg-ink-raised p-8"
            >
              <div>
                <h3 className="font-display text-display-3 text-bone">{service.nav}</h3>
                <p className="mt-5 text-mist">{service.promise}</p>
              </div>
              <p className="mt-shelf border-t border-line pt-5 text-micro text-mute">
                {serviceCardMetaEn[service.slug]}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-shelf flex items-center gap-3 text-small text-mute lg:mt-[calc(var(--spacing-shelf)+2.5rem)]">
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
        {agentsEn.label}
      </p>
      <p className="mt-4 max-w-read text-mist">{agentsEn.intro}</p>
      <AgentCardsEn />
    </Container>
  );
}

export function MethodEn() {
  return (
    <Container as="section" id="method" data-pin className="py-section">
      <div className="grid-12">
        <SectionHeading title={methodEn.title} intro={methodEn.intro} className="col-span-12 lg:col-span-6" />
      </div>
      <ol data-method-steps className="mt-shelf grid-12 gap-y-shelf">
        {methodEn.steps.map((step, i) => (
          <li key={step.name} data-pin-step className="col-span-12 border-t border-line pt-8 md:col-span-6 lg:col-span-3">
            <div className="flex items-baseline justify-between gap-4">
              <span aria-hidden="true" className="text-gradient font-display text-display-2 leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-micro text-mute">{step.duration}</span>
            </div>
            <h3 className="mt-8 font-display text-display-3 text-bone">{step.name}</h3>
            <p className="mt-5 text-mist">{step.body}</p>
          </li>
        ))}
      </ol>
    </Container>
  );
}

const c = caseStudyEn;
const coutMax = Math.max(...c.evolution.map((s) => s.cout));
const dollars = (n: number) => `$${n.toLocaleString("en-CA", { minimumFractionDigits: 2 })}`;

export function CaseStudyEn() {
  return (
    <section id="case-study" className="border-y border-line-faint bg-ink-sunken py-section">
      <Container>
        <div className="grid-12 gap-y-shelf">
          <div className="col-span-12 lg:col-span-5">
            <p className="flex items-center gap-3 text-small text-mute">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              {c.eyebrow}
            </p>
            <h2 className="mt-6 text-display-2 text-bone">{c.title}</h2>
            <p className="mt-6 font-display text-display-3 text-link">{c.client}</p>
            <p className="mt-3 text-small text-mist">
              <TextLink href={barryAvocat.url}>
                {barryAvocat.domaine}
                <span aria-hidden="true">&nbsp;↗</span>
                <span className="sr-only">{c.newTab}</span>
              </TextLink>{" "}
              {c.siteNote}
            </p>
            <p className="mt-6 max-w-read text-mist">{c.context}</p>

            <dl className="mt-shelf grid grid-cols-2 gap-px overflow-hidden rounded-frame border border-line bg-line">
              {c.chiffres.map((x) => (
                <div key={x.libelle} className="bg-ink-raised p-5 sm:p-6">
                  <dt className="sr-only">{x.libelle}</dt>
                  <dd>
                    <span className="text-gradient block font-display text-[clamp(2rem,1.6rem+1.6vw,2.8rem)] leading-none font-bold whitespace-nowrap">
                      {x.valeur}
                    </span>
                    <span aria-hidden="true" className="mt-3 block text-small text-mist">
                      {x.libelle}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-small text-mute">{c.budget}</p>

            <div className="mt-shelf flex gap-gap">
              {c.visuels.map((v) => (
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
            <p className="mt-5 max-w-read border-l-2 border-line-strong pl-5 text-small text-mute">{c.contenu}</p>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h3 className="text-small font-semibold text-bone">{c.qualiteTitre}</h3>
            <dl className="mt-6 space-y-px overflow-hidden rounded-card border border-line bg-line">
              {c.qualite.map((q) => (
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

            <h3 className="mt-shelf text-small font-semibold text-bone">{c.evolutionTitre}</h3>
            <ol className="mt-6 space-y-4">
              {c.evolution.map((s, i) => {
                const derniere = i === c.evolution.length - 1;
                return (
                  <li key={s.periode} className="grid grid-cols-[7.5rem_minmax(0,1fr)_4.75rem] items-center gap-4">
                    <span className="text-small text-mist">
                      {s.periode}
                      <span className="block text-micro text-mute">
                        {s.demandes} {c.leads}
                      </span>
                    </span>
                    <span aria-hidden="true" className="h-2.5 overflow-hidden rounded-full bg-line">
                      <span
                        className={derniere ? "block h-full rounded-full bg-accent" : "block h-full rounded-full bg-line-strong"}
                        style={{ width: `${(s.cout / coutMax) * 100}%` }}
                      />
                    </span>
                    <span
                      className={
                        derniere
                          ? "text-right font-display text-subtitle font-bold whitespace-nowrap text-link"
                          : "text-right text-small font-semibold whitespace-nowrap text-bone"
                      }
                    >
                      {dollars(s.cout)}
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-5 max-w-read text-small text-mist">{c.evolutionNote}</p>

            <h3 className="mt-shelf text-small font-semibold text-bone">{c.workTitle}</h3>
            <ul className="mt-6 space-y-4 border-t border-line pt-6">
              {c.work.map((item) => (
                <li key={item} className="relative max-w-read pl-6 text-mist">
                  <span aria-hidden="true" className="absolute top-[0.65em] left-0 size-1.5 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-read text-micro text-mute">{c.source}</p>

            <ButtonLink href="/en/book" variant="secondary" className="mt-shelf">
              {c.cta}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function WebsiteOfferEn() {
  return (
    <Container as="section" className="py-section">
      <div className="relative overflow-hidden rounded-frame border border-indigo/40 bg-ink-raised p-8 sm:p-12">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent" />
        <p className="flex items-center gap-3 text-small text-mute">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {websiteOfferEn.label}
        </p>
        <h2 className="mt-6 max-w-3xl text-display-2 text-bone">{websiteOfferEn.title}</h2>
        <p className="mt-6 max-w-2xl text-lead text-mist">{websiteOfferEn.body}</p>
        <ButtonLink href={websiteOfferEn.href} size="lg" className="mt-10">
          {websiteOfferEn.cta}
        </ButtonLink>
        <p className="mt-4 text-micro text-mute">{websiteOfferEn.orderNote}</p>
      </div>
    </Container>
  );
}

export function AboutShortEn() {
  return (
    <Container as="section" id="about" className="py-section">
      <div className="grid-12 items-center gap-y-shelf">
        <div className="col-span-12 sm:col-span-8 lg:col-span-5">
          <div data-parallax className="relative">
            <span aria-hidden="true" className="absolute -inset-3 -z-10 rounded-frame bg-accent opacity-20" />
            <Image
              src={site.founder.photo}
              alt={aboutShortEn.photoAlt}
              width={960}
              height={1200}
              sizes="(min-width: 1024px) 460px, 80vw"
              data-media
              className="w-full rounded-frame border border-line object-cover"
            />
          </div>
        </div>
        <div data-reveal className="col-span-12 lg:col-span-6 lg:col-start-7">
          <h2 className="text-display-2 text-bone">{aboutShortEn.title}</h2>
          {aboutShortEn.body.map((p) => (
            <p key={p} className="mt-6 max-w-read text-lead text-mist">
              {p}
            </p>
          ))}
          <p className="mt-8 text-small text-mute">
            {site.founder.name} — {aboutShortEn.founderTitle}
          </p>
          <ButtonLink href={aboutShortEn.cta.href} variant="secondary" className="mt-shelf">
            {aboutShortEn.cta.label}
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}

export function FaqEn() {
  return (
    <Container as="section" id="faq" className="py-section">
      <div className="grid-12 gap-y-shelf">
        <SectionHeading
          title={faqSectionEn.title}
          intro={faqSectionEn.intro}
          className="col-span-12 lg:col-span-4"
        />
        <div data-reveal className="col-span-12 lg:col-span-7 lg:col-start-6">
          <Accordion
            items={faqsEn.map((faq) => ({
              question: faq.question,
              answer: faq.answer.map((p) => (
                <p key={p} className="mt-0 mb-4 max-w-read last:mb-0">
                  {p}
                </p>
              )),
            }))}
          />
        </div>
      </div>
    </Container>
  );
}

// ---------------------------------------------------------------------------
// Page Services
// ---------------------------------------------------------------------------

export function ServiceBlockEn({ service, featured }: { service: ServiceEn; featured?: boolean }) {
  const t = servicesPageEn;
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
                {t.badge}
              </span>
            ) : null}
          </div>
          <p className="mt-4 max-w-md text-lead text-mist">{service.promise}</p>
          <dl className="mt-7 space-y-4 border-t border-line pt-6">
            <div>
              <dt className="text-micro text-mute">{t.forWhom}</dt>
              <dd className="mt-1 max-w-md text-small text-mist">{service.forWhom}</dd>
            </div>
            <div>
              <dt className="text-micro text-mute">{t.priceLabel}</dt>
              <dd className="mt-1 text-small text-bone">{service.price}</dd>
            </div>
          </dl>
          <Link
            href={`/en/services/${service.slug}`}
            className="mt-5 inline-flex min-h-11 items-center text-small font-semibold text-link
                       underline decoration-link/40 underline-offset-4 transition-colors hover:decoration-link"
          >
            {t.fullPage} {service.nav}
          </Link>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <h4 className="text-small font-semibold text-bone">{t.deliver}</h4>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 sm:gap-x-8">
              {service.deliverables.map((item) => (
                <li key={item} className="relative pl-5 text-small text-mist">
                  <Puce />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-small font-semibold text-bone">{t.measure}</h4>
            <ul className="mt-4 space-y-2.5">
              {service.measure.map((item) => (
                <li key={item} className="relative pl-5 text-small text-mist">
                  <Puce />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-small font-semibold text-mute">{t.notCovered}</h4>
            <ul className="mt-4 space-y-2.5">
              {service.excluded.map((item) => (
                <li key={item} className="relative pl-5 text-small text-mute">
                  <span aria-hidden="true" className="absolute top-[0.72em] left-0 h-px w-2.5 bg-line-strong" />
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

// ---------------------------------------------------------------------------
// Tarifs (pages de service)
// ---------------------------------------------------------------------------

const badgeClasse = "rounded-full border border-indigo/45 bg-indigo/12 px-2.5 py-1 text-micro font-semibold text-link";

function Cadre({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby="pricing" className="relative mt-14 scroll-mt-24">
      <h2 id="pricing" className="flex items-center gap-3 font-display text-title font-bold text-bone">
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
        {titre}
      </h2>
      {children}
      <p className="mt-6 text-micro text-mute">{taxNote}</p>
    </section>
  );
}

function Puces({ items, className }: { items: readonly React.ReactNode[]; className?: string }) {
  return (
    <ul className={cn("space-y-2.5", className)}>
      {items.map((item, i) => (
        <li key={i} className="relative pl-5 text-small text-mist">
          <Puce />
          {item}
        </li>
      ))}
    </ul>
  );
}

function TarifsMetaEn() {
  const t = tarifsMetaEn;
  return (
    <Cadre titre={t.titre}>
      <p className="mt-4 max-w-read text-mist">
        {t.intro} <TextLink href={`#${t.renvoi.ancre}`}>{t.renvoi.texte}</TextLink>.
      </p>
      <div className="mt-6">
        <GrilleTarifs grille={t.grille} langue="en" />
      </div>
      <div id="ai-agent-option" className="mt-6 scroll-mt-24 rounded-card border border-line bg-ink-raised p-5 sm:p-6">
        <h3 className="font-display text-subtitle font-bold text-bone">{t.optionIa.titre}</h3>
        <Puces items={t.optionIa.points} className="mt-4" />
      </div>
      <div className="relative mt-10 overflow-hidden rounded-frame border border-line bg-ink-raised p-5 sm:p-7">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent" />
        <h3 className="font-display text-subtitle font-bold text-bone">{t.publication.titre}</h3>
        <p className="mt-2 text-small text-mist">{t.publication.intro}</p>
        <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {t.publication.forfaits.map((f) => (
            <li
              key={f.nom}
              className={cn(
                "flex flex-col rounded-card border p-4",
                f.badge ? "border-indigo/45 bg-indigo/10" : "border-line bg-ink-raised/60",
              )}
            >
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-small font-semibold text-bone">{f.nom}</span>
                {f.badge ? <span className={badgeClasse}>{f.badge}</span> : null}
              </span>
              <span className="mt-1 text-micro text-mist">{f.volume}</span>
              <span className="mt-3 font-display text-subtitle font-bold whitespace-nowrap text-bone">
                {price(f.prix)}
                <span className="text-micro font-normal text-mist">/month</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-micro text-mute">{t.publication.note}</p>
      </div>
      <p className="mt-8 max-w-read text-mist">{t.soumission}</p>
    </Cadre>
  );
}

function TarifsReseauxEn() {
  const t = tarifsReseauxEn;
  return (
    <Cadre titre={t.titre}>
      <div className="mt-6">
        <GrilleTarifs grille={t.grille} unite={t.unite} langue="en" />
      </div>
      <Puces items={t.notes} className="mt-6" />
      <p className="mt-5 text-small text-mist">
        {t.lien.avant} <TextLink href={t.lien.href}>{t.lien.texte}</TextLink>
      </p>
    </Cadre>
  );
}

function TarifsTournageEn() {
  const t = tarifsTournageEn;
  return (
    <Cadre titre={t.titre}>
      <p className="mt-4 max-w-read text-mist">{t.photos}</p>
      <div className="mt-6">
        <GrilleTarifs grille={t.grille} langue="en" />
      </div>
      <div className="mt-8 rounded-card border border-line bg-ink-raised p-5 sm:p-6">
        <h3 className="font-display text-subtitle font-bold text-bone">{t.comprendTitre}</h3>
        <Puces
          className="mt-4"
          items={t.comprend.map((x) => (
            <>
              <strong className="font-semibold text-bone">{x.terme}</strong>: {x.texte}
            </>
          ))}
        />
      </div>
      <Puces className="mt-6" items={t.notes} />
    </Cadre>
  );
}

export const tarifsEnParService: Record<string, () => React.ReactNode> = {
  "meta-ads": TarifsMetaEn,
  "social-media-management": TarifsReseauxEn,
  "video-production": TarifsTournageEn,
};
