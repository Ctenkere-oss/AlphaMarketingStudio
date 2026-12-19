import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Confirmation } from "@/components/paiement/Confirmation";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: "Abonnement ALFA actif — Alpha Marketing Studio",
  description:
    "Votre abonnement ALFA est actif. Réservez votre appel d'accueil de 30 minutes : vos premiers courriels partent de 3 à 5 jours ouvrables après.",
  path: "/paiement-confirme/alfa",
  noIndex: true,
});

export default function PaiementAlfa() {
  return (
    <Confirmation
      offre="ALFA"
      titre="Bienvenue ! Votre abonnement ALFA est actif"
      lead="Prochaine étape : un appel d'accueil de 30 minutes pour régler votre cible, votre modèle de courriel et votre boîte d'envoi."
      action={
        <ButtonLink href="/reservation" size="lg">
          Réserver mon appel d&apos;accueil
        </ButtonLink>
      }
      etapes={[
        { titre: "Votre reçu arrive par courriel", texte: "Stripe vous l'envoie à l'adresse utilisée pour le paiement, puis chaque mois." },
        {
          titre: "L'appel d'accueil",
          texte: "On définit vos secteurs cibles, vos villes et votre offre, et vous approuvez votre modèle de courriel : rien ne part sans votre accord.",
        },
        {
          titre: "Vos premiers courriels partent",
          texte: "De 3 à 5 jours ouvrables après l'appel. Vos rapports et vos listes d'appels arrivent ensuite directement chez vous.",
        },
      ]}
      anglais="English: your ALFA subscription is active. Book your 30-minute onboarding call above; your first emails go out 3 to 5 business days after it."
    />
  );
}
