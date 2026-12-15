"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { estAnglais } from "@/lib/langue";

type Lien = { href: string; label: string };

const textes = {
  fr: {
    titre: "Cette page n'existe pas",
    corps:
      "Un lien brisé, une adresse mal recopiée, ou une page que nous avons retirée. Dans tous les cas, ce n'est pas de votre faute — et ça se répare en un clic.",
    nav: "Pages principales",
    peutEtre: "Ce que vous cherchiez, peut-être",
    accueil: { href: "/", label: "Retour à l'accueil" },
    contact: { href: "/contact", label: "Nous écrire" },
  },
  en: {
    titre: "This page doesn't exist",
    corps:
      "A broken link, a mistyped address, or a page we removed. Either way, it's not your fault — and it's fixed in one click.",
    nav: "Main pages",
    peutEtre: "Maybe you were looking for",
    accueil: { href: "/en", label: "Back to the home page" },
    contact: { href: "/en/contact", label: "Contact us" },
  },
};

/** Contenu de la page 404, en anglais sous /en, en français ailleurs. */
export function Introuvable({ liensFr, liensEn }: { liensFr: Lien[]; liensEn: Lien[] }) {
  const en = estAnglais(usePathname() ?? "");
  const t = en ? textes.en : textes.fr;
  const liens = en ? liensEn : liensFr;
  return (
    <div lang={en ? "en-CA" : undefined}>
      <h1 className="mt-6 text-display-2 text-bone">{t.titre}</h1>
      <p className="mt-5 text-lead text-mist">{t.corps}</p>

      <nav aria-label={t.nav} className="mt-10">
        <h2 className="text-small font-semibold text-bone">{t.peutEtre}</h2>
        <ul className="mt-4 border-t border-line">
          {liens.map((lien) => (
            <li key={lien.href} className="border-b border-line">
              <Link href={lien.href} className="block py-3.5 text-small text-mist transition-colors hover:text-bone">
                {lien.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={t.accueil.href} size="lg">
          {t.accueil.label}
        </ButtonLink>
        <ButtonLink href={t.contact.href} size="lg" variant="secondary">
          {t.contact.label}
        </ButtonLink>
      </div>
    </div>
  );
}
