import {
  BadgeCheck,
  Ban,
  BookOpen,
  Check,
  ChevronDown,
  Clock,
  Inbox,
  Info,
  KeyRound,
  Languages,
  PhoneMissed,
  PiggyBank,
  Plug,
  Repeat,
  Settings2,
  SlidersHorizontal,
  Unlock,
  Users,
  Wallet,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Puces } from "@/components/agents/Blocs";
import { OngletsFlair } from "@/components/agents/OngletsFlair";
import {
  dollars,
  flair,
  forfaitsFlair,
  tableauFlair,
  transparenceFlair,
  type ForfaitFlair,
} from "@/content/agents";
import { cn } from "@/lib/cn";

/**
 * Sections propres à la page FLAIR. Composants serveur : les icônes
 * arrivent en SVG dans le HTML, sans JavaScript côté navigateur. Le
 * tableau comparatif se déplie avec <details>, sans script non plus.
 */

const ICONES: Record<string, LucideIcon> = {
  horloge: Clock,
  economies: PiggyBank,
  equipe: Users,
  appelManque: PhoneMissed,
  rapidite: Zap,
  langues: Languages,
  repetition: Repeat,
  centralisation: Inbox,
  integration: Plug,
  personnalisation: SlidersHorizontal,
  propriete: KeyRound,
  paiement: Wallet,
  remise: KeyRound,
  workflows: Workflow,
  configurations: Settings2,
  documentation: BookOpen,
  liberte: Unlock,
  facultatif: BadgeCheck,
  sansAbonnement: Ban,
};

function Pastille({ icone, className }: { icone: string; className?: string }) {
  const Icone = ICONES[icone] ?? Check;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-full border border-indigo/35 bg-indigo/12 text-link",
        className,
      )}
    >
      <Icone className="size-[1.15rem]" strokeWidth={1.75} />
    </span>
  );
}

/** Grille d'avantages, une icône par ligne. */
export function Avantages({ items }: { items: readonly { icone: string; titre: string }[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <li
          key={item.titre}
          data-reveal
          data-reveal-delay={(i % 3) * 60}
          className="flex items-center gap-4 rounded-card border border-line bg-ink-raised/60 p-4"
        >
          <Pastille icone={item.icone} />
          <span className="text-small font-semibold text-bone">{item.titre}</span>
        </li>
      ))}
    </ul>
  );
}

/** Carte de forfait : installation en paiement unique, maintenance à part. */
export function CarteForfaitFlair({ forfait }: { forfait: ForfaitFlair }) {
  const moitie = forfait.installation / 2;
  const misEnAvant = Boolean(forfait.badge);

  return (
    <article
      data-reveal
      aria-labelledby={`forfait-${forfait.cle}`}
      className={cn(
        "relative flex flex-col overflow-hidden rounded-frame border p-6 sm:p-8",
        misEnAvant
          ? "border-indigo bg-ink-raised shadow-[0_0_0_1px_var(--color-indigo),0_24px_60px_-30px_var(--color-indigo)]"
          : "border-line bg-ink-raised/60",
      )}
    >
      {misEnAvant ? (
        <>
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-accent" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-20 h-72 w-72 rounded-full
                       bg-[radial-gradient(circle,var(--color-violet)_0%,transparent_65%)] opacity-20"
          />
        </>
      ) : null}

      <div className="relative flex flex-wrap items-center gap-3">
        <h3 id={`forfait-${forfait.cle}`} className="font-display text-title font-bold text-bone">
          {forfait.nom}
        </h3>
        {forfait.badge ? (
          <span className="rounded-full border border-indigo/45 bg-indigo/15 px-2.5 py-1 text-micro font-semibold text-link">
            {forfait.badge}
          </span>
        ) : null}
      </div>
      <p className="relative mt-2 text-small text-mist lg:min-h-[2.9em]">{forfait.sousTitre}</p>

      {/* Installation : le prix principal, en paiement unique. */}
      <div className="relative mt-6">
        <p className="text-micro text-mute">Installation · à partir de</p>
        <p className="mt-1">
          <span className="text-gradient block font-display text-[clamp(2.4rem,1.9rem+2vw,3.2rem)] leading-none font-bold">
            {dollars(forfait.installation)}
          </span>
          <span className="mt-2 block text-small text-mist">CAD · paiement unique</span>
        </p>
        <p className="mt-3 text-micro text-mist lg:min-h-[2.8em]">
          {dollars(moitie)} au démarrage · {dollars(moitie)} après le pilote, en cas
          d&apos;acceptation
        </p>
      </div>

      {/* Maintenance : distincte, et visiblement facultative. */}
      <p className="relative mt-5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 rounded-card border border-dashed border-line-strong px-4 py-3">
        <span className="text-micro font-semibold text-bone">Maintenance optionnelle</span>
        <span className="text-small text-mist">{dollars(forfait.maintenance)} CAD/mois</span>
      </p>

      <ButtonLink
        href={`/contact?plan=${forfait.cle}`}
        size="lg"
        variant={misEnAvant ? "primary" : "secondary"}
        className="relative mt-6 w-full"
      >
        {flair.boutonForfait}
        <span className="sr-only"> — forfait {forfait.nom}</span>
      </ButtonLink>

      <Puces items={forfait.fonctionnalites} className="relative mt-7 border-t border-line pt-6" />
      {forfait.nonInclus ? (
        <p className="relative mt-5 text-small text-mute">{forfait.nonInclus}</p>
      ) : null}
      {forfait.note ? (
        <p className="relative mt-4 border-t border-line pt-4 text-micro text-mute">{forfait.note}</p>
      ) : null}
    </article>
  );
}

/** Mention de transparence sur les frais technologiques. */
export function Transparence() {
  return (
    <div
      data-reveal
      className="mt-8 flex gap-4 rounded-card border border-line-strong bg-ink-raised px-5 py-5 sm:px-6"
    >
      <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-link" strokeWidth={1.75} />
      <p className="text-small text-mist">{transparenceFlair}</p>
    </div>
  );
}

function Cellule({ valeur }: { valeur: boolean | string }) {
  if (valeur === true)
    return (
      <>
        <Check aria-hidden="true" className="mx-auto size-[1.15rem] text-link" strokeWidth={2.25} />
        <span className="sr-only">Oui</span>
      </>
    );
  if (valeur === false)
    return (
      <>
        <span aria-hidden="true" className="text-mute">
          —
        </span>
        <span className="sr-only">Non</span>
      </>
    );
  return <span className="text-small font-semibold whitespace-nowrap text-bone">{valeur}</span>;
}

/** Tableau comparatif, dépliable. Défile à l'horizontale dans son cadre sur petit écran. */
export function TableauForfaits() {
  return (
    <details data-reveal className="group mt-6 rounded-frame border border-line bg-ink-raised/60">
      <summary
        className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-frame px-5
                   font-display text-subtitle font-bold text-bone transition-colors hover:text-link sm:px-6
                   [&::-webkit-details-marker]:hidden"
      >
        {flair.tableauTitre}
        <ChevronDown
          aria-hidden="true"
          className="size-5 shrink-0 text-mist transition-transform group-open:rotate-180"
        />
      </summary>

      <div className="border-t border-line px-2 pb-4 sm:px-4">
        {/* Petit écran : un onglet par forfait, sans défilement de côté. */}
        <div className="md:hidden">
          <OngletsFlair
            forfaits={forfaitsFlair.map((f) => ({ cle: f.cle, nom: f.nom, badge: f.badge }))}
            lignes={tableauFlair}
          />
        </div>
        {/* `relative` : les textes réservés aux lecteurs d'écran des cellules
            sont en position absolue ; sans référence ici, ils sortiraient du
            cadre défilant et élargiraient toute la page sur mobile. */}
        <div className="relative hidden overflow-x-auto md:block" tabIndex={0} aria-label={flair.tableauTitre}>
          <table className="w-full min-w-[40rem] border-collapse text-left">
            <caption className="sr-only">
              Comparaison des forfaits Réseaux sociaux, Essentiel, Professionnel et Premium de FLAIR
            </caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="sticky left-0 bg-ink-raised py-4 pr-4 pl-3 text-micro font-semibold text-mute">
                  Fonctionnalité
                </th>
                {forfaitsFlair.map((f) => (
                  <th
                    key={f.cle}
                    scope="col"
                    className={cn(
                      "px-3 py-4 text-center text-small font-bold text-bone",
                      f.badge && "bg-indigo/10 text-link",
                    )}
                  >
                    {f.nom}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableauFlair.map((ligne) => (
                <tr key={ligne.fonction} className="border-b border-line-faint last:border-0">
                  <th
                    scope="row"
                    className="sticky left-0 bg-ink-raised py-3 pr-4 pl-3 text-small font-normal text-mist"
                  >
                    {ligne.fonction}
                  </th>
                  {ligne.valeurs.map((valeur, i) => (
                    <td
                      key={forfaitsFlair[i].cle}
                      className={cn("px-3 py-3 text-center", forfaitsFlair[i].badge && "bg-indigo/10")}
                    >
                      <Cellule valeur={valeur} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </details>
  );
}

/** « Votre assistant IA vous appartient » : panneau à bordure en dégradé. */
export function Propriete() {
  return (
    <div data-reveal className="rounded-frame bg-accent p-px">
      <div className="relative overflow-hidden rounded-[calc(var(--radius-frame)-1px)] bg-ink-raised p-7 sm:p-10 lg:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -left-24 h-[26rem] w-[26rem] rounded-full
                     bg-[radial-gradient(circle,var(--color-indigo)_0%,transparent_65%)] opacity-20"
        />
        <p className="relative flex items-center gap-3 text-small text-mute">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          Propriété
        </p>
        <h2 className="relative mt-5 max-w-4xl text-display-2 text-bone">{flair.proprieteTitre}</h2>
        <div className="relative mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
          <div>
            <p className="text-lead text-mist">{flair.proprieteTexte}</p>
            <p className="mt-6 text-micro text-mute">{flair.proprieteNote}</p>
          </div>
          <ul className="grid content-start gap-4 sm:grid-cols-2">
            {flair.proprieteAvantages.map((a) => (
              <li key={a.titre} className="flex items-start gap-3.5">
                <Pastille icone={a.icone} className="size-9" />
                <span className="pt-1.5 text-small text-bone">{a.titre}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** Frise du pilote de 30 jours. */
export function PiloteFrise() {
  return (
    <ol className="relative mt-shelf">
      {flair.pilote.map((etape, i) => (
        <li key={etape.titre} data-reveal className="relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-5 pb-10 last:pb-0 sm:gap-x-8">
          {/* Trait de la frise, sauf après la dernière étape. */}
          {i < flair.pilote.length - 1 ? (
            <span aria-hidden="true" className="absolute top-12 bottom-1 left-[1.375rem] w-px bg-line-strong" />
          ) : null}
          <span
            aria-hidden="true"
            className="relative z-10 grid size-11 place-items-center rounded-full border border-indigo/45 bg-ink-raised font-display text-subtitle font-bold text-link"
          >
            {i + 1}
          </span>
          <div className="pt-1.5">
            <p className="text-micro text-mute">Étape {i + 1}</p>
            <h3 className="mt-1 font-display text-title font-bold text-bone">{etape.titre}</h3>
            <p className="mt-3 max-w-read text-mist">{etape.texte}</p>
            {"liste" in etape && etape.liste ? (
              <Puces items={etape.liste} colonnes className="mt-5" />
            ) : null}
            {i === flair.pilote.length - 1 ? (
              <div className="mt-6 grid gap-5 lg:grid-cols-2">
                {flair.options.map((option, j) => (
                  <div
                    key={option.titre}
                    className={cn(
                      "rounded-card border p-6",
                      j === 0 ? "border-indigo/45 bg-indigo/8" : "border-line bg-ink-raised",
                    )}
                  >
                    <h4 className="font-display text-subtitle font-bold text-bone">{option.titre}</h4>
                    {option.paragraphes.map((p) => (
                      <p key={p} className="mt-3 text-small text-mist">
                        {p}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Maintenance : deux options côte à côte. */
export function MaintenanceOptions() {
  const { autonome, geree } = flair;
  return (
    <div className="mt-shelf grid gap-6 lg:grid-cols-2">
      <article data-reveal className="flex flex-col rounded-frame border border-line bg-ink-raised p-7 sm:p-9">
        <h3 className="font-display text-title font-bold text-bone">{autonome.titre}</h3>
        <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
          <span className="text-gradient font-display text-[clamp(2.4rem,1.9rem+2vw,3.2rem)] leading-none font-bold">
            0 $
          </span>
          <span className="text-small text-mist">/mois de maintenance auprès d&apos;Alpha Marketing Studio</span>
        </p>
        <Puces items={autonome.points} className="mt-7 border-t border-line pt-6" />
      </article>

      <article
        data-reveal
        className="relative flex flex-col overflow-hidden rounded-frame border border-indigo/45 bg-ink-raised p-7 sm:p-9"
      >
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent" />
        <h3 className="font-display text-title font-bold text-bone">{geree.titre}</h3>
        <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-4">
          {forfaitsFlair.map((f) => (
            <div key={f.cle} className="bg-ink-raised px-3 py-3.5 text-center">
              <dt className="text-micro text-mute">{f.nom}</dt>
              <dd className="mt-1 font-display text-subtitle font-bold text-bone">
                {dollars(f.maintenance)}
                <span className="block text-micro font-normal text-mist">CAD/mois</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-small text-mist">{geree.couverture}</p>
        <Puces items={geree.points} className="mt-6 border-t border-line pt-6" />
        <p className="mt-6 text-micro text-mute">{geree.note}</p>
      </article>
    </div>
  );
}

/** Conditions techniques, discrètes. */
export function ConditionsTechniques() {
  return (
    <div data-reveal className="max-w-3xl border-t border-line pt-8">
      <h2 className="text-small font-semibold text-bone">{flair.conditionsTitre}</h2>
      <p className="mt-2 text-small text-mute">{flair.conditionsIntro}</p>
      <ul className="mt-3 space-y-1.5">
        {flair.conditions.map((c) => (
          <li key={c} className="relative pl-4 text-small text-mute">
            <span aria-hidden="true" className="absolute top-[0.7em] left-0 h-px w-2 bg-line-strong" />
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}
