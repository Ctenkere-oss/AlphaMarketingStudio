import Link from "next/link";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, breadcrumbSchema } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqs } from "@/content/faq";
import { Hero } from "@/components/sections/Hero";
import { TestBoard } from "@/components/sections/TestBoard";
import { Marquee } from "@/components/sections/Marquee";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WebOffer } from "@/components/sections/WebOffer";
import { MethodSection } from "@/components/sections/MethodSection";
import { CaseStudySection } from "@/components/sections/CaseStudySection";
import { AboutShort } from "@/components/sections/AboutShort";
import { FaqSection } from "@/components/sections/FaqSection";

export const metadata: Metadata = buildMetadata({
  title: "Publicités Meta pour PME à Montréal | Alpha Marketing",
  description:
    "Publicité Facebook et Instagram pour PME du Grand Montréal, avec site web à 499 $, réseaux sociaux, tournage vidéo et agents IA. Sans intermédiaire.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        graph={[
          faqSchema(
            faqs.map((faq) => ({ question: faq.question, plainAnswer: faq.answer.join(" ") })),
          ),
          breadcrumbSchema([{ name: "Accueil", path: "/" }]),
        ]}
      />
      <Hero />
      {/* Le tableau de test quitte le héros : la scène WebGL du §2.6 y
          prendra place en Phase 5. Validé avant déplacement. */}
      <details className="mx-auto max-w-7xl px-6 py-4">
        <summary className="cursor-pointer rounded-2xl border border-line px-6 py-5 font-display text-xl text-bone hover:border-indigo/60">Voir comment on teste les publicités</summary>
        <TestBoard />
      </details>
      <Marquee />
      <details className="mx-auto max-w-7xl px-6 py-4">
        <summary className="cursor-pointer rounded-2xl border border-line px-6 py-5 font-display text-xl text-bone hover:border-indigo/60">Pourquoi mes publicités rapportent-elles si peu ?</summary>
        <ProblemSection />
      </details>
      <ServicesSection />
      <div className="mx-auto max-w-7xl px-6 pb-10"><Link className="group flex items-center justify-between gap-4 rounded-frame bg-[#4f63ff] p-8 font-display text-3xl text-white motion-safe:transition-colors hover:bg-[#3748cd] sm:p-14 sm:text-5xl" href="/portfolio">Voir le portfolio <span aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-2">→</span></Link></div>
      <details className="mx-auto max-w-7xl px-6 py-4">
        <summary className="cursor-pointer rounded-2xl border border-line px-6 py-5 font-display text-xl text-bone hover:border-indigo/60">Découvrir notre méthode</summary>
        <MethodSection />
      </details>
      <CaseStudySection />
      {/* L'offre de site web reste un aimant à conversion, mais elle
          passe après la méthode et l'étude de cas : c'est un service
          en appui, pas le produit vendu. */}
      <details className="mx-auto max-w-7xl px-6 py-4">
        <summary className="cursor-pointer rounded-2xl border border-line px-6 py-5 font-display text-xl text-bone hover:border-indigo/60">Voir le forfait site web à 499 $</summary>
        <WebOffer />
      </details>
      <AboutShort />
      <FaqSection />
    </>
  );
}
