import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { contactEn as t } from "@/content/en";
import { site } from "@/content/site";

const trail = [
  { name: "Home", path: "/en" },
  { name: "Contact", path: "/en/contact" },
];

export const metadata: Metadata = buildMetadata({
  title: t.metaTitle,
  description: t.metaDescription,
  path: "/en/contact",
});

/*
 * Contact en anglais : courriel, téléphone et texto, ou réservation. Le
 * formulaire du site (validation et courriels en français) reste sur la
 * page française.
 */
export default function ContactPageEn() {
  return (
    <>
      <JsonLd graph={[breadcrumbSchema(trail)]} />

      <div className="relative isolate overflow-hidden">
        <div className="backdrop-halo opacity-55" aria-hidden="true" />
        <Container className="relative z-10 pt-12 pb-6">
          <Breadcrumbs trail={trail} label="Breadcrumb" />
          <h1 className="max-w-2xl text-display-2 text-bone">{t.h1}</h1>
          <p className="mt-6 max-w-2xl text-lead text-mist">{t.lead}</p>
        </Container>
      </div>

      <Container className="grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16 lg:py-16">
        <div className="grid gap-6 sm:grid-cols-2">
          <section className="relative overflow-hidden rounded-frame border border-line bg-ink-raised p-6 sm:p-8">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent" />
            <h2 className="font-display text-subtitle font-bold text-bone">{t.emailTitle}</h2>
            <p className="mt-2 text-small text-mist">{t.emailBody}</p>
            <ButtonLink href={`mailto:${site.email}`} className="mt-6 w-full">
              {site.email}
            </ButtonLink>
          </section>

          {site.phone ? (
            <section className="relative overflow-hidden rounded-frame border border-line bg-ink-raised p-6 sm:p-8">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent" />
              <h2 className="font-display text-subtitle font-bold text-bone">{t.phoneTitle}</h2>
              <p className="mt-2 text-small text-mist">{t.phoneBody}</p>
              <div className="mt-6 flex flex-col gap-3">
                <ButtonLink href={`tel:${site.phoneTel}`}>Call {site.phone}</ButtonLink>
                <ButtonLink href={`sms:${site.phoneTel}`} variant="secondary">
                  Text {site.phone}
                </ButtonLink>
              </div>
            </section>
          ) : null}

          <section className="rounded-frame border border-line bg-ink-raised p-6 sm:col-span-2 sm:p-8">
            <h2 className="font-display text-subtitle font-bold text-bone">{t.bookTitle}</h2>
            <p className="mt-2 text-small text-mist">{t.bookBody}</p>
            <ButtonLink href="/en/book" size="lg" className="mt-6">
              {t.bookCta}
            </ButtonLink>
          </section>
        </div>

        <aside className="lg:sticky lg:top-28 lg:h-fit">
          <div className="rounded-frame border border-line bg-ink-raised p-6">
            <dl className="space-y-4 text-small">
              <div>
                <dt className="text-micro text-mute">{t.whereTitle}</dt>
                <dd className="mt-1 text-mist">
                  {t.where}
                  <span className="mt-0.5 block text-micro text-mute">{t.whereNote}</span>
                </dd>
              </div>
              <div>
                <dt className="text-micro text-mute">{t.responseTitle}</dt>
                <dd className="mt-1 text-mist">
                  {t.response}
                  <span className="mt-0.5 block text-micro text-mute">{t.hours}</span>
                </dd>
              </div>
              <div>
                <dt className="text-micro text-mute">{t.languagesTitle}</dt>
                <dd className="mt-1 text-mist">{t.languages}</dd>
              </div>
            </dl>
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-micro text-mute">{t.socialTitle}</p>
              <SocialLinks className="mt-3" />
            </div>
          </div>
          <p className="mt-5 text-micro text-mute">
            {t.privacy}{" "}
            <TextLink href="/politique-de-confidentialite" className="text-mute hover:text-mist">
              {t.privacyLink}
            </TextLink>
            .
          </p>
        </aside>
      </Container>
    </>
  );
}
