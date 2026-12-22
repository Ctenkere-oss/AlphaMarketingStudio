import { Lock } from "lucide-react";
import { TexteDepliable } from "@/components/sections/SectionsLisibles";
import { lienRemboursement, liensPaiement, paiement } from "@/content/paiements";
import { ServiceMark } from "@/components/sections/ServiceBlock";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { agentsContact, type Etape, type Forfait, type Qa } from "@/content/agents";
import { cn } from "@/lib/cn";
import { suffixeTaxes } from "@/content/site";

/**
 * Briques des pages des agents IA (ALFA, FLAIR). Elles reprennent les
 * jetons, la typographie et les hooks de mouvement du reste du site :
 * `data-reveal` sur les blocs, `data-split` sur les titres de section
 * (via SectionHeading), jamais sur le h1, qui est l'élément LCP.
 */

type Lien = { href: string; label: string; variant?: "primary" | "secondary" };

export function AgentHero({
  trail,
  nom,
  etiquette = "Agent IA",
  acronyme,
  titre,
  promesse,
  actions,
  visuel,
}: {
  trail: { name: string; path: string }[];
  nom: string;
  /** Petite ligne au-dessus du titre, avant le nom. */
  etiquette?: string;
  acronyme: string;
  titre: string;
  promesse: string;
  actions: Lien[];
  /** Démonstration affichée à droite du texte (sous le texte sur téléphone). */
  visuel?: React.ReactNode;
}) {
  const texte = (
    <>
        <p className="flex items-center gap-3 text-small text-mute">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {etiquette}
        </p>
        <p className="mt-4 font-display text-title font-bold text-bone">
          {nom}{" "}
          <span lang="en" className="font-semibold text-mist">
            ({acronyme})
          </span>
        </p>
        <h1 className="mt-3 max-w-4xl text-display-2 text-bone">{titre}</h1>
        <p className="mt-6 max-w-2xl text-lead text-mist">{promesse}</p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          {actions.map((a) => (
            <ButtonLink key={a.href} href={a.href} size="lg" variant={a.variant ?? "primary"}>
              {a.label}
            </ButtonLink>
          ))}
        </div>
    </>
  );
  return (
    <div className="relative isolate overflow-hidden">
      <div className="backdrop-halo opacity-60" aria-hidden="true" />
      <Container className="relative z-10 pt-12 pb-10 lg:pb-14">
        <Breadcrumbs trail={trail} />
        {visuel ? (
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16">
            <div>{texte}</div>
            <div>{visuel}</div>
          </div>
        ) : (
          texte
        )}
      </Container>
    </div>
  );
}

/** Étapes numérotées, en grille. */
export function Etapes({ etapes, className }: { etapes: readonly Etape[]; className?: string }) {
  return (
    <ol className={cn("grid gap-px overflow-hidden rounded-frame border border-line bg-line sm:grid-cols-2 lg:grid-cols-3", className)}>
      {etapes.map((etape, i) => (
        <li
          key={etape.titre}
          data-reveal
          data-reveal-delay={(i % 3) * 80}
          className="flex flex-col bg-ink-raised p-6 sm:p-7"
        >
          <span
            aria-hidden="true"
            className="text-gradient font-display text-[2rem] leading-none font-bold"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-5 font-display text-subtitle font-bold text-bone">{etape.titre}</h3>
          <TexteDepliable texte={etape.texte} className="mt-2 text-small text-mist" />
        </li>
      ))}
    </ol>
  );
}

/** Grille de cartes titre + texte. */
export function Cartes({
  cartes,
  colonnes = 3,
}: {
  cartes: readonly { titre: string; texte: string }[];
  colonnes?: 2 | 3 | 4;
}) {
  return (
    <ul
      className={cn(
        "grid gap-5 sm:grid-cols-2",
        colonnes === 3 && "lg:grid-cols-3",
        colonnes === 4 && "lg:grid-cols-4",
      )}
    >
      {cartes.map((carte, i) => (
        <li
          key={carte.titre}
          data-reveal
          data-reveal-delay={(i % colonnes) * 70}
          className="relative rounded-card border border-line bg-ink-raised p-6"
        >
          <span aria-hidden="true" className="absolute inset-x-6 top-0 h-px bg-accent/50" />
          <h3 className="font-display text-subtitle font-bold text-bone">{carte.titre}</h3>
          <p className="mt-2.5 text-small text-mist">{carte.texte}</p>
        </li>
      ))}
    </ul>
  );
}

/** Liste à puces dans le style du site. */
export function Puces({
  items,
  className,
  colonnes,
  limite,
}: {
  items: readonly string[];
  className?: string;
  /** Deux colonnes à partir de la largeur `sm`. */
  colonnes?: boolean;
  /** Au-delà de ce nombre, le reste se déplie avec « Voir les N autres » (texte gardé dans le HTML). */
  limite?: number;
}) {
  const liste = (elements: readonly string[], classe?: string) => (
    <ul className={cn(colonnes ? "grid gap-x-8 gap-y-3 sm:grid-cols-2" : "space-y-3", classe)}>
      {elements.map((item) => (
        <li key={item} className="relative pl-6 text-small text-mist">
          <span
            aria-hidden="true"
            className="absolute top-[0.6em] left-0 size-1.5 rounded-full bg-accent"
          />
          {item}
        </li>
      ))}
    </ul>
  );
  if (!limite || items.length <= limite + 1) return liste(items, className);
  const reste = items.slice(limite);
  return (
    <div className={className}>
      {liste(items.slice(0, limite))}
      <details className="group mt-3">
        <summary className="cursor-pointer list-none text-small font-semibold text-link [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">Voir les {reste.length} autres ▾</span>
          <span className="hidden group-open:inline">Réduire ▴</span>
        </summary>
        {liste(reste, "mt-3")}
      </details>
    </div>
  );
}

const montant = (n: number) => `${n.toLocaleString("fr-CA")} $`;

/**
 * Les deux façons de commencer un abonnement (ALFA, JESS). Le prix mensuel
 * est le même : seule l'installation change, gratuite avec 3 mois
 * d'engagement, payée une fois sans engagement.
 */
export function DeuxFacons({
  prix,
  installation,
  className,
}: {
  prix: number;
  installation: number;
  className?: string;
}) {
  return (
    <dl className={cn("rounded-md border border-line bg-white/3 p-4 text-small text-mist", className)}>
      <dt className="font-semibold text-bone">Avec 3 mois d&apos;engagement</dt>
      <dd className="mt-0.5">Installation gratuite, puis {montant(prix)} par mois.</dd>
      <dt className="mt-3 font-semibold text-bone">Sans engagement</dt>
      <dd className="mt-0.5">
        {montant(installation)} d&apos;installation, payés une seule fois, puis {montant(prix)} par mois. Vous
        arrêtez quand vous voulez.
      </dd>
    </dl>
  );
}

/** Carte d'abonnement. */
export function CarteForfait({
  forfait,
  bouton,
}: {
  forfait: Forfait;
  bouton: string;
}) {
  // Lien Stripe rempli (content/paiements.ts) : paiement par carte en premier,
  // l'appel en second. Vide : le bouton mène au formulaire de contact pré-rempli.
  const lienStripe = liensPaiement[forfait.cle];
  const lienSansEngagement = liensPaiement[`${forfait.cle}-sans-engagement`];
  const contact = `/contact?plan=${forfait.cle}`;
  const misEnAvant = Boolean(forfait.badge);

  return (
    <article
      data-reveal
      aria-labelledby={`forfait-${forfait.cle}`}
      className={cn(
        "relative flex flex-col overflow-hidden rounded-frame border p-7 sm:p-9",
        misEnAvant ? "border-indigo/45 bg-ink-raised" : "border-line bg-ink-raised/60",
      )}
    >
      {misEnAvant ? (
        <>
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-20 h-72 w-72 rounded-full
                       bg-[radial-gradient(circle,var(--color-violet)_0%,transparent_65%)] opacity-20"
          />
        </>
      ) : null}

      <div className="relative flex flex-wrap items-center gap-3">
        <h3 id={`forfait-${forfait.cle}`} className="font-display text-title font-bold text-bone">
          {forfait.nom}
        </h3>
        {forfait.badge ? (
          <span className="rounded-full border border-indigo/45 bg-indigo/12 px-2.5 py-1 text-micro font-semibold text-link">
            {forfait.badge}
          </span>
        ) : null}
      </div>
      <p className="relative mt-2 text-small text-mist">{forfait.resume}</p>

      <p className="relative mt-7 flex items-baseline gap-2">
        <span className="text-gradient font-display text-[clamp(2.6rem,2rem+2.4vw,3.6rem)] leading-none font-bold">
          {montant(forfait.prix)}
        </span>
        <span className="text-small text-mist">/ mois{suffixeTaxes}</span>
      </p>
      <DeuxFacons prix={forfait.prix} installation={forfait.installation} className="relative mt-4" />

      <Puces items={forfait.inclus} className="relative mt-7 flex-1 border-t border-line pt-7" />

      {lienStripe ? (
        <div className="relative mt-8">
          <ButtonLink href={lienStripe} memeOnglet size="lg" variant="primary" className="w-full">
            <Lock aria-hidden="true" className="size-4" strokeWidth={2.25} />
            {paiement.fr.bouton}
            <span className="sr-only"> — {forfait.nom}</span>
          </ButtonLink>
          {lienSansEngagement ? (
            <ButtonLink href={lienSansEngagement} memeOnglet size="md" variant="secondary" className="mt-3 w-full">
              {paiement.fr.sansEngagement} · + {montant(forfait.installation)} d&apos;installation
              <span className="sr-only"> — {forfait.nom}</span>
            </ButtonLink>
          ) : null}
          <p className="mt-3 text-center text-small text-mist">
            {paiement.fr.alfaApres}{" "}
            <Link href={contact} className="font-semibold text-link underline underline-offset-4">
              {paiement.fr.alfaAutre}
            </Link>
          </p>
          <p className="mt-1 text-center text-micro text-mute">
            {paiement.fr.securite}{" "}
            <Link href={lienRemboursement} className="underline underline-offset-4 hover:text-bone">
              {paiement.fr.remboursement}
            </Link>
          </p>
        </div>
      ) : (
        <ButtonLink
          href={contact}
          size="lg"
          variant={misEnAvant ? "primary" : "secondary"}
          className="relative mt-8 w-full"
        >
          {bouton}
          <span className="sr-only"> — {forfait.nom}</span>
        </ButtonLink>
      )}
    </article>
  );
}

/** FAQ : titre à gauche, accordéon à droite, comme sur l'accueil. */
export function AgentFaq({ titre, items }: { titre: string; items: readonly Qa[] }) {
  return (
    <Section id="faq">
      <div className="grid-12 gap-y-shelf">
        <SectionHeading title={titre} className="col-span-12 lg:col-span-4" />
        <div data-reveal className="col-span-12 lg:col-span-7 lg:col-start-6">
          <Accordion
            items={items.map((qa) => ({
              question: qa.question,
              answer: qa.reponse.map((p) => (
                <p key={p} className="mt-0 mb-4 max-w-read last:mb-0">
                  {p}
                </p>
              )),
            }))}
          />
        </div>
      </div>
    </Section>
  );
}

/** Coordonnées propres aux agents. */
export function ContactAgents({ className }: { className?: string }) {
  return (
    <p className={cn("text-small text-mist", className)}>
      Des questions ?{" "}
      <TextLink href={`mailto:${agentsContact.email}`}>{agentsContact.email}</TextLink>
      <span aria-hidden="true" className="px-2 text-mute">
        ·
      </span>
      <TextLink href={`tel:${agentsContact.tel}`}>{agentsContact.phone}</TextLink>
    </p>
  );
}

/** Appel final, coordonnées et ligne « Construit avec ». */
export function FinAgent({
  titre,
  texte,
  bouton,
  secondaire,
  construitAvec,
}: {
  titre: string;
  texte: string;
  bouton: Lien;
  secondaire?: Lien;
  construitAvec: string;
}) {
  return (
    <Container as="section" className="py-section">
      <div
        data-reveal
        className="relative overflow-hidden rounded-frame border border-line bg-ink-raised p-8 sm:p-12 lg:p-16"
      >
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-full
                     bg-[radial-gradient(circle,var(--color-indigo)_0%,transparent_65%)] opacity-20"
        />
        <div className="relative">
          <h2 className="max-w-4xl text-display-2 text-bone">{titre}</h2>
          <p className="mt-6 max-w-2xl text-lead text-mist">{texte}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href={bouton.href} size="lg">
              {bouton.label}
            </ButtonLink>
            {secondaire ? (
              <ButtonLink href={secondaire.href} size="lg" variant="secondary">
                {secondaire.label}
              </ButtonLink>
            ) : null}
          </div>
          <ContactAgents className="mt-8" />
          <p className="mt-6 max-w-2xl border-t border-line pt-5 text-micro text-mute">{construitAvec}</p>
        </div>
      </div>
    </Container>
  );
}

/** Carte d'un agent, sur la page Services. Toute la carte est cliquable. */
export function CarteAgent({
  agent,
}: {
  agent: { slug: string; nom: string; acronyme: string; carte: string; prixCarte: string };
}) {
  return (
    <article
      data-reveal
      className="group relative flex flex-col overflow-hidden rounded-frame border border-line bg-ink-raised p-7 transition-colors hover:border-indigo/45 has-[a:focus-visible]:border-link sm:p-9"
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent/60" />
      <ServiceMark name={agent.nom} />
      <h3 className="font-display text-[clamp(1.6rem,1.25rem+1.4vw,2.2rem)] leading-tight font-bold tracking-tight text-bone">
        <Link
          href={`/services/${agent.slug}`}
          className="after:absolute after:inset-0 after:content-['']"
        >
          {agent.nom}{" "}
          <span lang="en" className="font-semibold text-mist">
            ({agent.acronyme})
          </span>
        </Link>
      </h3>
      <p className="mt-4 flex-1 text-mist">{agent.carte}</p>
      <p className="mt-6 border-t border-line pt-5 text-small text-bone">{agent.prixCarte}</p>
      <p className="mt-3 text-small font-semibold text-link group-hover:underline">
        Découvrir {agent.nom} <span aria-hidden="true">→</span>
      </p>
    </article>
  );
}
