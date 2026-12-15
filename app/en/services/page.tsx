import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, serviceSchema } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { AgentCardsEn, ServiceBlockEn, WebsiteOfferEn } from "@/components/en/Blocs";
import { agentsEn, mainServiceEn, servicesEn, servicesPageEn, supportServicesEn } from "@/content/en";

const trail = [
  { name: "Home", path: "/en" },
  { name: "Services", path: "/en/services" },
];

export const metadata: Metadata = buildMetadata({
  title: servicesPageEn.metaTitle,
  description: servicesPageEn.metaDescription,
  path: "/en/services",
});

export default function ServicesPageEn() {
  return (
    <>
      <JsonLd
        graph={[
          breadcrumbSchema(trail),
          ...servicesEn.map((service) =>
            serviceSchema({ name: service.nav, description: service.promise, path: `/en/services/${service.slug}` }),
          ),
        ]}
      />

      <div className="relative isolate overflow-hidden">
        <div className="backdrop-halo opacity-60" aria-hidden="true" />
        <Container className="relative z-10 pt-12 pb-4">
          <Breadcrumbs trail={trail} label="Breadcrumb" />
          <h1 className="max-w-3xl text-display-2 text-bone">{servicesPageEn.h1}</h1>
          <p className="mt-6 max-w-2xl text-lead text-mist">{servicesPageEn.intro}</p>
        </Container>
      </div>

      <Section className="pt-10">
        <h2 className="flex items-center gap-3 text-small text-mute">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {servicesPageEn.mainLabel}
        </h2>
        <div className="mt-4">
          <ServiceBlockEn service={mainServiceEn} featured />
        </div>

        <h2 className="mt-20 flex items-center gap-3 text-small text-mute">
          <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
          {servicesPageEn.supportLabel}
        </h2>
        <p className="mt-3 max-w-2xl text-mist">{servicesPageEn.supportIntro}</p>

        <div className="mt-10 space-y-16 lg:space-y-20">
          {supportServicesEn.map((service) => (
            <ServiceBlockEn key={service.slug} service={service} />
          ))}
        </div>

        <p className="mt-16 max-w-2xl border-t border-line pt-8 text-small text-mute">{servicesPageEn.pricingNote}</p>

        <h2 id="ai-agents" className="mt-24 flex scroll-mt-28 items-center gap-3 text-small text-mute">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {agentsEn.label}
        </h2>
        <p className="mt-3 max-w-2xl text-mist">{agentsEn.intro}</p>
        <AgentCardsEn />
      </Section>

      <WebsiteOfferEn />
    </>
  );
}
