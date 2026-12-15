"use client";

import { useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Honeypot, TextField } from "@/components/ui/Field";
import { vignettes } from "@/components/site-web/Vignettes";
import { formulaire1 as F, type Option } from "@/content/site-web";
import { cn } from "@/lib/cn";
import { suivre } from "@/lib/suivi";

/**
 * Formulaire 1 de l'offre de site web.
 *
 * Les 13 questions, dans l'ordre et avec les options de la spec
 * « Website service ($500) — Client intake forms ». Un seul envoi
 * multipart/form-data, directement du navigateur au webhook n8n
 * (FORM1_WEBHOOK_URL, fixé au moment du build) : le logo peut peser
 * 10 Mo, au-delà de ce qu'une fonction serveur de Netlify accepte.
 *
 * Aucun faux « merci » : si l'adresse manque, si n8n refuse ou ne répond
 * pas, la personne voit le courriel et le téléphone du studio.
 */

// TODO : l'adresse du webhook n8n se colle dans la variable d'environnement
// FORM1_WEBHOOK_URL (Netlify → Site configuration → Environment variables),
// puis un nouveau déploiement. Vide tant que le workflow n'existe pas.
const WEBHOOK = process.env.FORM1_WEBHOOK_URL ?? "";

type Etat = "idle" | "envoi" | "succes" | "echec";

/** Ordre des champs dans la page : sert à placer le focus sur la première erreur. */
const ORDRE = [
  "business_name", "contact_name", "email", "phone", "business_type", "website_url",
  "social_links", "logo", "brand_colors", "style", "goal", "language", "call_requested",
  "call_availability", "call_preferred_times", "consent",
];

const carte =
  "flex min-h-11 cursor-pointer items-center gap-3 rounded-control border border-line-strong bg-ink-panel " +
  "px-3.5 py-2.5 text-small text-mist transition-colors hover:border-white/22 " +
  "has-[:checked]:border-link has-[:checked]:bg-indigo/12 has-[:checked]:text-bone " +
  "has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-link";

const champ =
  "w-full min-h-11 rounded-control border border-line-strong bg-ink-panel px-3.5 py-2.5 text-body text-bone " +
  "placeholder:text-mute/80 transition-colors hover:border-white/22 focus:border-link focus:outline-none " +
  "aria-[invalid=true]:border-danger";

const petitBouton =
  "inline-flex min-h-11 items-center rounded-control px-1 text-small font-semibold text-link " +
  "transition-colors hover:text-bone disabled:cursor-not-allowed disabled:opacity-50";

/** Titre d'un groupe de champs, au même style que les étiquettes du site. */
function Legende({ children, requis }: { children: React.ReactNode; requis?: boolean }) {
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

function Erreur({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} className="mt-2 text-micro font-medium text-danger">
      {message}
    </p>
  ) : null;
}

/** Choix unique en cartes cliquables (boutons radio natifs). */
function Choix({
  name,
  legende,
  options,
  requis,
  erreur,
  valeur,
  onChange,
  className,
}: {
  name: string;
  legende: string;
  options: readonly Option[];
  requis?: boolean;
  erreur?: string;
  valeur?: string;
  onChange?: (v: string) => void;
  className?: string;
}) {
  const errId = `${useId()}-erreur`;
  return (
    <fieldset aria-describedby={erreur ? errId : undefined}>
      <Legende requis={requis}>{legende}</Legende>
      <div className={cn("grid gap-2.5 sm:grid-cols-2", className)}>
        {options.map((o) => (
          <label key={o.valeur} className={carte}>
            <input
              type="radio"
              name={name}
              value={o.valeur}
              {...(onChange ? { checked: valeur === o.valeur, onChange: () => onChange(o.valeur) } : {})}
              className="size-4 shrink-0 accent-indigo-deep"
            />
            <span>{o.libelle}</span>
          </label>
        ))}
      </div>
      <Erreur id={errId} message={erreur} />
    </fieldset>
  );
}

export function Formulaire1({ onFermer, onEnvoye }: { onFermer?: () => void; onEnvoye?: () => void }) {
  const [etat, setEtat] = useState<Etat>("idle");
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  const [liens, setLiens] = useState<string[]>([""]);
  const [couleurs, setCouleurs] = useState<string[]>([]);
  const [utiliserExistantes, setUtiliserExistantes] = useState(false);
  const [appel, setAppel] = useState<"" | "yes" | "no">("");
  const formRef = useRef<HTMLFormElement>(null);
  const succesRef = useRef<HTMLDivElement>(null);
  // Verrou synchrone : l'état React ne change qu'au rendu suivant, trop tard
  // pour arrêter un deuxième clic rapide pendant la validation.
  const enCours = useRef(false);
  const uid = useId();

  async function envoyer(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (enCours.current) return; // Pas de double envoi.
    enCours.current = true;
    try {
      await traiter(event.currentTarget);
    } finally {
      enCours.current = false;
    }
  }

  async function traiter(form: HTMLFormElement) {

    const fd = new FormData(form);
    const texte = (nom: string) => String(fd.get(nom) ?? "");

    // Pot-de-miel rempli : un robot. On fait comme si de rien n'était,
    // sans rien envoyer.
    if (texte("site_web_secondaire")) {
      setEtat("succes");
      return;
    }

    const brut = {
      business_name: texte("business_name"),
      contact_name: texte("contact_name"),
      email: texte("email"),
      phone: texte("phone"),
      business_type: texte("business_type"),
      website_url: texte("website_url"),
      social_links: liens.map((l) => l.trim()).filter(Boolean),
      brand_colors: couleurs,
      use_existing_colors: utiliserExistantes,
      style: texte("style"),
      goal: texte("goal"),
      language: texte("language"),
      call_requested: appel,
      call_availability: fd.getAll("call_availability[]").map(String),
      call_preferred_times: texte("call_preferred_times"),
      consent: fd.get("consent") === "on",
    };

    // Même chargement différé que le formulaire de contact : Zod n'entre
    // dans le navigateur qu'au moment d'envoyer.
    const { formulaire1Schema, fieldErrors } = await import("@/lib/validation");
    const resultat = formulaire1Schema.safeParse(brut);
    const nouvellesErreurs: Record<string, string> = resultat.success ? {} : fieldErrors(resultat.error);

    const logo = fd.get("logo");
    const fichier = logo instanceof File && logo.size > 0 ? logo : null;
    if (fichier) {
      const typeOk = fichier.type.startsWith("image/") || fichier.type === "application/pdf";
      if (!typeOk) nouvellesErreurs.logo = "Le logo doit être une image ou un PDF.";
      else if (fichier.size > F.q6.tailleMax) nouvellesErreurs.logo = "Ce fichier dépasse 10 Mo.";
    }

    if (!resultat.success || Object.keys(nouvellesErreurs).length) {
      setErreurs(nouvellesErreurs);
      setEtat("idle");
      const premier = ORDRE.find((k) => nouvellesErreurs[k]);
      form.querySelector<HTMLElement>(`[name="${premier}"], [name="${premier}[]"]`)?.focus();
      return;
    }

    setErreurs({});
    const d = resultat.data;

    if (!WEBHOOK) {
      // Pas encore branché : on le dit, on ne fait pas semblant.
      console.warn("[formulaire 1] FORM1_WEBHOOK_URL est vide : rien n'a été envoyé.");
      setEtat("echec");
      return;
    }

    const envoi = new FormData();
    envoi.append("business_name", d.business_name);
    envoi.append("contact_name", d.contact_name);
    envoi.append("email", d.email);
    envoi.append("phone", d.phone);
    envoi.append("business_type", d.business_type);
    envoi.append("website_url", d.website_url);
    d.social_links.forEach((l) => envoi.append("social_links[]", l));
    if (fichier) envoi.append("logo", fichier, fichier.name);
    envoi.append("brand_colors", d.brand_colors.join(", "));
    envoi.append("use_existing_colors", d.use_existing_colors ? "yes" : "no");
    envoi.append("style", d.style);
    envoi.append("goal", d.goal);
    envoi.append("language", d.language);
    envoi.append("call_requested", d.call_requested);
    d.call_availability.forEach((a) => envoi.append("call_availability[]", a));
    envoi.append("call_preferred_times", d.call_preferred_times);
    envoi.append("consent", "yes");
    envoi.append("page_url", window.location.href);
    envoi.append("submitted_at", new Date().toISOString());

    setEtat("envoi");
    try {
      // Requête « simple » (aucun en-tête personnalisé) : n8n l'accepte
      // avec son réglage CORS par défaut, sans vérification préalable.
      const reponse = await fetch(WEBHOOK, {
        method: "POST",
        body: envoi,
        signal: AbortSignal.timeout(60_000),
      });
      if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
      setEtat("succes");
      suivre("Lead", "site-web");
      onEnvoye?.();
      requestAnimationFrame(() => succesRef.current?.focus());
    } catch (erreur) {
      console.error("[formulaire 1] envoi échoué", erreur);
      setEtat("echec");
    }
  }

  if (etat === "succes") {
    return (
      <div ref={succesRef} tabIndex={-1} role="status" className="py-6 outline-none">
        <span
          aria-hidden="true"
          className="grid size-12 place-items-center rounded-full border border-indigo/45 bg-indigo/15 text-link"
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="mt-5 font-display text-title font-bold text-bone">{F.succes}</p>
        {onFermer ? (
          <Button type="button" variant="secondary" className="mt-8" onClick={onFermer}>
            Fermer
          </Button>
        ) : null}
      </div>
    );
  }

  const erreurId = (nom: string) => `${uid}-${nom}-erreur`;

  return (
    <form ref={formRef} onSubmit={envoyer} noValidate className="relative space-y-8">
      <Honeypot />

      {/* 1 */}
      <TextField
        label={F.q1.libelle}
        name="business_name"
        required
        autoComplete="organization"
        maxLength={120}
        error={erreurs.business_name}
      />

      {/* 2 */}
      <fieldset>
        <Legende requis>{F.q2.libelle}</Legende>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label={F.q2.nom}
            name="contact_name"
            required
            autoComplete="name"
            maxLength={80}
            error={erreurs.contact_name}
            className="sm:col-span-2"
          />
          <TextField
            label={F.q2.courriel}
            name="email"
            type="email"
            inputMode="email"
            required
            autoComplete="email"
            maxLength={160}
            error={erreurs.email}
          />
          <TextField
            label={F.q2.telephone}
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            maxLength={30}
            placeholder="514 555 0199"
            error={erreurs.phone}
          />
        </div>
      </fieldset>

      {/* 3 */}
      <TextField
        label={F.q3.libelle}
        name="business_type"
        required
        maxLength={200}
        hint={F.q3.aide}
        error={erreurs.business_type}
      />

      {/* 4 */}
      <TextField
        label={F.q4.libelle}
        name="website_url"
        type="url"
        inputMode="url"
        autoComplete="url"
        placeholder="https://"
        maxLength={300}
        error={erreurs.website_url}
      />

      {/* 5 */}
      <fieldset aria-describedby={erreurs.social_links ? erreurId("social_links") : undefined}>
        <Legende>{F.q5.libelle}</Legende>
        <div className="space-y-2.5">
          {liens.map((lien, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                name="social_links[]"
                type="url"
                inputMode="url"
                placeholder="https://instagram.com/…"
                aria-label={`Lien ${i + 1}`}
                maxLength={300}
                value={lien}
                aria-invalid={erreurs.social_links ? true : undefined}
                onChange={(e) => setLiens(liens.map((l, j) => (j === i ? e.target.value : l)))}
                className={champ}
              />
              {liens.length > 1 ? (
                <button
                  type="button"
                  onClick={() => setLiens(liens.filter((_, j) => j !== i))}
                  className="grid size-11 shrink-0 place-items-center rounded-control border border-line-strong text-mist hover:text-bone"
                  aria-label={`Retirer le lien ${i + 1}`}
                >
                  <span aria-hidden="true">×</span>
                </button>
              ) : null}
            </div>
          ))}
        </div>
        <button
          type="button"
          className={petitBouton}
          disabled={liens.length >= F.q5.maximum}
          onClick={() => setLiens([...liens, ""])}
        >
          {F.q5.ajouter}
        </button>
        <Erreur id={erreurId("social_links")} message={erreurs.social_links} />
      </fieldset>

      {/* 6 */}
      <div className="flex flex-col gap-2">
        <label htmlFor={`${uid}-logo`} className="text-small font-medium text-bone">
          {F.q6.libelle}
          <span className="ml-2 text-micro font-normal text-mute">facultatif</span>
        </label>
        <input
          id={`${uid}-logo`}
          name="logo"
          type="file"
          accept="image/*,application/pdf"
          aria-invalid={erreurs.logo ? true : undefined}
          aria-describedby={cn(`${uid}-logo-aide`, erreurs.logo && erreurId("logo"))}
          className="w-full min-h-11 cursor-pointer rounded-control border border-dashed border-line-strong bg-ink-panel px-3 py-2 text-small text-mist
                     file:mr-4 file:min-h-9 file:cursor-pointer file:rounded-control file:border-0 file:bg-indigo/20
                     file:px-4 file:font-semibold file:text-bone hover:border-white/22"
        />
        <p id={`${uid}-logo-aide`} className="text-micro text-mute">
          {F.q6.aide}
        </p>
        <Erreur id={erreurId("logo")} message={erreurs.logo} />
      </div>

      {/* 7 */}
      <fieldset>
        <Legende>{F.q7.libelle}</Legende>
        {couleurs.length ? (
          <ul className="flex flex-wrap gap-3">
            {couleurs.map((couleur, i) => (
              <li key={i} className="flex items-center gap-2 rounded-control border border-line-strong bg-ink-panel py-1 pr-1 pl-2">
                <input
                  type="color"
                  value={couleur}
                  aria-label={`Couleur ${i + 1}`}
                  onChange={(e) => setCouleurs(couleurs.map((c, j) => (j === i ? e.target.value : c)))}
                  className="size-9 cursor-pointer rounded-[6px] border-0 bg-transparent p-0"
                />
                <span className="font-mono text-micro text-mist">{couleur}</span>
                <button
                  type="button"
                  onClick={() => setCouleurs(couleurs.filter((_, j) => j !== i))}
                  className="grid size-11 place-items-center text-mist hover:text-bone"
                  aria-label={`Retirer la couleur ${i + 1}`}
                >
                  <span aria-hidden="true">×</span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        <button
          type="button"
          className={petitBouton}
          disabled={couleurs.length >= F.q7.maximum}
          onClick={() => setCouleurs([...couleurs, "#4f46e5"])}
        >
          {F.q7.ajouter}
        </button>
        <label className="flex min-h-11 cursor-pointer items-start gap-3 py-1.5 text-small text-mist">
          <input
            type="checkbox"
            name="use_existing_colors"
            checked={utiliserExistantes}
            onChange={(e) => setUtiliserExistantes(e.target.checked)}
            className="mt-0.5 size-5 shrink-0 cursor-pointer rounded-[5px] accent-indigo-deep"
          />
          <span>{F.q7.utiliserExistantes}</span>
        </label>
      </fieldset>

      {/* 8 */}
      <fieldset aria-describedby={erreurs.style ? erreurId("style") : undefined}>
        <Legende>{F.q8.libelle}</Legende>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {F.q8.options.map((o) => {
            const Vignette = vignettes[o.valeur];
            return (
              <label
                key={o.valeur}
                className="group cursor-pointer rounded-card border border-line-strong bg-ink-panel p-2 transition-colors
                           hover:border-white/22 has-[:checked]:border-link has-[:checked]:bg-indigo/12
                           has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-link"
              >
                {Vignette ? <Vignette /> : null}
                <span className="mt-2 flex min-h-9 items-center gap-2 px-1 text-small text-mist group-has-[:checked]:text-bone">
                  <input type="radio" name="style" value={o.valeur} className="size-4 shrink-0 accent-indigo-deep" />
                  {o.libelle}
                </span>
              </label>
            );
          })}
        </div>
        <Erreur id={erreurId("style")} message={erreurs.style} />
      </fieldset>

      {/* 9 */}
      <Choix name="goal" legende={F.q9.libelle} options={F.q9.options} requis erreur={erreurs.goal} />

      {/* 10 */}
      <Choix
        name="language"
        legende={F.q10.libelle}
        options={F.q10.options}
        erreur={erreurs.language}
        className="sm:grid-cols-3"
      />

      {/* 11 */}
      <Choix
        name="call_requested"
        legende={F.q11.libelle}
        options={F.q11.options}
        erreur={erreurs.call_requested}
        valeur={appel}
        onChange={(v) => setAppel(v as "yes" | "no")}
      />

      {/* 12 — seulement si un appel est demandé */}
      {appel === "yes" ? (
        <fieldset aria-describedby={erreurs.call_availability ? erreurId("call_availability") : undefined}>
          <Legende>{F.q12.libelle}</Legende>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {F.q12.options.map((o) => (
              <label key={o.valeur} className={carte}>
                <input
                  type="checkbox"
                  name="call_availability[]"
                  value={o.valeur}
                  className="size-4 shrink-0 rounded-[4px] accent-indigo-deep"
                />
                <span>{o.libelle}</span>
              </label>
            ))}
          </div>
          <Erreur id={erreurId("call_availability")} message={erreurs.call_availability} />
          <TextField
            label={F.q12.preferences}
            name="call_preferred_times"
            maxLength={200}
            error={erreurs.call_preferred_times}
            className="mt-4"
          />
        </fieldset>
      ) : null}

      {/* 13 */}
      <div>
        <label className="flex min-h-11 cursor-pointer items-start gap-3 py-1.5 text-small text-mist">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={erreurs.consent ? true : undefined}
            aria-describedby={erreurs.consent ? erreurId("consent") : undefined}
            className="mt-0.5 size-5 shrink-0 cursor-pointer rounded-[5px] accent-indigo-deep"
          />
          <span>
            {F.q13.libelle}
            <span className="ml-1 text-mute" aria-hidden="true">
              *
            </span>{" "}
            {/* Nouvel onglet : suivre le lien ne doit pas faire perdre les réponses. */}
            <a
              href="/politique-de-confidentialite"
              target="_blank"
              rel="noopener"
              className="text-link underline decoration-link/45 decoration-1 underline-offset-4 hover:decoration-link"
            >
              {F.q13.politique}
              <span className="sr-only"> (s&apos;ouvre dans un nouvel onglet)</span>
            </a>
          </span>
        </label>
        <Erreur id={erreurId("consent")} message={erreurs.consent} />
      </div>

      {etat === "echec" ? (
        <p role="alert" className="rounded-card border border-danger/35 bg-danger/8 px-4 py-3.5 text-small text-bone">
          {F.echec}
        </p>
      ) : null}

      <Button type="submit" size="lg" disabled={etat === "envoi"} className="w-full sm:w-auto">
        {etat === "envoi" ? F.envoiEnCours : F.envoyer}
      </Button>
    </form>
  );
}
