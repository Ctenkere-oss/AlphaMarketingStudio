"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Lock } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { CheckboxField, Honeypot, TextArea, TextField } from "@/components/ui/Field";
import { Turnstile } from "@/components/Turnstile";
import {
  FORFAITS_JESS,
  nomsForfaits,
  questionsPour,
  type CleForfaitJess,
  type QuestionJess,
} from "@/content/jess-demarrage";
import { lienRemboursement, liensPaiement, paiement } from "@/content/paiements";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { erreursReponses, fieldErrors, jessSchema } from "@/lib/validation";
import { suivre } from "@/lib/suivi";

/**
 * Questionnaire de démarrage de JESS. Même formulaire pour les trois
 * forfaits ; les questions changent selon le forfait choisi. Après l'envoi :
 * paiement par carte (Essentiel, Pro, quand les liens Stripe existent) ou
 * prise de rendez-vous (Premium).
 */

type Reponses = Record<string, string | string[]>;
type Etat = "idle" | "envoi" | "succes";

const carte =
  "flex min-h-11 cursor-pointer items-center gap-3 rounded-control border border-line-strong bg-ink-panel " +
  "px-3.5 py-2.5 text-small text-mist transition-colors hover:border-white/22 " +
  "has-[:checked]:border-link has-[:checked]:bg-indigo/12 has-[:checked]:text-bone " +
  "has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-link";

const montant = (n: number) => `${n.toLocaleString("fr-CA")} $`;

function Legende({ children, requis }: { children: React.ReactNode; requis: boolean }) {
  return (
    <legend className="mb-2 text-small font-medium text-bone">
      {children}
      {requis ? (
        <span className="ml-1 text-mute" aria-hidden="true">
          *
        </span>
      ) : (
        <span className="ml-2 text-micro font-normal text-mute">facultatif</span>
      )}
    </legend>
  );
}

function Question({
  q,
  forfait,
  valeur,
  erreur,
  onChange,
}: {
  q: QuestionJess;
  forfait: CleForfaitJess;
  valeur: string | string[] | undefined;
  erreur?: string;
  onChange: (v: string | string[]) => void;
}) {
  const requis = Boolean(q.requisPour?.includes(forfait));
  const errId = `${useId()}-erreur`;

  if (q.type === "texte" || q.type === "long") {
    const commun = {
      label: q.libelle,
      name: q.id,
      required: requis,
      hint: q.aide,
      error: erreur,
      placeholder: q.placeholder,
      value: typeof valeur === "string" ? valeur : "",
    };
    return q.type === "texte" ? (
      <TextField {...commun} maxLength={200} onChange={(e) => onChange(e.target.value)} />
    ) : (
      <TextArea {...commun} rows={3} maxLength={2000} onChange={(e) => onChange(e.target.value)} />
    );
  }

  const choisis = Array.isArray(valeur) ? valeur : valeur ? [valeur] : [];
  return (
    <fieldset aria-describedby={erreur ? errId : undefined} data-champ={q.id}>
      <Legende requis={requis}>{q.libelle}</Legende>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {q.options?.map((o) => (
          <label key={o} className={carte}>
            <input
              type={q.type === "multi" ? "checkbox" : "radio"}
              name={q.id}
              value={o}
              checked={choisis.includes(o)}
              onChange={(e) =>
                q.type === "multi"
                  ? onChange(e.target.checked ? [...choisis, o] : choisis.filter((x) => x !== o))
                  : onChange(o)
              }
              className="size-4 shrink-0 accent-indigo-deep"
            />
            <span>{o}</span>
          </label>
        ))}
      </div>
      {erreur ? (
        <p id={errId} className="mt-2 text-micro font-medium text-danger">
          {erreur}
        </p>
      ) : null}
    </fieldset>
  );
}

/** Étape suivante après l'envoi : paiement (Essentiel, Pro) ou rendez-vous (Premium). */
function Suite({ forfait }: { forfait: CleForfaitJess }) {
  const f = nomsForfaits[forfait];
  if (forfait === "jess-premium") {
    return (
      <div className="rounded-frame border border-indigo/45 bg-ink-raised p-7 sm:p-9">
        <p className="text-micro text-mute">Réponses reçues · {f.nom}</p>
        <h2 className="mt-3 font-display text-title font-bold text-bone">Dernière étape : votre rendez-vous</h2>
        <p className="mt-3 max-w-xl text-mist">
          Une installation sur mesure demande de bien connaître votre entreprise. Choisissez le moment de votre appel
          de 30 minutes : on complète vos réponses ensemble et on prépare votre JESS.
        </p>
        <ButtonLink href="/reservation" size="lg" className="mt-6">
          Prendre rendez-vous
        </ButtonLink>
      </div>
    );
  }

  const avec = liensPaiement[forfait];
  const sans = liensPaiement[`${forfait}-sans-engagement`];
  return (
    <div className="rounded-frame border border-indigo/45 bg-ink-raised p-7 sm:p-9">
      <p className="text-micro text-mute">Réponses reçues · {f.nom}</p>
      {avec ? (
        <>
          <h2 className="mt-3 font-display text-title font-bold text-bone">Dernière étape : activer votre abonnement</h2>
          <p className="mt-3 max-w-xl text-mist">
            Le prix par mois est le même dans les deux cas : {montant(f.prix)}. Seule l&apos;installation change.
          </p>
          <div className="mt-6 grid gap-3 sm:max-w-md">
            <ButtonLink href={avec} memeOnglet size="lg">
              <Lock aria-hidden="true" className="size-4" strokeWidth={2.25} />
              Avec 3 mois d&apos;engagement · installation gratuite
            </ButtonLink>
            {sans ? (
              <ButtonLink href={sans} memeOnglet size="md" variant="secondary">
                Sans engagement · {montant(f.installation)} d&apos;installation, une seule fois
              </ButtonLink>
            ) : null}
          </div>
          <p className="mt-4 text-micro text-mute">
            {paiement.fr.securite}{" "}
            <Link href={lienRemboursement} className="underline underline-offset-4 hover:text-bone">
              {paiement.fr.remboursement}
            </Link>
          </p>
        </>
      ) : (
        <>
          <h2 className="mt-3 font-display text-title font-bold text-bone">Merci, vos réponses sont arrivées</h2>
          <p className="mt-3 max-w-xl text-mist">
            Nous vous écrivons sous 48 h ouvrables pour activer votre abonnement et fixer l&apos;installation.
          </p>
        </>
      )}
    </div>
  );
}

export function FormulaireJess({ forfaitInitial }: { forfaitInitial: CleForfaitJess }) {
  const [forfait, setForfait] = useState<CleForfaitJess>(forfaitInitial);
  const [reponses, setReponses] = useState<Reponses>({});
  const [identite, setIdentite] = useState({ nom: "", courriel: "", telephone: "" });
  const [consentement, setConsentement] = useState(false);
  const [token, setToken] = useState<string>();
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [etat, setEtat] = useState<Etat>("idle");

  const sections = questionsPour(forfait);

  const focusPremiere = (cles: string[]) => {
    const premiere = cles[0];
    if (!premiere) return;
    const el = document.querySelector<HTMLElement>(`[name="${premiere}"], [data-champ="${premiere}"] input`);
    el?.focus();
  };

  async function envoyer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const donnees = {
      forfait,
      ...identite,
      reponses,
      consentement,
      site_web_secondaire: (form.elements.namedItem("site_web_secondaire") as HTMLInputElement | null)?.value ?? "",
      turnstileToken: token,
    };
    const verif = jessSchema.safeParse(donnees);
    if (!verif.success) {
      // Les réponses sont vérifiées à part : zod saute les règles d'ensemble
      // tant qu'un champ de base (nom, courriel) est invalide.
      const errs = { ...fieldErrors(verif.error), ...erreursReponses(forfait, reponses) };
      setErreurs(errs);
      setMessage("Quelques réponses demandent une correction.");
      focusPremiere(Object.keys(errs));
      return;
    }
    setErreurs({});
    setMessage("");
    setEtat("envoi");
    try {
      const r = await fetch("/api/jess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(donnees),
      });
      const corps = (await r.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: Record<string, string> };
      if (!r.ok || !corps.ok) {
        if (corps.errors) {
          setErreurs(corps.errors);
          focusPremiere(Object.keys(corps.errors));
        }
        setMessage(corps.message ?? "L'envoi n'a pas abouti. Réessayez, ou écrivez-nous directement.");
        setEtat("idle");
        return;
      }
      suivre("Lead", "jess");
      setEtat("succes");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setMessage(`Connexion interrompue. Réessayez, ou écrivez-nous à ${site.email}.`);
      setEtat("idle");
    }
  }

  if (etat === "succes") return <Suite forfait={forfait} />;

  return (
    <form onSubmit={envoyer} noValidate className="space-y-12">
      <fieldset>
        <Legende requis>Votre forfait</Legende>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {FORFAITS_JESS.map((cle) => (
            <label key={cle} className={cn(carte, "flex-col items-start gap-1")}>
              <span className="flex items-center gap-3">
                <input
                  type="radio"
                  name="forfait"
                  value={cle}
                  checked={forfait === cle}
                  onChange={() => setForfait(cle)}
                  className="size-4 shrink-0 accent-indigo-deep"
                />
                <span className="font-semibold text-bone">{nomsForfaits[cle].nom}</span>
              </span>
              <span className="pl-7 text-micro text-mute">{montant(nomsForfaits[cle].prix)} / mois</span>
            </label>
          ))}
        </div>
        <p className="mt-3 text-micro text-mute">
          {forfait === "jess-premium"
            ? "Premium : quelques questions pour commencer, puis un rendez-vous pour le reste."
            : forfait === "jess-pro"
              ? "Pro : vos réponses préparent presque toute l'installation ; on règle le reste à l'appel d'accueil."
              : "Essentiel : vos réponses suffisent pour installer JESS."}
        </p>
      </fieldset>

      <section className="space-y-6">
        <h2 className="font-display text-subtitle font-bold text-bone">Vos coordonnées</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          <TextField
            label="Votre nom"
            name="nom"
            required
            autoComplete="name"
            value={identite.nom}
            error={erreurs.nom}
            onChange={(e) => setIdentite({ ...identite, nom: e.target.value })}
          />
          <TextField
            label="Téléphone"
            name="telephone"
            type="tel"
            required
            autoComplete="tel"
            value={identite.telephone}
            error={erreurs.telephone}
            onChange={(e) => setIdentite({ ...identite, telephone: e.target.value })}
          />
          <TextField
            label="Courriel"
            name="courriel"
            type="email"
            required
            autoComplete="email"
            className="sm:col-span-2"
            value={identite.courriel}
            error={erreurs.courriel}
            onChange={(e) => setIdentite({ ...identite, courriel: e.target.value })}
          />
        </div>
      </section>

      {sections.map((s) => (
        <section key={s.titre} className="space-y-6">
          <h2 className="font-display text-subtitle font-bold text-bone">{s.titre}</h2>
          {s.questions.map((q) => (
            <Question
              key={q.id}
              q={q}
              forfait={forfait}
              valeur={reponses[q.id]}
              erreur={erreurs[q.id]}
              onChange={(v) => setReponses((r) => ({ ...r, [q.id]: v }))}
            />
          ))}
        </section>
      ))}

      <div className="space-y-6">
        <CheckboxField
          name="consentement"
          checked={consentement}
          onChange={(e) => setConsentement(e.target.checked)}
          error={erreurs.consentement}
          label="J'accepte qu'Alpha Marketing Studio utilise ces réponses pour préparer JESS et me contacter."
        />
        <Honeypot />
        <Turnstile onToken={setToken} />
        {message ? (
          <p role="alert" className="text-small font-medium text-danger">
            {message}
          </p>
        ) : null}
        <Button type="submit" size="lg" disabled={etat === "envoi"} className="w-full sm:w-auto">
          {etat === "envoi"
            ? "Envoi…"
            : forfait === "jess-premium"
              ? "Envoyer et prendre rendez-vous"
              : liensPaiement[forfait]
                ? "Envoyer et passer au paiement"
                : "Envoyer mes réponses"}
        </Button>
        <p className="text-micro text-mute">
          Vos réponses servent seulement à préparer votre JESS.{" "}
          <Link href="/politique-de-confidentialite" className="underline underline-offset-4 hover:text-bone">
            Politique de confidentialité
          </Link>
        </p>
      </div>
    </form>
  );
}
