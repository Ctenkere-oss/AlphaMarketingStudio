import { Showcase } from "@/components/sections/Showcase";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Portfolio vidéo à Montréal | Alpha Marketing Studio",
  description: "Découvrez nos publicités vidéo, capsules pour les réseaux sociaux et visites immobilières réalisées avec AC Productions pour des entreprises du Grand Montréal.",
  path: "/portfolio",
});

export default function Portfolio() {
  return <div className="pt-16"><Showcase /></div>;
}
