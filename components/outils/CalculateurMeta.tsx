"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";

/*
 * Calculateur de budget Meta — méthode de l'article
 * « Combien coûte une campagne Meta Ads pour une entreprise au Québec » :
 * on part de ce que vaut un client pour trouver le coût par demande
 * acceptable, puis on le compare au coût par demande estimé.
 * Toutes les valeurs par défaut sont des exemples, modifiables.
 * Bilingue : `langue="en"` sur la page /en/meta-budget-calculator.
 */

const champ =
  "w-full min-h-11 rounded-control border border-line-strong bg-ink-panel px-3.5 py-2.5 " +
  "text-body text-bone tabular-nums transition-colors hover:border-white/22 focus:border-link focus:outline-none";

const T = {
  fr: {
    argent: (n: string) => `${n} $`,
    locale: "fr-CA",
    formulaire: "Vos chiffres",
    bloc1: "1. Ce que vaut un client",
    valeur: "Valeur d'un client sur toute la relation",
    valeurAide: "Pas une seule vente : tout ce qu'un client vous achète en moyenne, par exemple sur deux ans.",
    marge: "Votre marge",
    part: "Part de la marge que vous acceptez de consacrer à trouver un client",
    partAide: "Le tiers est un point de départ prudent.",
    signature: "Demandes qui deviennent des clients",
    signatureAide: "Si vous signez une demande sur quatre, inscrivez 25 %.",
    bloc2: "2. Votre campagne",
    budget: "Budget publicitaire par jour",
    budgetAide: "Payé directement à Meta. Notre règle de base : au moins 20 $ par jour.",
    parJour: "$ / jour",
    cout: "Coût estimé par demande",
    coutAide:
      "Exemple : 25 $. Votre coût réel dépend de votre secteur, de votre offre et de votre page. Il se mesure pendant la campagne.",
    resultat: "Résultat",
    lignes: [
      "Ce qu'un client vous rapporte",
      "Ce que vous pouvez payer pour un client",
      "Coût maximal acceptable par demande",
      "Budget publicitaire par mois (30 jours)",
      "Demandes estimées par mois",
      "Clients estimés par mois",
      "Coût estimé par client",
    ],
    viable: (c: string, m: string) => `Viable : à ${c} par demande, vous restez sous votre maximum de ${m}.`,
    pasViable: (c: string, m: string) =>
      `Pas rentable tel quel : ${c} par demande dépasse votre maximum de ${m}. Ce n'est pas le ciblage qu'il faut revoir, mais l'offre ou la page.`,
    remplir: "Remplissez tous les champs avec des nombres positifs.",
    minimum:
      "Sous 20 $ par jour, une campagne accumule trop peu de demandes pour qu'on puisse en tirer des conclusions. Mieux vaut d'abord investir dans votre fiche Google et votre page d'arrivée.",
    avertissement:
      "Estimation à titre indicatif, à partir de vos propres chiffres. Elle ne constitue pas une promesse de résultat.",
  },
  en: {
    argent: (n: string) => `$${n}`,
    locale: "en-CA",
    formulaire: "Your numbers",
    bloc1: "1. What a customer is worth",
    valeur: "Value of a customer over the whole relationship",
    valeurAide: "Not a single sale: everything a customer buys from you on average, for example over two years.",
    marge: "Your margin",
    part: "Share of the margin you're willing to spend to win a customer",
    partAide: "One third is a cautious starting point.",
    signature: "Leads that become customers",
    signatureAide: "If you sign one lead in four, enter 25%.",
    bloc2: "2. Your campaign",
    budget: "Ad budget per day",
    budgetAide: "Paid directly to Meta. Our baseline: at least $20 a day.",
    parJour: "$ / day",
    cout: "Estimated cost per lead",
    coutAide:
      "Example: $25. Your real cost depends on your industry, your offer and your page. It's measured during the campaign.",
    resultat: "Result",
    lignes: [
      "What a customer brings you",
      "What you can pay to win a customer",
      "Maximum acceptable cost per lead",
      "Ad budget per month (30 days)",
      "Estimated leads per month",
      "Estimated customers per month",
      "Estimated cost per customer",
    ],
    viable: (c: string, m: string) => `Viable: at ${c} per lead, you stay under your maximum of ${m}.`,
    pasViable: (c: string, m: string) =>
      `Not profitable as is: ${c} per lead is above your maximum of ${m}. It's not the targeting that needs work, it's the offer or the page.`,
    remplir: "Fill in every field with positive numbers.",
    minimum:
      "Under $20 a day, a campaign collects too few leads to draw any conclusions. Better to invest first in your Google profile and your landing page.",
    avertissement: "An estimate for guidance only, based on your own numbers. It is not a promise of results.",
  },
};

function Nombre({
  label,
  aide,
  valeur,
  onChange,
  min = 0,
  max,
  pas = 1,
  suffixe,
}: {
  label: string;
  aide?: string;
  valeur: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  pas?: number;
  suffixe: string;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-small font-medium text-bone">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={pas}
          value={Number.isFinite(valeur) ? valeur : ""}
          onChange={(e) => onChange(e.target.value === "" ? NaN : Number(e.target.value))}
          aria-describedby={aide ? `${id}-aide` : undefined}
          className={champ}
        />
        <span className="shrink-0 text-small text-mist">{suffixe}</span>
      </div>
      {aide ? (
        <p id={`${id}-aide`} className="text-micro text-mute">
          {aide}
        </p>
      ) : null}
    </div>
  );
}

export function CalculateurMeta({ langue = "fr" }: { langue?: "fr" | "en" }) {
  const t = T[langue];
  const argent = (n: number) =>
    Number.isFinite(n) ? t.argent(Math.round(n).toLocaleString(t.locale)) : "—";
  const nombre = (n: number) => (Number.isFinite(n) ? Math.round(n).toLocaleString(t.locale) : "—");

  const [valeurClient, setValeurClient] = useState(1200);
  const [marge, setMarge] = useState(40);
  const [part, setPart] = useState(33);
  const [signature, setSignature] = useState(25);
  const [budgetJour, setBudgetJour] = useState(20);
  const [coutDemande, setCoutDemande] = useState(25);

  const profitClient = (valeurClient * marge) / 100;
  const maxClient = (profitClient * part) / 100;
  const maxDemande = (maxClient * signature) / 100;
  const budgetMois = budgetJour * 30;
  const demandes = coutDemande > 0 ? budgetMois / coutDemande : NaN;
  const clients = (demandes * signature) / 100;
  const coutClient = signature > 0 ? coutDemande / (signature / 100) : NaN;

  const valide = [valeurClient, marge, part, signature, budgetJour, coutDemande].every(
    (v) => Number.isFinite(v) && v > 0,
  );
  const viable = valide && coutDemande <= maxDemande;
  const sousMinimum = Number.isFinite(budgetJour) && budgetJour < 20;
  const valeurs = [
    argent(profitClient),
    argent(maxClient),
    argent(maxDemande),
    argent(budgetMois),
    nombre(demandes),
    nombre(clients),
    argent(coutClient),
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
      <form onSubmit={(e) => e.preventDefault()} className="space-y-10" aria-label={t.formulaire}>
        <fieldset className="space-y-5">
          <legend className="font-display text-title font-bold text-bone">{t.bloc1}</legend>
          <Nombre
            label={t.valeur}
            aide={t.valeurAide}
            valeur={valeurClient}
            onChange={setValeurClient}
            pas={50}
            suffixe="$"
          />
          <Nombre label={t.marge} valeur={marge} onChange={setMarge} max={100} suffixe="%" />
          <Nombre label={t.part} aide={t.partAide} valeur={part} onChange={setPart} max={100} suffixe="%" />
          <Nombre
            label={t.signature}
            aide={t.signatureAide}
            valeur={signature}
            onChange={setSignature}
            max={100}
            suffixe="%"
          />
        </fieldset>

        <fieldset className="space-y-5">
          <legend className="font-display text-title font-bold text-bone">{t.bloc2}</legend>
          <Nombre
            label={t.budget}
            aide={t.budgetAide}
            valeur={budgetJour}
            onChange={setBudgetJour}
            pas={5}
            suffixe={t.parJour}
          />
          <Nombre label={t.cout} aide={t.coutAide} valeur={coutDemande} onChange={setCoutDemande} suffixe="$" />
        </fieldset>
      </form>

      <section
        aria-labelledby="resultat"
        aria-live="polite"
        className="h-fit rounded-frame border border-line bg-ink-raised p-6 sm:p-8 lg:sticky lg:top-24"
      >
        <h2 id="resultat" className="font-display text-title font-bold text-bone">
          {t.resultat}
        </h2>
        <dl className="mt-6 divide-y divide-line">
          {t.lignes.map((libelle, i) => (
            <div key={libelle} className="flex items-baseline justify-between gap-4 py-3">
              <dt className="text-small text-mist">{libelle}</dt>
              <dd className="font-display text-body font-bold text-bone tabular-nums">
                {valide ? valeurs[i] : "—"}
              </dd>
            </div>
          ))}
        </dl>

        {valide ? (
          <p
            className={cn(
              "mt-6 rounded-card border p-4 text-small",
              viable ? "border-ok/40 text-ok" : "border-danger/40 text-danger",
            )}
          >
            {viable
              ? t.viable(argent(coutDemande), argent(maxDemande))
              : t.pasViable(argent(coutDemande), argent(maxDemande))}
          </p>
        ) : (
          <p className="mt-6 text-small text-mute">{t.remplir}</p>
        )}

        {sousMinimum ? <p className="mt-4 text-small text-mist">{t.minimum}</p> : null}

        <p className="mt-6 text-micro text-mute">{t.avertissement}</p>
      </section>
    </div>
  );
}
