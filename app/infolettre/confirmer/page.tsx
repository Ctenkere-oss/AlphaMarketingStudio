import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Button, ButtonLink, TextLink } from "@/components/ui/Button";
import { lireJeton } from "@/lib/jeton";
import { site } from "@/content/site";
import { Cadre } from "../Cadre";

export const metadata: Metadata = buildMetadata({
  title: "Confirmer votre inscription à l'infolettre",
  description: "Dernière étape de l'inscription à l'infolettre d'Alpha Marketing Studio.",
  path: "/infolettre/confirmer",
  noIndex: true,
});

type Props = { searchParams: Promise<{ jeton?: string; etat?: string }> };

export default async function ConfirmerPage({ searchParams }: Props) {
  const { jeton, etat } = await searchParams;

  if (etat === "confirme" || etat === "deja-confirme") {
    return (
      <Cadre surtitre="Inscription confirmée" titre="C'est confirmé, merci">
        <p>
          {etat === "confirme"
            ? "Votre adresse est sur la liste. Un courriel de bienvenue part dans votre boîte de réception — vérifiez les indésirables s'il n'y est pas d'ici quelques minutes."
            : "Votre inscription était déjà confirmée. Rien d'autre à faire."}
        </p>
        <ButtonLink href="/" variant="secondary">
          Retour à l&apos;accueil
        </ButtonLink>
      </Cadre>
    );
  }

  if (etat === "erreur") {
    return (
      <Cadre surtitre="Inscription" titre="La confirmation n'a pas abouti">
        <p>
          Un problème de notre côté, pas du vôtre. Réessayez dans quelques minutes avec le même lien, ou
          écrivez-nous à <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink> et nous vous
          ajoutons à la main.
        </p>
      </Cadre>
    );
  }

  // Signature et date vérifiées ici, sans appel réseau : un lien abîmé ou
  // expiré l'apprend tout de suite, avant de cliquer pour rien.
  if (etat === "lien-invalide" || !jeton || !lireJeton(jeton, "confirmer")) {
    return (
      <Cadre surtitre="Inscription" titre="Ce lien n'est plus valable">
        <p>
          Les liens de confirmation expirent au bout de sept jours, et un lien envoyé avant un
          désabonnement ne vaut plus. Réinscrivez-vous depuis le bas de n&apos;importe quelle page du
          site : un nouveau lien partira aussitôt.
        </p>
        <ButtonLink href="/" variant="secondary">
          Retour à l&apos;accueil
        </ButtonLink>
      </Cadre>
    );
  }

  return (
    <Cadre surtitre="Inscription à l'infolettre" titre="Une dernière étape">
      <p>Confirmez que vous voulez recevoir l&apos;infolettre. Un clic suffit.</p>
      <form method="post" action="/api/infolettre/confirmer">
        <input type="hidden" name="jeton" value={jeton} />
        <Button type="submit" size="lg">
          Confirmer mon inscription
        </Button>
      </form>
    </Cadre>
  );
}
