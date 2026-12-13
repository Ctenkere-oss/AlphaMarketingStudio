import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Button, ButtonLink, TextLink } from "@/components/ui/Button";
import { lireJeton } from "@/lib/jeton";
import { site } from "@/content/site";
import { Cadre } from "../Cadre";

export const metadata: Metadata = buildMetadata({
  title: "Se désabonner de l'infolettre — Alpha Marketing Studio",
  description: "Ne plus recevoir l'infolettre d'Alpha Marketing Studio, en un clic.",
  path: "/infolettre/desabonnement",
  noIndex: true,
});

type Props = { searchParams: Promise<{ jeton?: string; etat?: string }> };

export default async function DesabonnementPage({ searchParams }: Props) {
  const { jeton, etat } = await searchParams;

  if (etat === "fait") {
    return (
      <Cadre surtitre="Infolettre" titre="C'est fait">
        <p>
          Cette adresse ne recevra plus l&apos;infolettre. Si vous changez d&apos;avis, vous pourrez
          vous réinscrire depuis le bas de n&apos;importe quelle page du site.
        </p>
        <ButtonLink href="/" variant="secondary">
          Retour à l&apos;accueil
        </ButtonLink>
      </Cadre>
    );
  }

  if (etat === "erreur") {
    return (
      <Cadre surtitre="Infolettre" titre="Le désabonnement n'a pas abouti">
        <p>
          Un problème de notre côté. Réessayez dans quelques minutes, ou écrivez-nous à{" "}
          <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink> : nous vous retirons de la
          liste à la main, dans les dix jours ouvrables que prévoit la loi, et en pratique bien avant.
        </p>
      </Cadre>
    );
  }

  const email = jeton ? lireJeton(jeton, "desabonner") : null;

  if (email) {
    return (
      <Cadre surtitre="Infolettre" titre="Se désabonner">
        <p>
          Vous ne recevrez plus l&apos;infolettre à l&apos;adresse{" "}
          <strong className="text-bone">{email}</strong>.
        </p>
        <form method="post" action="/api/infolettre/desabonnement">
          <input type="hidden" name="jeton" value={jeton} />
          <Button type="submit" size="lg">
            Me désabonner
          </Button>
        </form>
      </Cadre>
    );
  }

  return (
    <Cadre surtitre="Infolettre" titre="Se désabonner">
      {etat === "lien-invalide" || jeton ? (
        <p>Ce lien n&apos;est plus valable. Saisissez plutôt votre adresse ci-dessous.</p>
      ) : (
        <p>Saisissez l&apos;adresse qui reçoit l&apos;infolettre. Elle sera retirée de la liste.</p>
      )}
      <form method="post" action="/api/infolettre/desabonnement" className="space-y-3">
        <label htmlFor="courriel-desabonnement" className="block text-small text-mist">
          Adresse courriel
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="courriel-desabonnement"
            name="courriel"
            type="email"
            required
            autoComplete="email"
            aria-invalid={etat === "adresse-invalide" ? true : undefined}
            aria-describedby={etat === "adresse-invalide" ? "erreur-desabonnement" : undefined}
            className="min-h-11 w-full rounded-control border border-line-strong bg-ink-panel px-3.5
                       text-body text-bone placeholder:text-mute/80 transition-colors
                       hover:border-white/22 focus:border-link focus:outline-none
                       aria-[invalid=true]:border-danger"
          />
          <Button type="submit" className="shrink-0">
            Me désabonner
          </Button>
        </div>
        {etat === "adresse-invalide" ? (
          <p id="erreur-desabonnement" role="alert" className="text-micro text-danger">
            Cette adresse ne semble pas valide. Vérifiez le @ et le point.
          </p>
        ) : null}
      </form>
    </Cadre>
  );
}
