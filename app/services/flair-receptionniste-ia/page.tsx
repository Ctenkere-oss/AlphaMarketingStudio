import { DemoFlair } from "@/components/agents/Demos";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section, SectionHeading } from "@/components/ui/Section";
import { AgentFaq, AgentHero, Cartes, ContactAgents, FinAgent } from "@/components/agents/Blocs";
import {
  Avantages,
  CarteForfaitFlair,
  ConditionsTechniques,
  MaintenanceOptions,
  PiloteFrise,
  Propriete,
  TableauForfaits,
  Transparence,
} from "@/components/agents/Flair";
import { dollars, flair, forfaitsFlair } from "@/content/agents";
import { phraseTaxes } from "@/content/site";

const PATH = `/services/${flair.slug}`;
const TRAIL = [
  { name: "Accueil", path: "/" },
  { name: "Services", path: "/services" },
  { name: flair.nom, path: PATH },
];
const CONSULTATION = { href: "/reservation", label: flair.boutonConsultation };
const FORFAITS = { href: "#forfaits", label: flair.boutonForfaits, variant: "secondary" as const };

export const metadata: Metadata = buildMetadata({
  title: flair.metaTitle,
  description: flair.metaDescription,
  path: PATH,
});

export default function FlairPage() {
  return (
    <>
      <JsonLd
        graph={[
          serviceSchema({
            name: `${flair.nom} — ${flair.acronyme}`,
            description: flair.carte,
            path: PATH,
            offers: forfaitsFlair.map((f) => ({
              name: `FLAIR ${f.nom}`,
              price: f.installation,
              currency: "CAD",
              description: `Installation à partir de ${dollars(f.installation)}, paiement unique en deux versements de 50 %. Maintenance : ${dollars(f.maintenance)} par mois.${phraseTaxes}`,
            })),
          }),
          breadcrumbSchema(TRAIL),
          faqSchema(flair.faq.map((qa) => ({ question: qa.question, plainAnswer: qa.reponse.join(" ") }))),
        ]}
      />

      <AgentHero
        trail={TRAIL}
        nom={flair.nom}
        etiquette={flair.etiquette}
        acronyme={flair.acronyme}
        titre={flair.h1}
        promesse={flair.promesse}
        actions={[CONSULTATION, FORFAITS]}
        visuel={<DemoFlair />}
      />

      <Section className="pt-6 lg:pt-10">
        <SectionHeading label="Avantages" title={flair.avantagesTitre} intro={flair.avantagesIntro} />
        <div className="mt-shelf">
          <Avantages items={flair.avantages} />
        </div>
      </Section>

      <Section tone="sunken">
        <SectionHeading label="Les canaux" title={flair.canauxTitre} intro={flair.canauxIntro} />
        <div className="mt-shelf">
          <Cartes cartes={flair.canaux} colonnes={2} />
        </div>
      </Section>

      <Section>
        <SectionHeading label="Sécurité" title={flair.securiteTitre} intro={flair.securiteIntro} />
        <div className="mt-shelf">
          <Cartes cartes={flair.securite} />
        </div>
      </Section>

      <Section tone="sunken">
        <div className="grid-12 gap-y-shelf">
          <div className="col-span-12 lg:col-span-5">
            <SectionHeading label="Étude de cas" title={flair.casTitre} />
            <p data-reveal className="mt-4 text-small font-semibold text-link">
              {flair.casSousTitre}
            </p>
            <p data-reveal className="mt-6 max-w-read text-lead text-mist">
              {flair.casIntro}
            </p>
          </div>
          <ul className="col-span-12 space-y-px overflow-hidden rounded-frame border border-line bg-line lg:col-span-6 lg:col-start-7">
            {flair.cas.map((ligne) => (
              <li key={ligne.canal} data-reveal className="bg-ink-raised p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-subtitle font-bold text-bone">{ligne.canal}</h3>
                  <span className="rounded-full border border-indigo/45 bg-indigo/12 px-2.5 py-1 text-micro font-semibold text-link">
                    {ligne.etat}
                  </span>
                </div>
                <p className="mt-2 text-small text-mist">{ligne.texte}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="forfaits">
        <SectionHeading label="Forfaits" title={flair.forfaitsTitre} intro={flair.forfaitsIntro} />
        <ul data-reveal className="mt-8 flex flex-wrap gap-3">
          {flair.accroches.map((a) => (
            <li
              key={a}
              className="rounded-[1.25rem] border border-indigo/40 bg-indigo/10 px-4 py-2 text-small text-bone"
            >
              {a}
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-6 md:grid-cols-2 md:items-start xl:grid-cols-4">
          {forfaitsFlair.map((forfait) => (
            <CarteForfaitFlair key={forfait.cle} forfait={forfait} />
          ))}
        </div>
        <Transparence />
        <TableauForfaits />
      </Section>

      <Section className="pt-0">
        <Propriete />
      </Section>

      <Section tone="sunken">
        <SectionHeading
          label="Pilote"
          title={flair.piloteTitre}
          intro="50 % aujourd'hui, 50 % seulement si vous décidez de conserver votre assistant."
        />
        <PiloteFrise />
      </Section>

      <Section id="maintenance">
        <SectionHeading label="Maintenance" title={flair.maintenanceTitre} intro={flair.maintenanceSousTitre} />
        <MaintenanceOptions />
        <div data-reveal className="mt-8">
          <ContactAgents />
        </div>
      </Section>

      <Section className="pt-0">
        <ConditionsTechniques />
      </Section>

      <AgentFaq titre="Questions fréquentes sur FLAIR" items={flair.faq} />

      <FinAgent
        titre={flair.finalTitre}
        texte={flair.finalTexte}
        bouton={CONSULTATION}
        secondaire={{ href: "#forfaits", label: flair.boutonForfaits }}
        construitAvec={flair.construitAvec}
      />
    </>
  );
}
