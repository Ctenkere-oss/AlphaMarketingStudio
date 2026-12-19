import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { site } from "@/content/site";

/**
 * Page affichée par Stripe après un paiement réussi (redirection du lien de
 * paiement). Non indexée. Bilingue : un même lien Stripe sert les deux langues.
 */
export function Confirmation({
  offre,
  titre,
  lead,
  etapes,
  action,
  anglais,
}: {
  offre: string;
  titre: string;
  lead: string;
  etapes: { titre: string; texte: string }[];
  action: React.ReactNode;
  anglais: string;
}) {
  return (
    <div className="relative isolate overflow-hidden">
      <div className="backdrop-halo opacity-70" aria-hidden="true" />
      <Container className="relative z-10 max-w-3xl py-20 lg:py-28">
        <p className="flex items-center gap-2 text-small font-semibold text-link">
          <CheckCircle2 aria-hidden="true" className="size-5" strokeWidth={2} />
          Paiement reçu · {offre}
        </p>
        <h1 className="mt-5 text-display-2 text-bone">{titre}</h1>
        <p className="mt-6 text-lead text-mist">{lead}</p>

        <div className="mt-8">{action}</div>

        <ol className="mt-12 space-y-px overflow-hidden rounded-frame border border-line bg-line">
          {etapes.map((etape, i) => (
            <li key={etape.titre} className="flex gap-5 bg-ink-raised p-6">
              <span aria-hidden="true" className="text-gradient font-display text-[1.8rem] leading-none font-bold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="font-display text-subtitle font-bold text-bone">{etape.titre}</h2>
                <p className="mt-2 text-small text-mist">{etape.texte}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-10 text-small text-mist">
          Une question ? Écrivez-nous à <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>
          {site.phone ? <> ou appelez au {site.phone}</> : null}.
        </p>
        <p lang="en" className="mt-6 border-t border-line pt-6 text-small text-mute">
          {anglais}
        </p>

        <div className="mt-10">
          <ButtonLink href="/" size="lg" variant="quiet">
            Retour à l&apos;accueil
          </ButtonLink>
        </div>
      </Container>
    </div>
  );
}
