import { Container } from "@/components/ui/Container";

/** Mise en page commune aux pages de confirmation et de désabonnement. */
export function Cadre({
  surtitre,
  titre,
  children,
}: {
  surtitre: string;
  titre: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative isolate overflow-hidden">
      <div className="backdrop-halo opacity-60" aria-hidden="true" />
      <Container className="relative z-10 max-w-2xl py-20 lg:py-28">
        <p className="flex items-center gap-3 text-small text-mute">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {surtitre}
        </p>
        <h1 className="mt-5 text-display-2 text-bone">{titre}</h1>
        <div className="mt-6 space-y-5 text-lead text-mist">{children}</div>
      </Container>
    </div>
  );
}
