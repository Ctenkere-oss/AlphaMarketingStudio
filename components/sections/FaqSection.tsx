import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { accueil } from "@/content/accueil";
import { faqSection, faqs } from "@/content/faq";

/** Cinq questions visibles ; les autres derrière un bouton. Toutes restent dans les données structurées. */
const visibles = 5;
const reponse = (faq: (typeof faqs)[number]) => ({
  question: faq.question,
  answer: faq.answer.map((p) => (
    <p key={p} className="mt-0 mb-4 max-w-read last:mb-0">
      {p}
    </p>
  )),
});

export function FaqSection() {
  return (
    <Container as="section" id="faq" className="py-section">
      <div className="grid-12 gap-y-shelf">
        <SectionHeading
          title={faqSection.title}
          intro={faqSection.intro}
          className="col-span-12 lg:col-span-4"
        />
        <div data-reveal className="col-span-12 lg:col-span-7 lg:col-start-6">
          <Accordion items={faqs.slice(0, visibles).map(reponse)} />
          {faqs.length > visibles ? (
            <details className="group mt-6">
              <summary className="inline-flex min-h-11 cursor-pointer items-center text-small font-semibold text-link group-open:mb-4">
                {accueil.fr.autresQuestions}
              </summary>
              <Accordion items={faqs.slice(visibles).map(reponse)} />
            </details>
          ) : null}
        </div>
      </div>
    </Container>
  );
}
