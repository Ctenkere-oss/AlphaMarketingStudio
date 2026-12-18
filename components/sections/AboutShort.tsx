import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PointsIcones } from "@/components/sections/Compact";
import { aboutShort } from "@/content/home";
import { site } from "@/content/site";

/** À propos, version courte : le titre et trois points avec icônes. */
export function AboutShort() {
  return (
    <Container as="section" id="a-propos" className="py-section">
      <div data-reveal>
        <h2 className="text-display-2 text-bone">{aboutShort.title}</h2>
        <PointsIcones />
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <p className="text-small text-mute">
            {site.founder.name} — {site.founder.title}
          </p>
          <ButtonLink href={aboutShort.cta.href} variant="secondary">
            {aboutShort.cta.label}
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
