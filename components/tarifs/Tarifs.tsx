import { TextLink } from "@/components/ui/Button";
import { GrilleTarifs } from "@/components/tarifs/GrilleTarifs";
import { ForfaitsSiteWeb } from "@/components/tarifs/ForfaitsSiteWeb";
import {
  NOTE_TAXES,
  prix,
  tarifsMeta,
  tarifsReseaux,
  tarifsTournage,
  type Lien,
} from "@/content/tarifs";
import { cn } from "@/lib/cn";

/**
 * Sections « Tarifs » des pages Publicités Meta, Gestion des réseaux
 * sociaux et Tournage vidéo + marketing. Mêmes jetons que les cartes de
 * prix de FLAIR et de l'offre de site web : cadre `rounded-frame`, filet
 * en dégradé, badge indigo, chiffres en police de titre.
 */

const badgeClasse =
  "rounded-full border border-indigo/45 bg-indigo/12 px-2.5 py-1 text-micro font-semibold text-link";

function Cadre({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby="tarifs" className="relative mt-14 scroll-mt-24">
      <h2 id="tarifs" className="flex items-center gap-3 font-display text-title font-bold text-bone">
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
        {titre}
      </h2>
      {children}
      <p className="mt-6 text-micro text-mute">{NOTE_TAXES}</p>
    </section>
  );
}

function Puces({ items, className }: { items: readonly React.ReactNode[]; className?: string }) {
  return (
    <ul className={cn("space-y-2.5", className)}>
      {items.map((item, i) => (
        <li key={i} className="relative pl-5 text-small text-mist">
          <span aria-hidden="true" className="absolute top-[0.62em] left-0 size-1.5 rounded-full bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function LienTexte({ lien, className }: { lien: Lien; className?: string }) {
  return (
    <p className={cn("text-small text-mist", className)}>
      {lien.avant ? <>{lien.avant} </> : null}
      <TextLink href={lien.href}>{lien.texte}</TextLink>
    </p>
  );
}

// ---------------------------------------------------------------------------

export function TarifsMeta() {
  const t = tarifsMeta;
  return (
    <Cadre titre={t.titre}>
      <p className="mt-4 max-w-read text-mist">
        {t.intro} {t.renvoiBudget.avant}{" "}
        <TextLink href={`#${t.renvoiBudget.ancre}`}>{t.renvoiBudget.texte}</TextLink>.
      </p>

      <div className="mt-6">
        <GrilleTarifs grille={t.grille} />
      </div>

      <div
        id={t.optionIa.id}
        className="mt-6 scroll-mt-24 rounded-card border border-line bg-ink-raised p-5 sm:p-6"
      >
        <h3 className="font-display text-subtitle font-bold text-bone">{t.optionIa.titre}</h3>
        <Puces items={t.optionIa.points} className="mt-4" />
      </div>

      <div className="relative mt-10 overflow-hidden rounded-frame border border-line bg-ink-raised p-5 sm:p-7">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent" />
        <h3 className="font-display text-subtitle font-bold text-bone">{t.publication.titre}</h3>
        <p className="mt-2 text-small text-mist">{t.publication.intro}</p>
        <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {t.publication.forfaits.map((f) => (
            <li
              key={f.nom}
              className={cn(
                "flex flex-col rounded-card border p-4",
                "badge" in f && f.badge ? "border-indigo/45 bg-indigo/10" : "border-line bg-ink-raised/60",
              )}
            >
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-small font-semibold text-bone">{f.nom}</span>
                {"badge" in f && f.badge ? <span className={badgeClasse}>{f.badge}</span> : null}
              </span>
              <span className="mt-1 text-micro text-mist">{f.volume}</span>
              <span className="mt-3 font-display text-subtitle font-bold whitespace-nowrap text-bone">
                {prix(f.prix)}
                <span className="text-micro font-normal text-mist">/mois</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-micro text-mute">{t.publication.note}</p>
      </div>

      <p className="mt-8 max-w-read text-mist">{t.soumission}</p>
    </Cadre>
  );
}

export function TarifsReseaux() {
  const t = tarifsReseaux;
  return (
    <Cadre titre={t.titre}>
      <div className="mt-6">
        <GrilleTarifs grille={t.grille} unite={t.unite} />
      </div>
      <Puces items={t.notes} className="mt-6" />
      <LienTexte lien={t.lien} className="mt-5" />
    </Cadre>
  );
}

export function TarifsTournage() {
  const t = tarifsTournage;
  return (
    <Cadre titre={t.titre}>
      <p className="mt-4 max-w-read text-mist">{t.photos}</p>
      <div className="mt-6">
        <GrilleTarifs grille={t.grille} />
      </div>
      <p className="mt-4 text-small text-mist">{t.deuxSemaines}</p>

      <div className="mt-8 rounded-card border border-line bg-ink-raised p-5 sm:p-6">
        <h3 className="font-display text-subtitle font-bold text-bone">{t.comprendTitre}</h3>
        <Puces
          className="mt-4"
          items={t.comprend.map((c) => (
            <>
              <strong className="font-semibold text-bone">{c.terme}</strong> : {c.texte}
            </>
          ))}
        />
      </div>

      <Puces
        className="mt-6"
        items={[
          ...t.notes,
          <>
            {t.optionIa.texte} <TextLink href={t.optionIa.lien.href}>{t.optionIa.lien.texte}</TextLink>.
          </>,
        ]}
      />
    </Cadre>
  );
}

export const tarifsParService: Record<string, () => React.ReactNode> = {
  "publicite-meta": TarifsMeta,
  "gestion-reseaux-sociaux": TarifsReseaux,
  "tournage-video-marketing": TarifsTournage,
  "creation-site-web": () => <ForfaitsSiteWeb />,
};
