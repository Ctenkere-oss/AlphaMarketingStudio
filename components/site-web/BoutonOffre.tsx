"use client";

import dynamic from "next/dynamic";
import { useEffect, useId, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { formulaire1, siteWeb } from "@/content/site-web";
import { cn } from "@/lib/cn";

/*
 * Offre de site web à 500 $ : bouton + fenêtre surgissante du formulaire 1.
 *
 * Une seule fenêtre pour tout le site (<FenetreOffre />, montée dans le
 * gabarit racine). Chaque <BoutonOffre /> l'ouvre par un événement : les
 * réponses commencées restent donc en place, quel que soit le bouton
 * utilisé pour rouvrir la fenêtre.
 *
 * Le bouton reste un vrai lien vers /demarrer-mon-site : sans JavaScript,
 * avec un Ctrl/Cmd-clic ou un clic du milieu, la page du formulaire
 * s'ouvre normalement.
 */

const OUVRIR = "ams:offre";
const PRETE = "offre";

// Le formulaire n'est chargé qu'à la première ouverture, ou au survol du
// bouton : les pages qui affichent l'offre n'en paient pas le poids.
const charger = () => import("@/components/site-web/Formulaire1");
const Formulaire1 = dynamic(() => charger().then((m) => m.Formulaire1), {
  ssr: false,
  loading: () => <p className="py-10 text-small text-mist">Chargement du formulaire…</p>,
});

export function BoutonOffre({
  variant = "primary",
  size = "lg",
  className,
  libelle,
}: {
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  className?: string;
  /** Texte du bouton, si différent de « Choisir l'offre à 499 $ ». */
  libelle?: string;
}) {
  function ouvrir(e: React.MouseEvent<HTMLAnchorElement>) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    // Fenêtre absente (cas improbable) : on laisse le lien faire son travail.
    if (document.documentElement.dataset.fenetre !== PRETE) return;
    e.preventDefault();
    window.dispatchEvent(new Event(OUVRIR));
  }

  return (
    <ButtonLink
      href={siteWeb.chemin}
      variant={variant}
      size={size}
      className={className}
      onClick={ouvrir}
      onMouseEnter={charger}
      onFocus={charger}
      aria-haspopup="dialog"
    >
      {libelle ?? siteWeb.bouton}
    </ButtonLink>
  );
}

/** Prévient le moteur de mouvement : Lenis s'arrête tant que la fenêtre est ouverte. */
const signaler = (ouverte: boolean) =>
  window.dispatchEvent(new CustomEvent("ams:fenetre", { detail: { ouverte } }));

export function FenetreOffre() {
  const fenetre = useRef<HTMLDialogElement>(null);
  const [monte, setMonte] = useState(false);
  // Après un envoi réussi, la fenêtre suivante repart d'un formulaire vierge.
  const [cle, setCle] = useState(0);
  const envoye = useRef(false);
  const titreId = useId();

  useEffect(() => {
    const racine = document.documentElement;
    const ouvrir = () => {
      const d = fenetre.current;
      if (!d || d.open) return;
      setMonte(true);
      d.showModal();
      racine.classList.add("fenetre-ouverte");
      signaler(true);
    };
    racine.dataset.fenetre = PRETE;
    window.addEventListener(OUVRIR, ouvrir);
    return () => {
      window.removeEventListener(OUVRIR, ouvrir);
      delete racine.dataset.fenetre;
    };
  }, []);

  const fermer = () => fenetre.current?.close();

  return (
    <dialog
      ref={fenetre}
      aria-labelledby={titreId}
      data-lenis-prevent
      onClose={() => {
        document.documentElement.classList.remove("fenetre-ouverte");
        signaler(false);
        if (envoye.current) {
          envoye.current = false;
          setCle((c) => c + 1);
        }
      }}
      // Clic sur le fond assombri : on ferme, les réponses restent.
      onClick={(e) => {
        if (e.target === e.currentTarget) fermer();
      }}
      className={cn(
        "fenetre-offre m-auto w-full max-w-2xl overflow-y-auto overscroll-contain rounded-frame border border-line",
        "bg-ink-raised p-0 text-bone backdrop:bg-black/70",
        "max-h-[92dvh] max-sm:h-dvh max-sm:max-h-dvh max-sm:max-w-none max-sm:rounded-none max-sm:border-0",
      )}
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-ink-raised px-5 py-4 sm:px-8">
        <div>
          <p className="text-micro text-mute">{siteWeb.etiquette}</p>
          <h2 id={titreId} className="font-display text-subtitle font-bold text-bone">
            {formulaire1.titre}
          </h2>
        </div>
        <button
          type="button"
          onClick={fermer}
          className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong text-mist transition-colors hover:text-bone"
          aria-label="Fermer le formulaire"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div className="px-5 pt-5 pb-8 sm:px-8">
        <p className="mb-6 text-small text-mist">{formulaire1.intro}</p>
        {monte ? (
          <Formulaire1
            key={cle}
            onFermer={fermer}
            onEnvoye={() => {
              envoye.current = true;
            }}
          />
        ) : null}
      </div>
    </dialog>
  );
}
