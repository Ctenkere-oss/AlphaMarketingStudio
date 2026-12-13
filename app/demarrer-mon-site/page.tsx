import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/Button";
import { Formulaire1 } from "@/components/site-web/Formulaire1";
import { servicesBySlug } from "@/content/services";
import { site } from "@/content/site";
import { formulaire1, siteWeb } from "@/content/site-web";

const offre = servicesBySlug["creation-site-web"];
const TRAIL = [
  { name: "Accueil", path: "/" },
  { name: "Services", path: "/services" },
  { name: offre.nav, path: `/services/${offre.slug}` },
  { name: "Démarrer", path: siteWeb.chemin },
];

export const metadata: Metadata = buildMetadata({
  title: siteWeb.metaTitle,
  description: siteWeb.metaDescription,
  path: siteWeb.chemin,
  // Page d'étape d'un parcours d'achat : utile aux visiteurs, pas en recherche.
  noIndex: true,
});

export default function DemarrerMonSitePage() {
  return (
    <>
      <JsonLd graph={[breadcrumbSchema(TRAIL)]} />

      <div className="relative isolate overflow-hidden">
        <div className="backdrop-halo opacity-55" aria-hidden="true" />
        <Container className="relative z-10 pt-12 pb-6">
          <Breadcrumbs trail={TRAIL} />
          <p className="flex items-center gap-3 text-small text-mute">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            {siteWeb.etiquette}
          </p>
          <h1 className="mt-5 max-w-2xl text-display-2 text-bone">{siteWeb.h1}</h1>
          <p className="mt-6 max-w-2xl text-lead text-mist">{siteWeb.lead}</p>
        </Container>
      </div>

      <Container className="grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 lg:py-16">
        <div>
          <p className="mb-8 text-small text-mist">{formulaire1.intro}</p>
          <Formulaire1 />
        </div>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:h-fit">
          <div className="relative overflow-hidden rounded-frame border border-line bg-ink-raised p-6">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent" />
            <p className="text-micro text-mute">Votre offre</p>
            <p className="text-gradient mt-2 font-display text-[2.6rem] leading-none font-bold">
              {site.pricing.website.label}
            </p>
            <p className="mt-2 text-small text-mist">
              Site complet, payé seulement après votre accord sur la première version.
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
              {offre.deliverables.map((item) => (
                <li key={item} className="relative pl-4 text-micro text-mist">
                  <span
                    aria-hidden="true"
                    className="absolute top-[0.55em] left-0 size-1 rounded-full bg-accent"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href={`/services/${offre.slug}`}
              className="mt-5 inline-flex min-h-11 items-center text-small font-semibold text-link underline decoration-link/40 underline-offset-4 hover:decoration-link"
            >
              Le détail complet de l&apos;offre
            </Link>
          </div>

          <div className="rounded-frame border border-line bg-ink-raised p-6">
            <h2 className="font-display text-subtitle font-bold text-bone">{siteWeb.etapesTitre}</h2>
            <ol className="mt-4 space-y-4">
              {siteWeb.etapes.map((etape, i) => (
                <li key={etape.titre} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-3">
                  <span aria-hidden="true" className="text-gradient font-display text-subtitle font-bold">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-small font-semibold text-bone">{etape.titre}</h3>
                    <p className="mt-1 text-micro text-mist">{etape.texte}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <p className="px-1 text-micro text-mute">
            Une question avant de commencer ?{" "}
            <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink> ou{" "}
            <TextLink href={`tel:${site.phoneTel}`}>{site.phone}</TextLink>
          </p>
        </aside>
      </Container>
    </>
  );
}
