"use client";

import { useEffect, useRef, useState } from "react";
import { Button, TextLink } from "@/components/ui/Button";
import { site } from "@/content/site";

type State = "repos" | "chargement" | "pret" | "echec";

const textes = {
  fr: {
    choisir: "Choisir un moment",
    explication:
      "Le calendrier est fourni par Square. L'afficher charge un service externe qui dépose ses propres témoins — c'est pourquoi il ne se charge pas tout seul.",
    afficher: "Afficher le calendrier",
    eviter: "Vous préférez éviter ? Écrivez-nous à",
    eviterFin: "et nous vous proposons deux ou trois créneaux.",
    chargement: "Chargement du calendrier…",
    echecTitre: "Le calendrier ne s'affiche pas",
    echecTexte:
      "Un bloqueur de publicités empêche souvent ce type de service de se charger. Deux solutions, aussi rapides l'une que l'autre :",
    directe: "Ouvrir la page de réservation directement :",
    directeLien: "réserver sur Square",
    ecrire: "Nous écrire à",
    ecrireFin: (delai: string) => `— nous répondons sous ${delai} avec deux ou trois créneaux.`,
    delai: site.responseTime,
  },
  en: {
    choisir: "Pick a time",
    explication:
      "The calendar is provided by Square. Showing it loads an outside service that sets its own cookies — that's why it doesn't load on its own.",
    afficher: "Show the calendar",
    eviter: "Rather not? Email us at",
    eviterFin: "and we'll suggest two or three time slots.",
    chargement: "Loading the calendar…",
    echecTitre: "The calendar isn't showing",
    echecTexte: "An ad blocker often stops this kind of service from loading. Two equally quick options:",
    directe: "Open the booking page directly:",
    directeLien: "book on Square",
    ecrire: "Email us at",
    ecrireFin: (delai: string) => `— we reply within ${delai} with two or three time slots.`,
    delai: "2 business days",
  },
};

/**
 * Intégration du calendrier Square Appointments.
 *
 * Le script n'est chargé qu'après un clic explicite du visiteur.
 * Deux raisons :
 *
 * 1. Loi 25 — c'est un script tiers qui dépose ses propres témoins.
 *    Le reste du site n'en charge aucun avant consentement ; ce
 *    calendrier ne fait pas exception. Le clic EST le consentement, et
 *    il porte sur ce service précis, demandé par la personne elle-même.
 * 2. Performance — un script tiers dans le chemin critique coûte le
 *    LCP de la page. Ici il ne coûte rien tant qu'on ne le demande pas.
 *
 * Le script est inséré DANS le conteneur : les intégrations Square se
 * placent à l'endroit de leur propre balise via `document.currentScript`,
 * qui est bien renseigné pour un script créé avec `createElement`.
 */
export function SquareBooking({ langue = "fr" }: { langue?: "fr" | "en" }) {
  const t = textes[langue];
  const [state, setState] = useState<State>("repos");
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state !== "chargement" || !container.current) return;
    const cible = container.current;

    // Certaines intégrations tierces écrivent encore avec `document.write`.
    // Appelé après le chargement de la page, il effacerait tout le
    // document. On le détourne vers le conteneur le temps du chargement.
    const ecrireOrigine = document.write;
    const ecrireLnOrigine = document.writeln;
    const rediriger = (...morceaux: string[]) => {
      cible.insertAdjacentHTML("beforeend", morceaux.join(""));
    };
    document.write = rediriger as typeof document.write;
    document.writeln = rediriger as typeof document.writeln;

    const restaurer = () => {
      document.write = ecrireOrigine;
      document.writeln = ecrireLnOrigine;
    };

    const script = document.createElement("script");
    script.src = site.booking.scriptSrc;
    script.async = true;
    script.onload = () => {
      restaurer();
      setState("pret");
    };
    script.onerror = () => {
      restaurer();
      setState("echec");
    };
    cible.appendChild(script);

    // Filet de sécurité : script chargé mais rien d'affiché (bloqueur de
    // traceurs, changement d'API côté Square). On propose le repli.
    const verification = window.setTimeout(() => {
      const rendu = cible.querySelector("iframe, [class*='square'], [id*='square']");
      if (!rendu) setState("echec");
    }, 8000);

    return () => {
      window.clearTimeout(verification);
      restaurer();
    };
  }, [state]);

  const urlDirecte = site.booking.directUrl.startsWith("http")
    ? site.booking.directUrl
    : "";

  return (
    <div className="surface rounded-frame p-6 sm:p-8">
      {state === "repos" ? (
        <div className="max-w-md">
          <h2 className="font-display text-subtitle font-bold text-bone">{t.choisir}</h2>
          <p className="mt-3 text-small text-mist">{t.explication}</p>
          <Button size="lg" className="mt-6" onClick={() => setState("chargement")}>
            {t.afficher}
          </Button>
          <p className="mt-4 text-micro text-mute">
            {t.eviter} <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink> {t.eviterFin}
          </p>
        </div>
      ) : null}

      {state === "chargement" ? (
        <p role="status" className="text-small text-mist">
          {t.chargement}
        </p>
      ) : null}

      {state === "echec" ? (
        <div className="max-w-md">
          <h2 className="font-display text-subtitle font-bold text-bone">{t.echecTitre}</h2>
          <p className="mt-3 text-small text-mist">{t.echecTexte}</p>
          <ul className="mt-4 space-y-2.5 text-small text-mist">
            {urlDirecte ? (
              <li className="relative pl-5">
                <span
                  aria-hidden="true"
                  className="absolute top-[0.62em] left-0 size-1.5 rounded-full bg-accent"
                />
                {t.directe} <TextLink href={urlDirecte}>{t.directeLien}</TextLink>
              </li>
            ) : null}
            <li className="relative pl-5">
              <span
                aria-hidden="true"
                className="absolute top-[0.62em] left-0 size-1.5 rounded-full bg-accent"
              />
              {t.ecrire} <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>{" "}
              {t.ecrireFin(t.delai)}
            </li>
          </ul>
        </div>
      ) : null}

      {/* Le script s'insère ici, jamais ailleurs. */}
      <div ref={container} className={state === "pret" ? "min-h-[520px]" : ""} />
    </div>
  );
}
