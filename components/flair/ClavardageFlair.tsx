"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { estAnglais, type Langue } from "@/lib/langue";
import { suivre } from "@/lib/suivi";

/*
 * FLAIR, l'assistant IA du site.
 *
 * La bulle n'existe que si NEXT_PUBLIC_FLAIR_WEBHOOK_URL est défini :
 * sans adresse, rien n'est rendu et rien n'est chargé.
 *
 * Le serveur (n8n) vérifie l'origine, limite le nombre de messages par
 * visiteur et pour tout le site, journalise l'échange et n'enregistre
 * un prospect qu'après un oui explicite. Ce composant ne garde que la
 * conversation en cours, dans le sessionStorage de l'onglet.
 */

const ADRESSE = process.env.NEXT_PUBLIC_FLAIR_WEBHOOK_URL ?? "";
const CLE_SESSION = "ams-flair-session";
const CLE_MESSAGES = "ams-flair-messages";
const LONGUEUR_MAX = 800;
const DELAI_MS = 30_000;

type Message = { de: "visiteur" | "flair"; texte: string; erreur?: boolean };

const textes = {
  fr: {
    ouvrir: "Discuter avec FLAIR",
    fermer: "Fermer la discussion",
    titre: "FLAIR",
    sousTitre: "Assistant IA d'Alpha Marketing Studio",
    accueil:
      "Bonjour ! Je suis FLAIR, l'assistant IA d'Alpha Marketing Studio. Posez-moi vos questions sur nos services et nos prix, ou laissez vos coordonnées pour qu'Ibrahima vous rappelle.",
    suggestions: [
      "Combien coûte la publicité Meta ?",
      "Je veux un site web",
      "Je veux qu'on me rappelle",
    ],
    champ: "Votre message",
    placeholder: "Écrivez votre message…",
    envoyer: "Envoyer",
    ecrit: "FLAIR écrit…",
    recommencer: "Nouvelle discussion",
    erreur:
      "Désolé, je n'arrive pas à répondre pour le moment. Écrivez à info@alphamarketingstudio.ca ou réservez un appel : /reservation",
    note: "Assistant IA : il peut se tromper. Vos messages servent uniquement à répondre à votre demande.",
    confidentialite: "Confidentialité",
    lienConfidentialite: "/politique-de-confidentialite",
  },
  en: {
    ouvrir: "Chat with FLAIR",
    fermer: "Close the chat",
    titre: "FLAIR",
    sousTitre: "Alpha Marketing Studio's AI assistant",
    accueil:
      "Hi! I'm FLAIR, Alpha Marketing Studio's AI assistant. Ask me about our services and prices, or leave your details and Ibrahima will call you back.",
    suggestions: ["How much do Meta ads cost?", "I need a website", "I'd like a call back"],
    champ: "Your message",
    placeholder: "Type your message…",
    envoyer: "Send",
    ecrit: "FLAIR is typing…",
    recommencer: "New chat",
    erreur:
      "Sorry, I can't answer right now. Email info@alphamarketingstudio.ca or book a call: /en/book",
    note: "AI assistant: it can make mistakes. Your messages are only used to answer your request.",
    confidentialite: "Privacy",
    lienConfidentialite: "/politique-de-confidentialite",
  },
} satisfies Record<Langue, unknown>;

function nouvelleSession() {
  const c = globalThis.crypto;
  if (c?.randomUUID) return c.randomUUID().replaceAll("-", "");
  return Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
}

function lire<T>(cle: string): T | null {
  try {
    const brut = window.sessionStorage.getItem(cle);
    return brut ? (JSON.parse(brut) as T) : null;
  } catch {
    return null;
  }
}

function ecrire(cle: string, valeur: unknown) {
  try {
    window.sessionStorage.setItem(cle, JSON.stringify(valeur));
  } catch {
    // Navigation privée ou stockage plein : la discussion reste en mémoire.
  }
}

/* Chemins du site, courriels et numéro du studio deviennent des liens.
   Le texte reste du texte : aucune balise HTML venant du serveur. */
const MOTIF =
  /([\w.+-]+@[\w-]+(?:\.[\w-]+)+)|(\b438[ .-]?816[ .-]?7935\b)|((?<=^|[\s(«"'])\/(?:[a-z0-9-]+\/?)*[a-z0-9-]*(?:#[a-z0-9-]+)?)/gi;

function Texte({ texte, auClic }: { texte: string; auClic: () => void }) {
  const morceaux: React.ReactNode[] = [];
  let dernier = 0;
  for (const m of texte.matchAll(MOTIF)) {
    const debut = m.index ?? 0;
    let brut = m[0];
    // Ponctuation finale : « /reservation. » → lien sur /reservation
    const fin = brut.match(/[.,;:!?)]+$/)?.[0] ?? "";
    if (fin) brut = brut.slice(0, -fin.length);
    if (debut > dernier) morceaux.push(texte.slice(dernier, debut));
    const cls = "font-semibold text-link underline underline-offset-4";
    if (m[1]) {
      morceaux.push(
        <a key={debut} href={`mailto:${brut}`} className={cls}>
          {brut}
        </a>,
      );
    } else if (m[2]) {
      morceaux.push(
        <a key={debut} href="tel:+14388167935" className={cls}>
          {brut}
        </a>,
      );
    } else {
      morceaux.push(
        <Link key={debut} href={brut} className={cls} onClick={auClic}>
          {brut}
        </Link>,
      );
    }
    if (fin) morceaux.push(fin);
    dernier = debut + m[0].length;
  }
  if (dernier < texte.length) morceaux.push(texte.slice(dernier));
  return <>{morceaux}</>;
}

export function ClavardageFlair() {
  const chemin = usePathname();
  const langue: Langue = estAnglais(chemin) ? "en" : "fr";
  const t = textes[langue];

  const [ouvert, setOuvert] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [brouillon, setBrouillon] = useState("");
  const [attente, setAttente] = useState(false);
  const session = useRef<string>("");
  const liste = useRef<HTMLDivElement>(null);
  const champ = useRef<HTMLTextAreaElement>(null);
  const bouton = useRef<HTMLButtonElement>(null);
  const premierEnvoi = useRef(true);
  const titreId = useId();

  const restaure = useRef(false);

  // À la première ouverture, reprend la discussion de l'onglet (après un rechargement).
  function ouvrir() {
    if (!restaure.current) {
      restaure.current = true;
      session.current = lire<string>(CLE_SESSION) ?? "";
      const anciens = lire<Message[]>(CLE_MESSAGES);
      if (anciens?.length) {
        setMessages(anciens);
        premierEnvoi.current = false;
      }
    }
    setOuvert(true);
  }

  useEffect(() => {
    if (messages.length) ecrire(CLE_MESSAGES, messages);
  }, [messages]);

  useEffect(() => {
    const el = liste.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, attente, ouvert]);

  useEffect(() => {
    if (ouvert) champ.current?.focus();
  }, [ouvert]);

  const fermer = useCallback(() => {
    setOuvert(false);
    bouton.current?.focus();
  }, []);

  // Sur téléphone, la fenêtre couvre la page : elle se ferme quand on suit un lien.
  const auClicLien = useCallback(() => {
    if (window.matchMedia("(max-width: 767px)").matches) setOuvert(false);
  }, []);

  async function envoyer(texte: string) {
    const message = texte.trim().slice(0, LONGUEUR_MAX);
    if (!message || attente) return;
    if (!session.current) {
      session.current = nouvelleSession();
      ecrire(CLE_SESSION, session.current);
    }
    setMessages((m) => [...m, { de: "visiteur", texte: message }]);
    setBrouillon("");
    setAttente(true);
    if (premierEnvoi.current) {
      premierEnvoi.current = false;
      suivre("Contact", "FLAIR");
    }

    const controle = new AbortController();
    const minuteur = window.setTimeout(() => controle.abort(), DELAI_MS);
    try {
      const reponse = await fetch(ADRESSE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: session.current, message, lang: langue, page: chemin }),
        signal: controle.signal,
      });
      const donnees = (await reponse.json().catch(() => null)) as { reply?: unknown; lead?: unknown } | null;
      const reply = typeof donnees?.reply === "string" ? donnees.reply.trim() : "";
      if (!reponse.ok || !reply) throw new Error(`HTTP ${reponse.status}`);
      setMessages((m) => [...m, { de: "flair", texte: reply }]);
      // Le serveur signale qu'un prospect vient d'être enregistré (avec son accord).
      if (donnees?.lead === true) suivre("Lead", "FLAIR");
    } catch {
      setMessages((m) => [...m, { de: "flair", texte: t.erreur, erreur: true }]);
    } finally {
      window.clearTimeout(minuteur);
      setAttente(false);
    }
  }

  function recommencer() {
    session.current = "";
    premierEnvoi.current = true;
    setMessages([]);
    try {
      window.sessionStorage.removeItem(CLE_SESSION);
      window.sessionStorage.removeItem(CLE_MESSAGES);
    } catch {
      // rien à nettoyer
    }
    champ.current?.focus();
  }

  if (!ADRESSE) return null;

  const affiches: Message[] = [{ de: "flair", texte: t.accueil }, ...messages];

  return (
    <>
      <button
        ref={bouton}
        type="button"
        onClick={() => (ouvert ? fermer() : ouvrir())}
        aria-expanded={ouvert}
        aria-controls="fenetre-flair"
        aria-label={ouvert ? t.fermer : t.ouvrir}
        className="fixed right-3 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-50 flex h-14 items-center gap-2 rounded-pill
          bg-linear-to-br from-indigo-deep to-violet-deep px-4 font-semibold text-white shadow-[0_10px_30px_-8px_rgba(124,58,237,0.7)]
          transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2
          focus-visible:outline-link md:right-6 md:bottom-6 print:hidden"
      >
        {ouvert ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        ) : (
          <>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A2.5 2.5 0 0 1 4 13.5z" />
              <path d="M9 9.5h.01M12 9.5h.01M15 9.5h.01" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
            <span className="hidden text-small sm:inline">{langue === "en" ? "Questions?" : "Une question ?"}</span>
          </>
        )}
      </button>

      {ouvert ? (
        <section
          id="fenetre-flair"
          role="dialog"
          aria-modal="false"
          aria-labelledby={titreId}
          lang={langue === "en" ? "en-CA" : "fr-CA"}
          onKeyDown={(e) => {
            if (e.key === "Escape") fermer();
          }}
          className="fixed inset-x-2 top-20 bottom-[calc(9.5rem+env(safe-area-inset-bottom))] z-50 flex flex-col overflow-hidden
            rounded-card border border-line-strong bg-ink-raised/98 shadow-2xl backdrop-blur md:inset-x-auto md:top-auto
            md:right-6 md:bottom-24 md:h-[min(36rem,calc(100dvh-8rem))] md:w-[24rem] print:hidden"
        >
          <header className="flex items-center gap-3 border-b border-line px-4 py-3">
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-full bg-linear-to-br from-indigo-deep to-violet-deep font-display text-small font-bold text-white"
            >
              F
            </span>
            <div className="min-w-0 flex-1">
              <h2 id={titreId} className="font-display text-body font-bold leading-tight text-bone">
                {t.titre}
              </h2>
              <p className="truncate text-micro text-mist">{t.sousTitre}</p>
            </div>
            {messages.length ? (
              <button
                type="button"
                onClick={recommencer}
                aria-label={t.recommencer}
                title={t.recommencer}
                className="grid size-9 place-items-center rounded-control text-mist hover:bg-white/5 hover:text-bone focus-visible:outline-2 focus-visible:outline-link"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" />
                </svg>
              </button>
            ) : null}
            <button
              type="button"
              onClick={fermer}
              aria-label={t.fermer}
              className="grid size-9 place-items-center rounded-control text-mist hover:bg-white/5 hover:text-bone focus-visible:outline-2 focus-visible:outline-link"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </header>

          <div
            ref={liste}
            data-lenis-prevent
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4"
          >
            {affiches.map((m, i) => (
              <p
                key={i}
                className={
                  m.de === "visiteur"
                    ? "ml-auto w-fit max-w-[85%] whitespace-pre-line rounded-2xl rounded-br-md bg-indigo-deep px-3.5 py-2.5 text-small text-white"
                    : `w-fit max-w-[90%] whitespace-pre-line rounded-2xl rounded-bl-md border px-3.5 py-2.5 text-small text-bone ${
                        m.erreur ? "border-danger/40 bg-danger/5" : "border-line bg-ink-panel"
                      }`
                }
              >
                <span className="sr-only">{m.de === "visiteur" ? (langue === "en" ? "You: " : "Vous : ") : "FLAIR : "}</span>
                <Texte texte={m.texte} auClic={auClicLien} />
              </p>
            ))}
            {attente ? (
              <p className="flex w-fit items-center gap-2 rounded-2xl rounded-bl-md border border-line bg-ink-panel px-3.5 py-2.5 text-small text-mist">
                <span aria-hidden="true" className="flex gap-1">
                  {[0, 1, 2].map((n) => (
                    <span
                      key={n}
                      className="size-1.5 animate-bounce rounded-full bg-mist motion-reduce:animate-none"
                      style={{ animationDelay: `${n * 150}ms` }}
                    />
                  ))}
                </span>
                {t.ecrit}
              </p>
            ) : null}
          </div>

          {messages.length === 0 ? (
            <div className="flex flex-wrap gap-2 px-4 pb-3">
              {t.suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => envoyer(s)}
                  className="rounded-pill border border-line-strong bg-white/4 px-3 py-1.5 text-micro text-bone hover:border-link
                    focus-visible:outline-2 focus-visible:outline-link"
                >
                  {s}
                </button>
              ))}
            </div>
          ) : null}

          <form
            className="flex items-end gap-2 border-t border-line px-3 py-3"
            onSubmit={(e) => {
              e.preventDefault();
              void envoyer(brouillon);
            }}
          >
            <label htmlFor="champ-flair" className="sr-only">
              {t.champ}
            </label>
            <textarea
              id="champ-flair"
              ref={champ}
              value={brouillon}
              onChange={(e) => setBrouillon(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  void envoyer(brouillon);
                }
              }}
              rows={1}
              maxLength={LONGUEUR_MAX}
              placeholder={t.placeholder}
              autoComplete="off"
              className="max-h-32 min-h-11 flex-1 resize-none rounded-control border border-line-strong bg-ink-panel px-3 py-2.5
                text-small text-bone placeholder:text-mute focus-visible:border-link focus-visible:outline-none"
            />
            <button
              type="submit"
              disabled={attente || !brouillon.trim()}
              aria-label={t.envoyer}
              className="grid size-11 shrink-0 place-items-center rounded-control bg-accent-deep text-white disabled:opacity-40
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
          <p className="px-4 pb-3 text-micro text-mute">
            {t.note}{" "}
            <Link href={t.lienConfidentialite} className="text-link underline underline-offset-4" onClick={auClicLien}>
              {t.confidentialite}
            </Link>
          </p>
        </section>
      ) : null}
    </>
  );
}
