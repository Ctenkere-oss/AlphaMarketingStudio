"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, TextLink } from "@/components/ui/Button";
import { Honeypot, SelectField, TextArea, TextField } from "@/components/ui/Field";
import { Turnstile } from "@/components/Turnstile";
import { questionsSiteWeb, siteWeb } from "@/content/site-web";

type Status = "idle" | "sending" | "error";

/**
 * Formulaire de l'offre de site web. Les questions viennent de
 * content/site-web.ts : les remplacer là suffit.
 */
export function SiteWebForm() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [token, setToken] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const lire = (nom: string) => String(data.get(nom) ?? "");
    const payload: Record<string, string> = {
      ...Object.fromEntries(questionsSiteWeb.map((q) => [q.id, lire(q.id)])),
      nom: lire("nom"),
      courriel: lire("courriel"),
      telephone: lire("telephone"),
      site_web_secondaire: lire("site_web_secondaire"),
      turnstileToken: token,
    };

    // Même schéma que le serveur, chargé seulement au moment d'envoyer.
    const { siteWebSchema, fieldErrors } = await import("@/lib/validation");
    const parsed = siteWebSchema.safeParse(payload);
    if (!parsed.success) {
      const parChamp = fieldErrors(parsed.error);
      setErrors(parChamp);
      setFormError("");
      setStatus("idle");
      form.querySelector<HTMLElement>(`[name="${Object.keys(parChamp)[0]}"]`)?.focus();
      return;
    }

    setErrors({});
    setFormError("");
    setStatus("sending");

    try {
      const response = await fetch("/api/site-web", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json()) as {
        ok: boolean;
        message: string;
        errors?: Record<string, string>;
      };
      if (!response.ok || !body.ok) {
        setStatus("error");
        if (body.errors) setErrors(body.errors);
        setFormError(body.message);
        return;
      }
      router.push(siteWeb.cheminMerci);
    } catch {
      setStatus("error");
      setFormError(
        "La connexion au serveur a échoué. Vérifiez votre réseau et réessayez, ou écrivez-moi directement à l'adresse affichée sur la page.",
      );
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-10">
      <Honeypot />

      <fieldset className="space-y-6">
        <legend className="mb-6 font-display text-title font-bold text-bone">
          {siteWeb.entrepriseTitre}
        </legend>
        {questionsSiteWeb.map((q) => {
          const commun = {
            label: q.libelle,
            name: q.id,
            required: q.requis,
            hint: q.aide,
            error: errors[q.id],
          };
          if (q.type === "texteLong")
            return <TextArea key={q.id} {...commun} rows={5} maxLength={q.max} placeholder={q.exemple} />;
          if (q.type === "choix")
            return (
              <SelectField
                key={q.id}
                {...commun}
                defaultValue=""
                options={[
                  { value: "", label: q.requis ? "Choisissez…" : "Choisissez… (facultatif)" },
                  ...(q.choix ?? []).map((c) => ({ value: c, label: c })),
                ]}
              />
            );
          return <TextField key={q.id} {...commun} maxLength={q.max} placeholder={q.exemple} />;
        })}
      </fieldset>

      <fieldset className="space-y-6">
        <legend className="font-display text-title font-bold text-bone">{siteWeb.coordonneesTitre}</legend>
        <p className="-mt-3 text-small text-mist">{siteWeb.coordonneesAide}</p>
        <TextField
          label="Nom complet"
          name="nom"
          required
          autoComplete="name"
          error={errors.nom}
          placeholder="Marie Tremblay"
        />
        <div className="grid gap-6 sm:grid-cols-2">
          <TextField
            label="Courriel"
            name="courriel"
            type="email"
            inputMode="email"
            required
            autoComplete="email"
            error={errors.courriel}
            placeholder="vous@entreprise.com"
          />
          <TextField
            label="Téléphone"
            name="telephone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            error={errors.telephone}
            placeholder="514 555 0199"
          />
        </div>
      </fieldset>

      <p className="rounded-card border border-indigo/35 bg-indigo/8 px-4 py-3.5 text-small text-bone">
        {siteWeb.apresEnvoi}
      </p>

      <Turnstile onToken={setToken} />

      {formError ? (
        <p
          role="alert"
          className="rounded-card border border-danger/35 bg-danger/8 px-4 py-3.5 text-small text-bone"
        >
          {formError}
        </p>
      ) : null}

      <div className="space-y-4">
        <Button type="submit" size="lg" disabled={status === "sending"}>
          {status === "sending" ? "Envoi en cours…" : siteWeb.boutonEnvoi}
        </Button>
        <p className="text-micro text-mute">
          Vos réponses servent uniquement à préparer votre site.{" "}
          <TextLink href="/politique-de-confidentialite" className="text-mute hover:text-mist">
            Politique de confidentialité
          </TextLink>
          .
        </p>
      </div>
    </form>
  );
}
