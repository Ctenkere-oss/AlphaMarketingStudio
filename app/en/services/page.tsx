import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, serviceSchema } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { GrilleServices } from "@/components/sections/Compact";
import { servicesEn, servicesPageEn } from "@/content/en";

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
          {servicesPageEn.grilleLabel}
        </h2>
        <GrilleServices langue="en" />
        <p className="mt-12 max-w-2xl border-t border-line pt-8 text-small text-mute">{servicesPageEn.pricingNote}</p>
      </Section>
    </>
  );
}
