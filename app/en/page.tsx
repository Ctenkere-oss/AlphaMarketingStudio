import Link from "next/link";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, breadcrumbSchema } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqsEn } from "@/content/en";
import {
  AboutShortEn,
  CaseStudyEn,
  FaqEn,
  HeroEn,
  MarqueeEn,
  MethodEn,
  ProblemEn,
  ServicesHomeEn,
  TestBoardEn,
  WebsiteOfferEn,
} from "@/components/en/Blocs";

export const metadata: Metadata = buildMetadata({
  title: "Meta ads for Montréal small businesses | Alpha Marketing",
  description:
    "Facebook and Instagram ads for Greater Montréal businesses, plus $499 websites, social media, video production and AI agents. No middleman, ever.",
  path: "/en",
});

export default function HomePageEn() {
  return (
    <>
      <JsonLd
        graph={[
          faqSchema(faqsEn.map((faq) => ({ question: faq.question, plainAnswer: faq.answer.join(" ") }))),
          breadcrumbSchema([{ name: "Home", path: "/en" }]),
        ]}
      />
      <HeroEn />
      <details className="mx-auto max-w-7xl px-6 py-4">
        <summary className="cursor-pointer rounded-2xl border border-line px-6 py-5 font-display text-xl text-bone hover:border-indigo/60">Inside a creative test</summary>
        <TestBoardEn />
      </details>
      <MarqueeEn />
      <details className="mx-auto max-w-7xl px-6 py-4">
        <summary className="cursor-pointer rounded-2xl border border-line px-6 py-5 font-display text-xl text-bone hover:border-indigo/60">Why are my ads underperforming?</summary>
        <ProblemEn />
      </details>
      <ServicesHomeEn />
      <div className="mx-auto max-w-7xl px-6 pb-10"><Link className="group flex items-center justify-between gap-4 rounded-frame bg-[#4f63ff] p-8 font-display text-3xl text-white motion-safe:transition-colors hover:bg-[#3748cd] sm:p-14 sm:text-5xl" href="/en/portfolio">Explore the portfolio <span aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-2">→</span></Link></div>
      <details className="mx-auto max-w-7xl px-6 py-4">
        <summary className="cursor-pointer rounded-2xl border border-line px-6 py-5 font-display text-xl text-bone hover:border-indigo/60">Explore our method</summary>
        <MethodEn />
      </details>
      <CaseStudyEn />
      <details className="mx-auto max-w-7xl px-6 py-4">
        <summary className="cursor-pointer rounded-2xl border border-line px-6 py-5 font-display text-xl text-bone hover:border-indigo/60">See the $499 website package</summary>
        <WebsiteOfferEn />
      </details>
      <AboutShortEn />
      <FaqEn />
    </>
  );
}
