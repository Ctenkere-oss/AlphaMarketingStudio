import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { hero } from "@/content/home";
import { HeroVisuel } from "@/components/sections/HeroVisuel";

/**
 * Héros de l'accueil : titre en gras mais compact, chapô, boutons et
 * garanties à gauche ; à droite, un téléphone qui fait défiler des
 * extraits du portfolio (voir HeroVisuel).
 */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-shelf pb-section">
      <div className="backdrop-halo" aria-hidden="true" />
      <div className="backdrop-grid" aria-hidden="true" />

      {/* Texte à gauche, visuel à droite. Sur téléphone, le visuel
          passe sous les boutons. */}
      <Container className="relative z-10">
        <div className="grid-12 items-center gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <h1 className="max-w-[19ch] text-[length:clamp(2.25rem,1.35rem+2.5vw,3.6rem)] leading-[1.02] font-bold tracking-[-0.03em] text-bone">
              {hero.h1}
            </h1>
            <p className="mt-6 max-w-[34rem] text-lead text-mist">{hero.lead}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <ButtonLink href={hero.ctaPrimary.href} size="lg">
                {hero.ctaPrimary.label}
              </ButtonLink>
              <ButtonLink href={hero.ctaSecondary.href} size="lg" variant="secondary">
                {hero.ctaSecondary.label}
              </ButtonLink>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {hero.assurances.map((item) => (
                <li key={item} className="flex items-center gap-2 text-small text-mist">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <HeroVisuel />
          </div>
        </div>
      </Container>
    </section>
  );
}
