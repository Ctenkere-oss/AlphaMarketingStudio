import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { CalculateurMeta } from "@/components/outils/CalculateurMeta";

const PATH = "/calculateur-budget-meta";
const trail = [
  { name: "Accueil", path: "/" },
  { name: "Calculateur de budget Meta", path: PATH },
];

export const metadata: Metadata = buildMetadata({
  title: "Calculateur de budget publicitaire Facebook et Instagram",
  description:
    "Combien pouvez-vous payer pour une demande ? Entrez ce que vaut un client et votre budget : le calculateur indique si une campagne Meta peut être rentable.",
  path: PATH,
});

export default function CalculateurPage() {
  return (
    <>
      <JsonLd graph={[breadcrumbSchema(trail)]} />
      <div className="relative isolate overflow-hidden">
        <div className="backdrop-halo opacity-55" aria-hidden="true" />
        <Container className="relative z-10 pt-12 pb-6">
          <Breadcrumbs trail={trail} />
          <h1 className="max-w-3xl text-display-2 text-bone">Combien pouvez-vous payer pour une demande ?</h1>
          <p className="mt-6 max-w-2xl text-lead text-mist">
            Avant de parler de budget, partez de ce que vaut un client. Entrez vos chiffres : le calculateur
            vous dit si une campagne Facebook et Instagram peut être rentable pour vous, et combien de
            demandes votre budget peut produire.
          </p>
        </Container>
      </div>

      <Container className="py-12 lg:py-16">
        <CalculateurMeta />

        <div className="mt-16 max-w-2xl border-t border-line pt-10">
          <p className="text-mist">
            La méthode est expliquée en détail dans notre article{" "}
            <TextLink href="/blogue/cout-campagne-meta-ads-quebec">
              Combien coûte vraiment une campagne Meta Ads pour une entreprise au Québec
            </TextLink>
            .
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/reservation">Faire le calcul avec nous</ButtonLink>
            <ButtonLink href="/services/publicite-meta" variant="secondary">
              Notre service de publicité Meta
            </ButtonLink>
          </div>
        </div>
      </Container>
    </>
  );
}
