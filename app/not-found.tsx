import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Introuvable } from "@/components/ui/Introuvable";
import { services } from "@/content/services";
import { servicesEn } from "@/content/en";

export const metadata: Metadata = {
  title: "Page introuvable | Page not found — Alpha Marketing Studio",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="relative isolate overflow-hidden">
      <div className="backdrop-halo opacity-60" aria-hidden="true" />
      <div className="backdrop-grid" aria-hidden="true" />

      <Container className="relative z-10 max-w-2xl py-24 lg:py-32">
        <p className="text-gradient font-display text-[clamp(4rem,2.5rem+6vw,7rem)] leading-none font-bold tracking-tight">
          404
        </p>
        <Introuvable
          liensFr={[
            ...services.map((service) => ({ href: `/services/${service.slug}`, label: service.nav })),
            { href: "/blogue", label: "Le blogue" },
          ]}
          liensEn={[
            ...servicesEn.map((service) => ({ href: `/en/services/${service.slug}`, label: service.nav })),
            { href: "/en/meta-budget-calculator", label: "Meta budget calculator" },
          ]}
        />
      </Container>
    </div>
  );
}
