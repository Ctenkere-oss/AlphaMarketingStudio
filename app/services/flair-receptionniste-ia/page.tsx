import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import {
  AgentFaq,
  AgentHero,
  Cartes,
  ContactAgents,
  Etapes,
  FinAgent,
} from "@/components/agents/Blocs";
import { flair } from "@/content/agents";

const PATH = `/services/${flair.slug}`;
const DEMO = "/contact?service=flair";
const TRAIL = [
  { name: "Accueil", path: "/" },
  { name: "Services", path: "/services" },
  { name: flair.nom, path: PATH },
];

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
            offers: [
              {
                name: "Mise en place",
                price: 2950,
                currency: "CAD",
                description: "Une fois, taxes en sus : configuration, rédaction et approbation des réponses, tests et lancement.",
              },
              {
                name: "Gestion et maintenance",
                price: 650,
                currency: "CAD",
                description: "Par mois, taxes en sus. Utilisation des plateformes facturée en sus, au coût réel.",
              },
            ],
          }),
          breadcrumbSchema(TRAIL),
          faqSchema(flair.faq.map((qa) => ({ question: qa.question, plainAnswer: qa.reponse.join(" ") }))),
        ]}
      />

      <AgentHero
        trail={TRAIL}
        nom={flair.nom}
        acronyme={flair.acronyme}
        acronymeFr={flair.acronymeFr}
        titre={flair.h1}
        promesse={flair.promesse}
        actions={[{ href: DEMO, label: flair.boutonDemo }]}
      />

      <Section className="pt-6 lg:pt-10">
        <SectionHeading label="Les canaux" title={flair.canauxTitre} intro={flair.canauxIntro} />
        <div className="mt-shelf">
          <Cartes cartes={flair.canaux} colonnes={2} />
        </div>
      </Section>

      <Section tone="sunken">
        <SectionHeading label="Sécurité" title={flair.securiteTitre} intro={flair.securiteIntro} />
        <div className="mt-shelf">
          <Cartes cartes={flair.securite} />
        </div>
      </Section>

      <Section>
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

      <Section id="prix" tone="sunken">
        <SectionHeading label="Prix" title={flair.prixTitre} intro={flair.prixIntro} />
        <div className="mt-shelf grid gap-6 lg:grid-cols-2">
          {flair.prix.map((bloc) => (
            <article
              key={bloc.titre}
              data-reveal
              className="relative overflow-hidden rounded-frame border border-line bg-ink-raised p-7 sm:p-9"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent" />
              <h3 className="font-display text-title font-bold text-bone">{bloc.titre}</h3>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="text-gradient font-display text-[clamp(2.6rem,2rem+2.4vw,3.6rem)] leading-none font-bold">
                  {bloc.montant}
                </span>
                <span className="text-small text-mist">{bloc.unite}, taxes en sus</span>
              </p>
              <p className="mt-6 border-t border-line pt-6 text-small text-mist">{bloc.texte}</p>
            </article>
          ))}
        </div>
        <p
          data-reveal
          className="mt-6 max-w-3xl rounded-card border border-line-strong bg-ink-raised px-5 py-4 text-small text-mist"
        >
          {flair.prixUsage}
        </p>
        <div data-reveal className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
          <ButtonLink href={DEMO} size="lg">
            {flair.boutonDemo}
          </ButtonLink>
          <ContactAgents />
        </div>
      </Section>

      <Section>
        <SectionHeading label="Déroulement" title={flair.deroulementTitre} />
        <Etapes etapes={flair.deroulement} className="mt-shelf" />
      </Section>

      <AgentFaq titre="Questions fréquentes sur FLAIR" items={flair.faq} />

      <FinAgent
        titre={flair.finalTitre}
        texte={flair.finalTexte}
        bouton={{ href: DEMO, label: flair.boutonDemo }}
        construitAvec={flair.construitAvec}
      />
    </>
  );
}
