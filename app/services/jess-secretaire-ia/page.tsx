import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Section, SectionHeading } from "@/components/ui/Section";
import { AgentFaq, AgentHero, Cartes, DeuxFacons, Etapes, FinAgent, Puces } from "@/components/agents/Blocs";
import { suffixeTaxes } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { jess } from "@/content/jess";

/**
 * Page JESS, en préparation : cachée (pas dans le menu, la page Services
 * ni le sitemap) et non indexée tant que JESS n'est pas lancée.
 */

const PATH = `/services/${jess.slug}`;
const TRAIL = [
  { name: "Accueil", path: "/" },
  { name: "Services", path: "/services" },
  { name: jess.nom, path: PATH },
];

export const metadata: Metadata = buildMetadata({
  title: jess.metaTitle,
  description: jess.metaDescription,
  path: PATH,
});

export default function JessPage() {
  return (
    <>
      <AgentHero
        trail={TRAIL}
        nom={jess.nom}
        acronyme={jess.acronyme}
        titre={jess.h1}
        promesse={jess.promesse}
        actions={[
          { href: "#forfaits", label: jess.boutonHero },
          { href: "/contact", label: jess.boutonSecondaire, variant: "secondary" },
        ]}
      />

      <Section className="pt-6 lg:pt-10">
        <SectionHeading title={jess.capacitesTitre} intro={jess.capacitesIntro} />
        <div className="mt-shelf">
          <Cartes cartes={jess.capacites} />
        </div>
      </Section>

      <Section tone="sunken">
        <SectionHeading title={jess.etapesTitre} intro={jess.etapesIntro} />
        <Etapes etapes={jess.etapes} className="mt-shelf" />
      </Section>

      <Section>
        <SectionHeading label="Contrôle" title={jess.controleTitre} />
        <div className="mt-shelf">
          <Cartes cartes={jess.controle} colonnes={2} />
        </div>
      </Section>

      <Section id="forfaits" tone="sunken">
        <SectionHeading label="Forfaits" title={jess.forfaitsTitre} intro={jess.forfaitsIntro} />
        <ul className="mt-shelf grid gap-6 lg:grid-cols-3">
          {jess.forfaits.map((forfait) => (
            <li
              key={forfait.nom}
              data-reveal
              className={`relative flex flex-col rounded-frame border bg-ink-raised p-8 ${"badge" in forfait && forfait.badge === "La super secrétaire" ? "border-indigo/50" : "border-line"}`}
            >
              <span aria-hidden="true" className="absolute inset-x-8 top-0 h-px bg-accent/60" />
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-subtitle font-bold text-bone">{forfait.nom}</h3>
                {"badge" in forfait && forfait.badge ? (
                  <span className="rounded-full border border-indigo/40 bg-indigo/10 px-3 py-1 text-micro font-semibold text-link">
                    {forfait.badge}
                  </span>
                ) : null}
              </div>
              <p className="mt-5 flex items-baseline gap-2">
                <span className="text-gradient font-display text-display-3 leading-none font-bold">
                  {forfait.prix.toLocaleString("fr-CA")} $
                </span>
                <span className="text-small text-mist">/ mois{suffixeTaxes}</span>
              </p>
              <p className="mt-3 text-small text-mist">{forfait.resume}</p>
              <DeuxFacons prix={forfait.prix} installation={forfait.installation} className="mt-4" />
              <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
                {forfait.inclus.map((item, i) => (
                  <li key={`${item}-${i}`} className="relative pl-6 text-small text-mist">
                    <span aria-hidden="true" className="absolute top-[0.6em] left-0 size-1.5 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              {/* Essentiel et Pro : questionnaire puis paiement par carte. Premium : questionnaire puis rendez-vous. */}
              <div className="mt-8">
                <ButtonLink
                  href={`/demarrer-jess?forfait=${forfait.cle}`}
                  size="lg"
                  variant={forfait.cle === "jess-pro" ? "primary" : "secondary"}
                  className="w-full"
                >
                  {forfait.cle === "jess-premium" ? jess.premiumRendezVous : "Commencer"}
                  <span className="sr-only"> — {forfait.nom}</span>
                </ButtonLink>
                <p className="mt-3 text-center text-micro text-mute">
                  {forfait.cle === "jess-premium"
                    ? jess.premiumNote
                    : "Quelques questions pour préparer JESS, puis l'activation de votre abonnement."}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-10 border-t border-line pt-8">
          <Puces items={jess.forfaitsConditions} />
        </div>
      </Section>

      <AgentFaq titre="Questions fréquentes sur JESS" items={jess.faq} />

      <FinAgent
        titre={jess.finalTitre}
        texte={jess.finalTexte}
        bouton={{ href: "/contact", label: jess.finalBouton }}
        construitAvec={jess.construitAvec}
      />
    </>
  );
}
