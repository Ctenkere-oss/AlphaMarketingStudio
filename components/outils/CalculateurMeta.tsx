"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";

/*
 * Calculateur de budget Meta — méthode de l'article
 * « Combien coûte une campagne Meta Ads pour une PME au Québec » :
 * on part de ce que vaut un client pour trouver le coût par demande
 * acceptable, puis on le compare au coût par demande estimé.
 * Toutes les valeurs par défaut sont des exemples, modifiables.
 */

const champ =
  "w-full min-h-11 rounded-control border border-line-strong bg-ink-panel px-3.5 py-2.5 " +
  "text-body text-bone tabular-nums transition-colors hover:border-white/22 focus:border-link focus:outline-none";

const argent = (n: number) =>
  Number.isFinite(n)
    ? `${Math.round(n).toLocaleString("fr-CA")} $`
    : "—";
const nombre = (n: number) => (Number.isFinite(n) ? Math.round(n).toLocaleString("fr-CA") : "—");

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

export function CalculateurMeta() {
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

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
      <form onSubmit={(e) => e.preventDefault()} className="space-y-10" aria-label="Vos chiffres">
        <fieldset className="space-y-5">
          <legend className="font-display text-title font-bold text-bone">1. Ce que vaut un client</legend>
          <Nombre
            label="Valeur d'un client sur toute la relation"
            aide="Pas une seule vente : tout ce qu'un client vous achète en moyenne, par exemple sur deux ans."
            valeur={valeurClient}
            onChange={setValeurClient}
            pas={50}
            suffixe="$"
          />
          <Nombre label="Votre marge" valeur={marge} onChange={setMarge} max={100} suffixe="%" />
          <Nombre
            label="Part de la marge que vous acceptez de consacrer à trouver un client"
            aide="Le tiers est un point de départ prudent."
            valeur={part}
            onChange={setPart}
            max={100}
            suffixe="%"
          />
          <Nombre
            label="Demandes qui deviennent des clients"
            aide="Si vous signez une demande sur quatre, inscrivez 25 %."
            valeur={signature}
            onChange={setSignature}
            max={100}
            suffixe="%"
          />
        </fieldset>

        <fieldset className="space-y-5">
          <legend className="font-display text-title font-bold text-bone">2. Votre campagne</legend>
          <Nombre
            label="Budget publicitaire par jour"
            aide="Payé directement à Meta. Notre règle de base : au moins 20 $ par jour."
            valeur={budgetJour}
            onChange={setBudgetJour}
            pas={5}
            suffixe="$ / jour"
          />
          <Nombre
            label="Coût estimé par demande"
            aide="Exemple : 25 $. Votre coût réel dépend de votre secteur, de votre offre et de votre page. Il se mesure pendant la campagne."
            valeur={coutDemande}
            onChange={setCoutDemande}
            suffixe="$"
          />
        </fieldset>
      </form>

      <section
        aria-labelledby="resultat"
        aria-live="polite"
        className="h-fit rounded-frame border border-line bg-ink-raised p-6 sm:p-8 lg:sticky lg:top-24"
      >
        <h2 id="resultat" className="font-display text-title font-bold text-bone">
          Résultat
        </h2>
        <dl className="mt-6 divide-y divide-line">
          {[
            ["Ce qu'un client vous rapporte", argent(profitClient)],
            ["Ce que vous pouvez payer pour un client", argent(maxClient)],
            ["Coût maximal acceptable par demande", argent(maxDemande)],
            ["Budget publicitaire par mois (30 jours)", argent(budgetMois)],
            ["Demandes estimées par mois", nombre(demandes)],
            ["Clients estimés par mois", nombre(clients)],
            ["Coût estimé par client", argent(coutClient)],
          ].map(([t, v]) => (
            <div key={t} className="flex items-baseline justify-between gap-4 py-3">
              <dt className="text-small text-mist">{t}</dt>
              <dd className="font-display text-body font-bold text-bone tabular-nums">{valide ? v : "—"}</dd>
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
              ? `Viable : à ${argent(coutDemande)} par demande, vous restez sous votre maximum de ${argent(maxDemande)}.`
              : `Pas rentable tel quel : ${argent(coutDemande)} par demande dépasse votre maximum de ${argent(maxDemande)}. Ce n'est pas le ciblage qu'il faut revoir, mais l'offre ou la page.`}
          </p>
        ) : (
          <p className="mt-6 text-small text-mute">Remplissez tous les champs avec des nombres positifs.</p>
        )}

        {sousMinimum ? (
          <p className="mt-4 text-small text-mist">
            Sous 20 $ par jour, une campagne accumule trop peu de demandes pour qu&apos;on puisse en tirer des
            conclusions. Mieux vaut d&apos;abord investir dans votre fiche Google et votre page d&apos;arrivée.
          </p>
        ) : null}

        <p className="mt-6 text-micro text-mute">
          Estimation à titre indicatif, à partir de vos propres chiffres. Elle ne constitue pas une promesse de
          résultat.
        </p>
      </section>
    </div>
  );
}
