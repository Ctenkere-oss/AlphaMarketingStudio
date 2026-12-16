import { ServiceMark } from "@/components/sections/ServiceBlock";
import { Showcase, Steps } from "@/components/sections/Showcase";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, serviceSchema } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { slugify } from "@/lib/slug";
import { barryAvocat } from "@/content/realisations";
import { caseStudyEn, servicesEn, servicesEnBySlug } from "@/content/en";
import { tarifsEnParService } from "@/components/en/Blocs";

export function generateStaticParams() {
  return servicesEn.map((service) => ({ slug: service.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesEnBySlug[slug];
  if (!service) return {};
  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/en/services/${service.slug}`,
  });
}

export default async function ServicePageEn({ params }: Props) {
  const { slug } = await params;
  const service = servicesEnBySlug[slug];
  if (!service) notFound();

  const others = servicesEn.filter((s) => s.slug !== service.slug);
  const Tarifs = tarifsEnParService[service.slug];
  const path = `/en/services/${service.slug}`;
  const trail = [
    { name: "Home", path: "/en" },
    { name: "Services", path: "/en/services" },
    { name: service.nav, path },
  ];

  return (
    <>
      <JsonLd
        graph={[serviceSchema({ name: service.nav, description: service.promise, path }), breadcrumbSchema(trail)]}
      />

      <div className="relative isolate overflow-hidden">
        <div className="backdrop-halo opacity-55" aria-hidden="true" />
        <Container className="relative z-10 pt-12 pb-6">
          <Breadcrumbs trail={trail} label="Breadcrumb" />
          <ServiceMark name={service.slug} />
          <h1 className="max-w-3xl text-display-2 text-bone">{service.h1}</h1>
          <p className="mt-6 max-w-2xl text-lead text-mist">{service.promise}</p>
        </Container>
      </div>

      <Container className="grid gap-14 py-14 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16 lg:py-20">
        <div>
          <div className="prose-ams max-w-read">
            {service.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            {service.sections.map((section) => (
              <section key={section.heading}>
                <h2 id={slugify(section.heading)}>{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.list && section.ordered ? (
                  <ol>
                    {section.list.map((item) => (
                      <li key={item.text}>
                        {item.term ? <strong>{item.term}: </strong> : null}
                        {item.text}
                      </li>
                    ))}
                  </ol>
                ) : null}
                {section.list && !section.ordered ? (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item.text}>
                        {item.term ? <strong>{item.term} — </strong> : null}
                        {item.text}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.link ? (
                  <p>
                    {section.link.before ? <>{section.link.before} </> : null}
                    <Link href={section.link.href}>{section.link.label}</Link>
                  </p>
                ) : null}
              </section>
            ))}
          </div>

          {service.slug === "meta-ads" && <Steps en />}
          {service.slug === "meta-ads" ? (
            <section
              aria-labelledby="case-study"
              className="relative mt-12 overflow-hidden rounded-frame border border-indigo/40 bg-ink-raised p-6 sm:p-8"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent" />
              <p className="text-micro text-mute">A recent result · {caseStudyEn.client}</p>
              <h2 id="case-study" className="mt-2 font-display text-title font-bold text-bone">
                {caseStudyEn.title}
              </h2>
              <p className="mt-2 text-small text-mist">Bill C-12 campaign, Facebook and Instagram, 30 days, in Québec.</p>
              <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-4">
                {caseStudyEn.chiffres.map((c) => (
                  <div key={c.libelle} className="bg-ink-raised p-4">
                    <dt className="sr-only">{c.libelle}</dt>
                    <dd>
                      <span className="text-gradient block font-display text-subtitle font-bold whitespace-nowrap">
                        {c.valeur}
                      </span>
                      <span aria-hidden="true" className="mt-1.5 block text-micro text-mist">
                        {c.libelle}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5">
                <TextLink href="/en#case-study" standalone>
                  See the full case study
                </TextLink>
              </p>
            </section>
          ) : null}

          {service.slug === "meta-ads" && <Showcase en slot={6} />}
          {service.slug === "social-media-management" && <Showcase en slot={5} />}
          {service.slug === "video-production" && <Showcase en slot={3} />}
          <Link className="my-6 inline-block text-link underline" href="/en/portfolio">Explore the portfolio →</Link>

          {Tarifs ? <Tarifs /> : null}

          {service.slug === "website-design" ? (
            <section
              aria-labelledby="example"
              className="relative mt-12 overflow-hidden rounded-frame border border-indigo/40 bg-ink-raised p-6 sm:p-8"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent" />
              <p className="text-micro text-mute">Recent work</p>
              <h2 id="example" className="mt-2 font-display text-title font-bold text-bone">
                {barryAvocat.client}
              </h2>
              <p className="mt-2 text-small text-mist">
                Immigration and business law firm. Site designed, written and launched by Alpha Marketing Studio.
              </p>
              <p className="mt-4">
                <TextLink href={barryAvocat.url} standalone>
                  Visit {barryAvocat.domaine}
                  <span aria-hidden="true">&nbsp;↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </TextLink>
              </p>
            </section>
          ) : null}

          <div className="mt-12 rounded-frame border border-line bg-ink-raised p-6 sm:p-8">
            <p className="max-w-xl text-lead text-bone">{service.closing}</p>
            <ButtonLink href="/en/book" size="lg" className="mt-6">
              Book a call
            </ButtonLink>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 lg:h-fit">
          <div className="rounded-card border border-line bg-ink-raised p-5">
            <h2 className="text-small font-semibold text-bone">Deliverables</h2>
            <ul className="mt-3.5 space-y-2.5">
              {service.deliverables.map((item) => (
                <li key={item} className="relative pl-4 text-micro text-mist">
                  <span aria-hidden="true" className="absolute top-[0.55em] left-0 size-1 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-line pt-4 text-micro text-mute">
              <span className="block text-bone">Price</span>
              {service.price}
            </p>
          </div>

          <nav aria-label="Other services" className="mt-6">
            <h2 className="text-small font-semibold text-bone">Other services</h2>
            <ul className="mt-1">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/en/services/${other.slug}`}
                    className="flex min-h-11 items-center text-small text-mist transition-colors hover:text-bone"
                  >
                    {other.nav}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </Container>
    </>
  );
}
