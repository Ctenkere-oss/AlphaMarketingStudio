import { ButtonLink } from "@/components/ui/Button";
import { BoutonOffre } from "@/components/site-web/BoutonOffre";
import { forfaitsSiteWeb } from "@/content/forfaits-site-web";
import { NOTE_TAXES, prix } from "@/content/tarifs";
import { price, type Langue } from "@/lib/langue";
import { cn } from "@/lib/cn";

/**
 * Les deux forfaits de création de site web, côte à côte (empilés sur
 * téléphone). Le site seul se commande par le formulaire de l'offre ; le
 * forfait avec la fiche Google, par la prise de rendez-vous.
 */

const badgeClasse =
  "rounded-full border border-indigo/45 bg-indigo/12 px-2.5 py-1 text-micro font-semibold text-link";

export function ForfaitsSiteWeb({ langue = "fr" }: { langue?: Langue }) {
  const t = forfaitsSiteWeb[langue];
  const montant = langue === "en" ? price : prix;
  const rendezVous = langue === "en" ? "/en/book" : "/reservation";

  return (
    <section aria-labelledby="forfaits" className="relative mt-14 scroll-mt-24">
      <h2 id="forfaits" className="flex items-center gap-3 font-display text-title font-bold text-bone">
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
        {t.titre}
      </h2>
      <p className="mt-4 max-w-read text-mist">{t.intro}</p>

      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {t.forfaits.map((f, i) => (
          <li
            key={f.nom}
            className={cn(
              "relative flex flex-col overflow-hidden rounded-frame border p-5 sm:p-6",
              "badge" in f && f.badge ? "border-indigo/45 bg-indigo/10" : "border-line bg-ink-raised",
            )}
          >
            {"badge" in f && f.badge ? (
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent" />
            ) : null}
            <h3 className="flex flex-wrap items-center gap-2 font-display text-subtitle font-bold text-bone">
              {f.nom}
              {"badge" in f && f.badge ? <span className={badgeClasse}>{f.badge}</span> : null}
            </h3>
            <p className="mt-3">
              <span className="font-display text-title font-bold text-bone">{montant(f.montant)}</span>{" "}
              <span className="text-micro text-mist">{t.unite}</span>
            </p>
            <ul className="mt-5 flex-1 space-y-2.5">
              {f.points.map((point) => (
                <li key={point} className="relative pl-5 text-small text-mist">
                  <span
                    aria-hidden="true"
                    className="absolute top-[0.62em] left-0 size-1.5 rounded-full bg-accent"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              {i === 0 && langue === "fr" ? (
                <BoutonOffre size="md" variant="secondary" className="w-full" />
              ) : (
                <ButtonLink
                  href={rendezVous}
                  size="md"
                  variant={i === 0 ? "secondary" : "primary"}
                  className="w-full"
                >
                  {t.boutonGoogle}
                </ButtonLink>
              )}
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-6 max-w-read text-small text-mist">{t.note}</p>
      <p className="mt-3 text-micro text-mute">{NOTE_TAXES}</p>
    </section>
  );
}
