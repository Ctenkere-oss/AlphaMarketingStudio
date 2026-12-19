import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Confirmation } from "@/components/paiement/Confirmation";
import { BoutonOffre } from "@/components/site-web/BoutonOffre";
import { site } from "@/content/site";

export const metadata: Metadata = buildMetadata({
  title: "Paiement reçu — votre site web | Alpha Marketing Studio",
  description:
    "Votre paiement pour le site web est confirmé. Répondez au questionnaire : votre site est livré en 5 jours ouvrables après vos réponses.",
  path: "/paiement-confirme/site-web",
  noIndex: true,
});

export default function PaiementSiteWeb() {
  const jours = site.pricing.websiteDeliveryDays;
  return (
    <Confirmation
      offre="Site web"
      titre="Merci ! On commence votre site"
      lead={`Il nous manque seulement quelques réponses sur votre entreprise. Dès qu'on les a, votre site est livré en ${jours} jours ouvrables.`}
      action={<BoutonOffre size="lg" libelle="Répondre au questionnaire" />}
      etapes={[
        { titre: "Votre reçu arrive par courriel", texte: "Stripe vous l'envoie à l'adresse utilisée pour le paiement." },
        {
          titre: "Vous répondez au questionnaire",
          texte: "Quelques minutes : votre entreprise, vos services, vos coordonnées et votre logo si vous en avez un.",
        },
        {
          titre: `Votre site est livré en ${jours} jours ouvrables`,
          texte: "Nous rédigeons les textes et montons le site. Vous voyez une première version, puis nous le mettons en ligne.",
        },
      ]}
      anglais={`English: your payment is confirmed. Answer the short questionnaire above and your website will be delivered within ${jours} business days.`}
    />
  );
}
