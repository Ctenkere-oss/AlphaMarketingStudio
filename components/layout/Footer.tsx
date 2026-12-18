"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { footerNav } from "@/content/nav";
import { site } from "@/content/site";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/Button";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { ButtonLink } from "@/components/ui/Button";
import { footerEn } from "@/content/en";
import { estAnglais } from "@/lib/langue";

/**
 * Pied de page : infolettre, navigation, coordonnées.
 *
 * Il portait aussi une « déclaration finale » sur l'audit gratuit,
 * retirée en décembre 2026 avec la formule d'audit. Chaque page porte
 * désormais son propre appel à l'action, et l'en-tête garde le bouton
 * « Prendre un rendez-vous » sur tout le site.
 *
 * Seuls les liens sociaux renseignés dans content/site.ts sont affichés :
 * aujourd'hui Instagram, Facebook et LinkedIn ; TikTok reste vide.
 */
export function Footer() {
  const year = new Date().getFullYear();
  // Version anglaise : l'infolettre (en français) laisse la place à un
  // appel à réserver, et les liens mènent aux pages de /en.
  const path = usePathname().replace(/\/$/, "") || "/";
  const en = estAnglais(path);
  const credits: Record<string, string> = {
    "/": "Sélection de vidéos réalisées par",
    "/en": "Selected videos by",
    "/portfolio": "La capsule avec Rama et les visites immobilières ont été réalisées par",
    "/en/portfolio": "The video featuring Rama and the property tours were produced by",
    "/services/tournage-video-marketing": "Vidéos réalisées par",
    "/en/services/video-production": "Videos produced by",
    "/services/publicite-meta": "Notre partenaire en production vidéo",
    "/en/services/meta-ads": "Our video production partner",
    "/services/gestion-reseaux-sociaux": "Notre partenaire en production vidéo",
    "/en/services/social-media-management": "Our video production partner",
  };
  const credit = credits[path];
  const groupes = en ? footerEn.groups : footerNav;

  return (
    <footer className="relative isolate overflow-hidden border-t border-line bg-ink-sunken">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[34rem]
                   bg-[radial-gradient(60rem_26rem_at_50%_100%,var(--color-indigo)_0%,transparent_68%)]
                   opacity-20"
      />

      <Container className="py-section">
        <div className="grid-12 gap-y-shelf">
          {en ? (
            <div lang="en-CA" className="col-span-12 max-w-read lg:col-span-4">
              <p className="font-display text-display-3 text-bone">{footerEn.title}</p>
              <p className="mt-5 text-small text-mist">{footerEn.body}</p>
              <ButtonLink href="/en/book" className="mt-8">
                {footerEn.cta}
              </ButtonLink>
            </div>
          ) : (
            <div className="col-span-12 max-w-read lg:col-span-4">
              <p className="font-display text-display-3 text-bone">
                Une infolettre courte, deux fois par mois.
              </p>
              <p className="mt-5 text-small text-mist">
                Ce que nous voyons passer dans les comptes publicitaires que nous gérons : ce qui coûte cher,
                ce qui fonctionne encore, ce qui a cessé de fonctionner. Rien à vendre dans neuf
                courriels sur dix.
              </p>
              <NewsletterForm source="footer" cta="Je m'inscris" className="mt-8" />
            </div>
          )}

          <div className="col-span-12 grid gap-shelf sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
            {groupes.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h3 className="text-small font-semibold text-bone">{group.title}</h3>
                <ul className="mt-2">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-flex min-h-11 items-center text-small text-mist
                                   transition-colors hover:text-bone"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {credit && (
          <p className="mt-10 text-small text-mist">
            {credit}{" "}
            <TextLink href="https://www.ac-production.com/" standalone>
              AC Productions
              <span aria-hidden="true">&nbsp;↗</span>
              <span className="sr-only">{en ? " (opens in a new tab)" : " (s’ouvre dans un nouvel onglet)"}</span>
            </TextLink>
          </p>
        )}
        <div className="mt-shelf flex flex-col gap-6 border-t border-line pt-8 text-micro text-mute md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-mist">
              {site.name} — {en ? footerEn.tagline : site.tagline}.
            </p>
            {en ? (
              <p>{footerEn.area}</p>
            ) : (
              <p>
                {site.city}, {site.regionName}. Dessert {site.areaServed.slice(0, 3).join(", ")} et la
                Rive-Nord.
              </p>
            )}
            <p>
              <TextLink href={`mailto:${site.email}`} standalone className="text-mute hover:text-mist">
                {site.email}
              </TextLink>
              {site.phone ? (
                <>
                  {" — "}
                  <TextLink
                    href={`tel:${site.phoneTel}`}
                    standalone
                    className="text-mute hover:text-mist"
                  >
                    {site.phone}
                  </TextLink>
                </>
              ) : null}
            </p>
            {site.neq ? <p>NEQ {site.neq}</p> : null}
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <SocialLinks className="md:justify-end" />
            <p>
              © {year} {site.legalName}. {en ? footerEn.rights : "Tous droits réservés."}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
