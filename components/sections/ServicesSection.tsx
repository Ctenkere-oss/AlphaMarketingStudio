import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { GrilleServices } from "@/components/sections/Compact";
import { accueil } from "@/content/accueil";
import { servicesPage } from "@/content/services";

/**
 * Services, version courte : une carte par service (icône, nom, une
 * ligne, prix). Le détail complet est sur la page de chaque service.
 */
export function ServicesSection() {
  return (
    <Container as="section" id="services" className="py-section">
      <SectionHeading title={servicesPage.h1} intro={accueil.fr.servicesIntro} />
      <GrilleServices />
    </Container>
  );
}
