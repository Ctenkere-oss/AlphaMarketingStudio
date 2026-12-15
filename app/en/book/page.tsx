import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SquareBooking } from "@/components/SquareBooking";
import { bookingEn as b } from "@/content/en";

const trail = [
  { name: "Home", path: "/en" },
  { name: "Book a consultation", path: "/en/book" },
];

export const metadata: Metadata = buildMetadata({
  title: b.metaTitle,
  description: b.metaDescription,
  path: "/en/book",
});

const Liste = ({ items }: { items: string[] }) => (
  <ul className="mt-4 space-y-3">
    {items.map((item) => (
      <li key={item} className="relative pl-5 text-small text-mist">
        <span aria-hidden="true" className="absolute top-[0.62em] left-0 size-1.5 rounded-full bg-accent" />
        {item}
      </li>
    ))}
  </ul>
);

export default function BookPageEn() {
  return (
    <>
      <JsonLd graph={[breadcrumbSchema(trail)]} />

      <div className="relative isolate overflow-hidden">
        <div className="backdrop-halo opacity-55" aria-hidden="true" />
        <Container className="relative z-10 pt-12 pb-6">
          <Breadcrumbs trail={trail} label="Breadcrumb" />
          <h1 className="max-w-2xl text-display-2 text-bone">{b.h1}</h1>
          <p className="mt-6 max-w-2xl text-lead text-mist">{b.lead}</p>
        </Container>
      </div>

      <Container className="grid items-start gap-12 py-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 lg:py-16">
        <SquareBooking langue="en" />

        <aside className="space-y-10">
          <section>
            <h2 className="text-small font-semibold text-bone">{b.during.title}</h2>
            <Liste items={b.during.items} />
          </section>
          <section>
            <h2 className="text-small font-semibold text-bone">{b.prepare.title}</h2>
            <Liste items={b.prepare.items} />
          </section>
          <section className="border-t border-line pt-8">
            <h2 className="text-small font-semibold text-mute">{b.notThis.title}</h2>
            <p className="mt-3 text-small text-mute">{b.notThis.body}</p>
          </section>
          <section className="rounded-card border border-line bg-ink-raised p-5">
            <h2 className="font-display text-subtitle font-bold text-bone">{b.altTitle}</h2>
            <p className="mt-2 text-small text-mist">{b.altBody}</p>
            <ButtonLink href="/en/contact" variant="secondary" className="mt-5">
              {b.altCta}
            </ButtonLink>
            <p className="mt-4 text-micro text-mute">{b.hours}</p>
          </section>
        </aside>
      </Container>
    </>
  );
}
