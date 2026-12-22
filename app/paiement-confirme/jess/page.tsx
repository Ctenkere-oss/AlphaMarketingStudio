import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Confirmation } from "@/components/paiement/Confirmation";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: "Abonnement JESS actif — Alpha Marketing Studio",
  description: "Votre abonnement JESS est actif. Réservez votre appel d'accueil pour brancher vos boîtes courriel.",
  path: "/paiement-confirme/jess",
  noIndex: true,
});

export default function PaiementJess() {
  return (
    <Confirmation
      offre="JESS"
      titre="Bienvenue ! Votre abonnement JESS est actif"
      lead="Nous avons vos réponses au questionnaire. Prochaine étape : un court appel d'accueil pour brancher vos boîtes courriel de façon sécurisée."
      action={
        <ButtonLink href="/reservation" size="lg">
          Réserver mon appel d&apos;accueil
        </ButtonLink>
      }
      etapes={[
        { titre: "Votre reçu arrive par courriel", texte: "Stripe vous l'envoie à l'adresse utilisée pour le paiement, puis chaque mois." },
        {
          titre: "L'appel d'accueil",
          texte: "On branche vos boîtes courriel avec vous et on vérifie vos règles : ce que JESS envoie seule et ce qu'elle vous soumet.",
        },
        {
          titre: "JESS se met au travail",
          texte: "Tri de vos courriels, réponses, suivi de vos clients et rappels, selon votre forfait.",
        },
      ]}
      anglais="English: your JESS subscription is active. Book your onboarding call above so we can connect your mailboxes securely."
    />
  );
}
