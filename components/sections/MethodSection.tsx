import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { method } from "@/content/home";

import { ServiceMark } from "./ServiceBlock";

export function MethodSection() {
  return (
    <Container as="section" id="methode" className="py-section">
      <div className="grid-12">
        <SectionHeading
          title={method.title}
          intro={method.intro}
          className="col-span-12 lg:col-span-6"
        />
      </div>

      <ol data-method-steps className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {method.steps.map((step, i) => (
          <li
            key={step.name}
            className="group rounded-card border border-line bg-ink-raised p-6 motion-safe:transition-transform motion-safe:hover:-translate-y-1"
          >
            <ServiceMark name={["alfa", "video", "meta", "web"][i]} />
            <h3 className="font-display text-2xl text-bone">{step.name}</h3>
            <p className="mt-2 text-small text-link">{step.duration}</p>
            <details className="mt-4">
              <summary className="cursor-pointer text-small text-mist">Voir les détails</summary>
              <p className="mt-3 text-mist">{step.body}</p>
            </details>
          </li>
        ))}
      </ol>
    </Container>
  );
}
