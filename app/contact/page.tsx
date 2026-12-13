import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/content/site";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { lireSujet, sujets } from "@/content/sujets";

export const metadata: Metadata = buildMetadata({
  title: "Contact — Alpha Marketing Studio, agence à Montréal",
  description:
    "Écrivez-nous : publicités Meta, site web à 500 $, réseaux sociaux, SEO local ou agents IA pour PME du Québec. Réponse sous 48 h ouvrables, sans engagement.",
  path: "/contact",
});

type Props = { searchParams: Promise<{ plan?: string; service?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  // `/contact?plan=alfa-essentiel` ou `/contact?service=flair` : le sujet
  // choisi sur une page d'agent. Hors liste blanche, la page reste la même.
  const { plan, service } = await searchParams;
  const sujet = lireSujet(plan) ?? lireSujet(service);

  return (
    <>
      <JsonLd
        graph={[
          breadcrumbSchema([
            { name: "Accueil", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />

      <div className="relative isolate overflow-hidden">
        <div className="backdrop-halo opacity-55" aria-hidden="true" />
        <Container className="relative z-10 pt-12 pb-6">
          <Breadcrumbs
            trail={[
              { name: "Accueil", path: "/" },
              { name: "Contact", path: "/contact" },
            ]}
          />
          {sujet ? (
            <>
              <h1 className="max-w-2xl text-display-2 text-bone">{sujets[sujet].titre}</h1>
              <p className="mt-6 max-w-2xl text-lead text-mist">{sujets[sujet].intro}</p>
            </>
          ) : (
            <>
              <h1 className="max-w-2xl text-display-2 text-bone">Parlons de votre entreprise</h1>
              <p className="mt-6 max-w-2xl text-lead text-mist">
                Décrivez en quelques lignes ce que vous vendez, à qui, et ce que vous cherchez à
                régler : publicité, site web, réseaux sociaux ou agent IA. Nous vous répondons sous 48 h
                ouvrables, avec des questions précises ou une proposition d&apos;appel.
              </p>
            </>
          )}
          <p className="mt-3 max-w-2xl text-small text-mute">
            Une autre question, une demande de soumission, ou simplement envie de savoir si nous pouvons
            aider ? Le même formulaire fait l&apos;affaire — il arrive directement dans notre boîte de
            réception.
          </p>
        </Container>
      </div>

      <Container className="grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16 lg:py-16">
        {/* La clé remonte le formulaire quand le sujet change : le message
            pré-rempli suit le forfait choisi, même sans rechargement. */}
        <ContactForm key={sujet ?? "general"} sujet={sujet} />

        <aside className="lg:sticky lg:top-28 lg:h-fit">
          <div className="mb-5 rounded-frame border border-line bg-ink-raised p-6">
            <h2 className="font-display text-subtitle font-bold text-bone">
              Vous préférez parler ?
            </h2>
            <p className="mt-2 text-small text-mist">
              Choisissez un créneau dans le calendrier et on regarde votre situation en direct.
            </p>
            <ButtonLink href="/reservation" className="mt-5 w-full">
              Réserver une consultation
            </ButtonLink>
          </div>

          <div className="rounded-frame border border-line bg-ink-raised p-6">
            <h2 className="font-display text-subtitle font-bold text-bone">
              Ou sans passer par le formulaire
            </h2>

            <dl className="mt-5 space-y-4 text-small">
              <div>
                <dt className="text-micro text-mute">Courriel</dt>
                <dd className="mt-1">
                  <TextLink href={`mailto:${site.email}`} standalone>
                    {site.email}
                  </TextLink>
                </dd>
              </div>

              {site.phone ? (
                <div>
                  <dt className="text-micro text-mute">Téléphone</dt>
                  <dd className="mt-1">
                    <TextLink href={`tel:${site.phoneTel}`} standalone>
                      {site.phone}
                    </TextLink>
                  </dd>
                </div>
              ) : null}

              <div>
                <dt className="text-micro text-mute">Où nous sommes</dt>
                <dd className="mt-1 text-mist">
                  {site.city}, {site.regionName}
                  <span className="mt-0.5 block text-micro text-mute">
                    Dessert {site.areaServed.slice(0, 3).join(", ")} et la Rive-Nord. Rencontres sur
                    place ou en visioconférence.
                  </span>
                </dd>
              </div>

              <div>
                <dt className="text-micro text-mute">Délai de réponse</dt>
                <dd className="mt-1 text-mist">
                  {site.responseTime} ouvrables
                  <span className="mt-0.5 block text-micro text-mute">{site.hours}</span>
                </dd>
              </div>

              <div>
                <dt className="text-micro text-mute">Langues</dt>
                <dd className="mt-1 text-mist">Français et anglais</dd>
              </div>
            </dl>

            <div className="mt-6 border-t border-line pt-5">
              <p className="text-micro text-mute">Sur les réseaux</p>
              <SocialLinks className="mt-3" />
            </div>
          </div>

          <p className="mt-5 text-micro text-mute">
            Vos coordonnées servent uniquement à répondre à cette demande. Elles ne sont ni vendues,
            ni utilisées pour vous inscrire à quoi que ce soit sans votre accord.{" "}
            <TextLink href="/politique-de-confidentialite" className="text-mute hover:text-mist">
              Politique de confidentialité
            </TextLink>
            .
          </p>
        </aside>
      </Container>
    </>
  );
}
