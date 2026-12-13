import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { site } from "@/content/site";
import { siteWeb } from "@/content/site-web";

export const metadata: Metadata = buildMetadata({
  title: "Merci — votre demande de site web est bien arrivée",
  description:
    "Vos réponses ont été transmises à Alpha Marketing Studio. Voici les prochaines étapes : premier aperçu, questions par courriel, court appel, mise en ligne.",
  path: siteWeb.cheminMerci,
  noIndex: true,
});

export default function MerciSiteWebPage() {
  return (
    <div className="relative isolate overflow-hidden">
      <div className="backdrop-halo opacity-70" aria-hidden="true" />
      <div className="backdrop-grid" aria-hidden="true" />

      <Container className="relative z-10 max-w-3xl py-20 lg:py-28">
        <p className="flex items-center gap-3 text-small text-mute">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {siteWeb.etiquette}
        </p>
        <h1 className="mt-5 text-display-2 text-bone">{siteWeb.merciTitre}</h1>
        <p className="mt-6 text-lead text-mist">{siteWeb.merciLead}</p>

        <ol className="mt-12 space-y-px overflow-hidden rounded-frame border border-line bg-line">
          {siteWeb.etapes.slice(1).map((etape, i) => (
            <li key={etape.titre} className="flex gap-5 bg-ink-raised p-6">
              <span
                aria-hidden="true"
                className="text-gradient font-display text-[1.8rem] leading-none font-bold"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="font-display text-subtitle font-bold text-bone">{etape.titre}</h2>
                <p className="mt-2 text-small text-mist">{etape.texte}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-10 text-small text-mist">
          Une précision à ajouter, ou une question d&apos;ici là ? Écrivez-moi à{" "}
          <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink> ou appelez au{" "}
          <TextLink href={`tel:${site.phoneTel}`}>{site.phone}</TextLink>.
        </p>
        <ButtonLink href="/" variant="secondary" className="mt-8">
          Retour à l&apos;accueil
        </ButtonLink>
      </Container>
    </div>
  );
}
