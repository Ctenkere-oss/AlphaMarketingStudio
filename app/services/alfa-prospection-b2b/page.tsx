import { DemoAlfa } from "@/components/agents/Demos";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section, SectionHeading } from "@/components/ui/Section";
import {
  AgentFaq,
  AgentHero,
  CarteForfait,
  Cartes,
  ContactAgents,
  Etapes,
  FinAgent,
  Puces,
} from "@/components/agents/Blocs";
import { alfa } from "@/content/agents";
import { suffixeTaxes } from "@/content/site";

const PATH = `/services/${alfa.slug}`;
const TRAIL = [
  { name: "Accueil", path: "/" },
  { name: "Services", path: "/services" },
  { name: alfa.nom, path: PATH },
];

export const metadata: Metadata = buildMetadata({
  title: alfa.metaTitle,
  description: alfa.metaDescription,
  path: PATH,
});

export default function AlfaPage() {
  return (
    <>
      <JsonLd
        graph={[
          serviceSchema({
            name: `${alfa.nom} — ${alfa.acronyme}`,
            description: alfa.carte,
            path: PATH,
            offers: alfa.forfaits.map((f) => ({
              name: f.nom,
              price: f.prix,
              currency: "CAD",
              description: `Par mois${suffixeTaxes}. Installation offerte avec un engagement de 3 mois, ou ${f.installation} $ sans engagement.`,
            })),
          }),
          breadcrumbSchema(TRAIL),
          faqSchema(alfa.faq.map((qa) => ({ question: qa.question, plainAnswer: qa.reponse.join(" ") }))),
        ]}
      />

      <AgentHero
        trail={TRAIL}
        nom={alfa.nom}
        acronyme={alfa.acronyme}
        titre={alfa.h1}
        promesse={alfa.promesse}
        actions={[{ href: "#forfaits", label: alfa.boutonHero }]}
        visuel={<DemoAlfa />}
      />

      <Section className="pt-6 lg:pt-10">
        <SectionHeading title={alfa.etapesTitre} intro={alfa.etapesIntro} />
        <Etapes etapes={alfa.etapes} className="mt-shelf" />
      </Section>

      <Section tone="sunken">
        <SectionHeading label="Conformité" title={alfa.conformiteTitre} intro={alfa.conformiteIntro} />
        <div className="mt-shelf">
          <Cartes cartes={alfa.conformite} />
        </div>
        <p
          data-reveal
          className="mt-8 max-w-3xl rounded-card border border-line-strong bg-ink-raised px-5 py-4 text-small text-mist"
        >
          {alfa.conformiteNote}
        </p>
      </Section>

      <Section>
        <SectionHeading label="Rapports" title={alfa.rapportsTitre} intro={alfa.rapportsIntro} />
        <div className="mt-shelf">
          <Cartes cartes={alfa.rapports} colonnes={4} />
        </div>
      </Section>

      <Section id="forfaits">
        <SectionHeading label="Forfaits" title={alfa.forfaitsTitre} intro={alfa.forfaitsIntro} />
        <div className="mt-shelf grid gap-6 lg:grid-cols-2">
          {alfa.forfaits.map((forfait) => (
            <CarteForfait key={forfait.cle} forfait={forfait} bouton={alfa.boutonForfait} />
          ))}
        </div>
        <div data-reveal className="mt-8 flex flex-col gap-6 border-t border-line pt-8 lg:flex-row lg:items-start lg:justify-between">
          <Puces items={alfa.forfaitsConditions} />
          <ContactAgents />
        </div>
      </Section>

      <Section tone="sunken">
        <div className="grid-12 gap-y-shelf">
          <SectionHeading
            label="Après l'inscription"
            title={alfa.accueilTitre}
            intro={alfa.accueilIntro}
            className="col-span-12 lg:col-span-5"
          />
          <div data-reveal className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Puces items={alfa.accueil} />
            <p className="mt-8 rounded-card border border-indigo/35 bg-indigo/8 px-5 py-4 text-small text-bone">
              {alfa.accueilDelai}
            </p>
            <p className="mt-6 text-small text-mist">{alfa.accueilInfra}</p>
          </div>
        </div>
      </Section>

      <AgentFaq titre="Questions fréquentes sur ALFA" items={alfa.faq} />

      <FinAgent
        titre={alfa.finalTitre}
        texte={alfa.finalTexte}
        bouton={{ href: "/reservation", label: alfa.finalBouton }}
        construitAvec={alfa.construitAvec}
      />
    </>
  );
}
