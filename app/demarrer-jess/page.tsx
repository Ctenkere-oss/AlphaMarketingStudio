import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { FormulaireJess } from "@/components/jess/FormulaireJess";
import { lireForfaitJess } from "@/content/jess-demarrage";
import { site } from "@/content/site";

const TRAIL = [
  { name: "Accueil", path: "/" },
  { name: "Services", path: "/services" },
  { name: "JESS", path: "/services/jess-secretaire-ia" },
  { name: "Démarrer", path: "/demarrer-jess" },
];

export const metadata: Metadata = buildMetadata({
  title: "Démarrer avec JESS — Alpha Marketing Studio",
  description: "Quelques questions pour préparer votre secrétaire IA, puis le paiement ou un rendez-vous selon le forfait.",
  path: "/demarrer-jess",
  // Étape d'un parcours d'achat : utile aux visiteurs, pas en recherche.
  noIndex: true,
});

type Props = { searchParams: Promise<{ forfait?: string }> };

export default async function DemarrerJessPage({ searchParams }: Props) {
  const { forfait } = await searchParams;
  const initial = lireForfaitJess(forfait) ?? "jess-essentiel";

  return (
    <>
      <JsonLd graph={[breadcrumbSchema(TRAIL)]} />
      <div className="relative isolate overflow-hidden">
        <div className="backdrop-halo opacity-55" aria-hidden="true" />
        <Container className="relative z-10 pt-12 pb-6">
          <Breadcrumbs trail={TRAIL} />
          <p className="flex items-center gap-3 text-small text-mute">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            JESS, secrétaire IA
          </p>
          <h1 className="mt-5 max-w-2xl text-display-2 text-bone">Préparons votre JESS</h1>
          <p className="mt-6 max-w-2xl text-lead text-mist">
            Quelques questions courtes : vos réponses servent à configurer JESS pour votre entreprise. Comptez de 3 à 5
            minutes.
          </p>
        </Container>
      </div>

      <Container className="grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 lg:py-16">
        <div className="max-w-3xl">
          <FormulaireJess forfaitInitial={initial} />
        </div>
        <aside className="space-y-5 lg:sticky lg:top-28 lg:h-fit">
          <div className="relative overflow-hidden rounded-frame border border-line bg-ink-raised p-6 text-small text-mist">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent" />
            <p className="font-semibold text-bone">Comment ça se passe</p>
            <ol className="mt-4 list-decimal space-y-2 pl-5">
              <li>Vous répondez aux questions.</li>
              <li>Essentiel et Pro : vous activez l&apos;abonnement par carte. Premium : vous prenez rendez-vous.</li>
              <li>On installe JESS et on branche vos boîtes avec vous, sans jamais vous demander de mot de passe par écrit.</li>
            </ol>
          </div>
          <p className="px-1 text-small text-mist">
            Une question ?{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-link underline underline-offset-4">
              {site.email}
            </a>
          </p>
        </aside>
      </Container>
    </>
  );
}
