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
    "Facebook and Instagram ads for Greater Montréal businesses, plus $500 websites, social media, video production and AI agents. No middleman, ever.",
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
      <TestBoardEn />
      <MarqueeEn />
      <ProblemEn />
      <ServicesHomeEn />
      <MethodEn />
      <CaseStudyEn />
      <WebsiteOfferEn />
      <AboutShortEn />
      <FaqEn />
    </>
  );
}
