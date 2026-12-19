import { Lock } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { liensPaiement, paiement, type OffrePayable } from "@/content/paiements";
import type { Langue } from "@/lib/langue";

/**
 * Bouton « Payer par carte » vers le lien Stripe de l'offre.
 * N'affiche rien tant que le lien n'est pas rempli dans content/paiements.ts.
 */
export function BoutonPaiement({
  offre,
  langue = "fr",
  size = "md",
  className,
  montant,
}: {
  offre: OffrePayable;
  langue?: Langue;
  size?: "md" | "lg";
  className?: string;
  /** Montant affiché sur le bouton, déjà formaté (« 499 $ »). */
  montant?: string;
}) {
  const lien = liensPaiement[offre];
  if (!lien) return null;
  return (
    <ButtonLink href={lien} memeOnglet size={size} variant="primary" className={className}>
      <Lock aria-hidden="true" className="size-4" strokeWidth={2.25} />
      {paiement[langue].bouton}
      {montant ? <> · {montant}</> : null}
    </ButtonLink>
  );
}

export const paiementActif = (offre: OffrePayable) => Boolean(liensPaiement[offre]);
