import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { CalculateurMeta } from "@/components/outils/CalculateurMeta";

const PATH = "/en/meta-budget-calculator";
const trail = [
  { name: "Home", path: "/en" },
  { name: "Meta budget calculator", path: PATH },
];

export const metadata: Metadata = buildMetadata({
  title: "Facebook and Instagram ad budget calculator for businesses",
  description:
    "How much can you pay for a lead? Enter what a customer is worth and your budget: the calculator shows whether a Meta campaign can be profitable for you.",
  path: PATH,
});

export default function CalculatorPageEn() {
  return (
    <>
      <JsonLd graph={[breadcrumbSchema(trail)]} />
      <div className="relative isolate overflow-hidden">
        <div className="backdrop-halo opacity-55" aria-hidden="true" />
        <Container className="relative z-10 pt-12 pb-6">
          <Breadcrumbs trail={trail} label="Breadcrumb" />
          <h1 className="max-w-3xl text-display-2 text-bone">How much can you pay for a lead?</h1>
          <p className="mt-6 max-w-2xl text-lead text-mist">
            Before talking budget, start from what a customer is worth. Enter your numbers: the calculator
            tells you whether a Facebook and Instagram campaign can be profitable for you, and how many leads
            your budget can produce.
          </p>
        </Container>
      </div>

      <Container className="py-12 lg:py-16">
        <CalculateurMeta langue="en" />

        <div className="mt-16 max-w-2xl border-t border-line pt-10">
          <p className="text-mist">
            The method is explained in detail in our article{" "}
            <TextLink href="/blogue/cout-campagne-meta-ads-pme-quebec">
              on what a Meta Ads campaign really costs (in French)
            </TextLink>
            .
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/en/book">Run the numbers with us</ButtonLink>
            <ButtonLink href="/en/services/meta-ads" variant="secondary">
              Our Meta ads service
            </ButtonLink>
          </div>
        </div>
      </Container>
    </>
  );
}
