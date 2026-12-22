"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { primaryCta, primaryNav, servicesMenu } from "@/content/nav";
import { ButtonLink } from "@/components/ui/Button";
import { Wordmark } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { navEn } from "@/content/en";
import { autreLangue, estAnglais } from "@/lib/langue";
import { Recherche } from "@/components/layout/Recherche";

const libellesFr = {
  allServices: "Voir tous les services et les prix",
  home: "Alpha Marketing Studio — retour à l'accueil",
  mainNav: "Navigation principale",
  mobileNav: "Navigation mobile",
  openMenu: "Ouvrir le menu",
  closeMenu: "Fermer le menu",
};

/** Sélecteur de langue : la même page dans l'autre langue (voir lib/langue.ts). */
function Bascule({ chemin }: { chemin: string }) {
  const cible = autreLangue(chemin);
  const versAnglais = cible.langue === "en";
  return (
    <Link
      href={cible.href}
      hrefLang={versAnglais ? "en-CA" : "fr-CA"}
      lang={versAnglais ? "en-CA" : "fr-CA"}
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-control border border-line-strong
                 px-3 text-micro font-semibold tracking-wide text-mist transition-colors
                 hover:border-white/25 hover:text-bone"
    >
      <span aria-hidden="true">{versAnglais ? "EN" : "FR"}</span>
      <span className="sr-only">{versAnglais ? "English version" : "Version française"}</span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  // Version anglaise : mêmes composants, libellés et liens de /en.
  const en = estAnglais(pathname);
  const nav = en ? navEn.primary : primaryNav;
  const menu = en ? navEn.servicesMenu : servicesMenu;
  const cta = en ? navEn.cta : primaryCta;
  const servicesHref = en ? navEn.servicesHref : "/services";
  const t = en ? navEn : libellesFr;
  // Le menu retient la page sur laquelle il a été ouvert. Dès que la
  // navigation change de page, il se referme de lui-même : c'est une
  // valeur dérivée, pas un effet qui court après le rendu.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Sous-menu « Services » (grand écran) : même principe, il se referme
  // de lui-même au changement de page.
  const [servicesOuvertSur, setServicesOuvertSur] = useState<string | null>(null);
  const servicesOuvert = servicesOuvertSur === pathname;
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesBoutonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!servicesOuvert) return;
    const fermer = (e: Event) => {
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        setServicesOuvertSur(null);
        servicesBoutonRef.current?.focus();
        return;
      }
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOuvertSur(null);
    };
    document.addEventListener("keydown", fermer);
    document.addEventListener("pointerdown", fermer);
    return () => {
      document.removeEventListener("keydown", fermer);
      document.removeEventListener("pointerdown", fermer);
    };
  }, [servicesOuvert]);

  // L'en-tête ne se densifie qu'une fois le héros dépassé.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu mobile : fermeture à Échap, verrou du défilement, piège à focus.
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenedOn(null);
        triggerRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.querySelector<HTMLElement>("a[href]")?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 transition-colors duration-300",
        open ? "z-[100]" : "z-50",
        // Le flou sur l’en-tête limiterait le menu fixe à la hauteur de celui-ci.
        !open && "supports-[backdrop-filter]:backdrop-blur-[14px]",
        open
          ? "border-b border-line bg-ink"
          : scrolled
            ? "border-b border-line bg-ink/78"
            : "border-b border-transparent bg-ink/30",
      )}
    >
      <Container className="flex h-17 items-center justify-between gap-6">
        <Link
          href={en ? "/en" : "/"}
          className="tap-safe rounded-md"
          aria-label={t.home}
        >
          <Wordmark />
        </Link>

        <nav aria-label={t.mainNav} className="hidden items-center gap-1 lg:flex">
          {nav.map((item) =>
            item.href === servicesHref ? (
              <div
                key={item.href}
                ref={servicesRef}
                className="relative"
                onMouseEnter={() => setServicesOuvertSur(pathname)}
                onMouseLeave={() => setServicesOuvertSur(null)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) setServicesOuvertSur(null);
                }}
              >
                <button
                  ref={servicesBoutonRef}
                  type="button"
                  aria-expanded={servicesOuvert}
                  aria-controls="sous-menu-services"
                  onClick={(e) => {
                    // À la souris, le survol a déjà ouvert le menu : le clic le
                    // garde ouvert. Au clavier ou au doigt, il bascule.
                    if ((e.nativeEvent as PointerEvent).pointerType === "mouse") setServicesOuvertSur(pathname);
                    else setServicesOuvertSur((c) => (c === pathname ? null : pathname));
                  }}
                  className={cn(
                    "flex items-center gap-1 rounded-md px-3 py-2 text-small font-medium transition-colors",
                    isActive(item.href) ? "text-bone" : "text-mist hover:text-bone",
                  )}
                >
                  {item.label}
                  <ChevronDown
                    size={15}
                    aria-hidden="true"
                    className={cn("transition-transform", servicesOuvert && "rotate-180")}
                  />
                </button>

                {/* Le panneau commence au ras du bouton : le pointeur passe de
                    l'un à l'autre sans traverser de vide qui refermerait le menu. */}
                <div
                  id="sous-menu-services"
                  hidden={!servicesOuvert}
                  className="absolute top-full left-1/2 w-[38rem] -translate-x-1/2 pt-3"
                >
                  <div className="overflow-hidden rounded-frame border border-line bg-ink-raised shadow-[0_24px_60px_-24px_rgb(0_0_0/0.8)]">
                    <span aria-hidden="true" className="block h-px bg-accent" />
                    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-6 gap-y-5 p-6">
                      {menu.map((groupe, g) => (
                        <div key={groupe.title} className={g === 1 ? "row-span-2" : ""}>
                          <p className="text-micro text-mute">{groupe.title}</p>
                          <ul className="mt-1.5">
                            {groupe.items.map((lien) => (
                              <li key={lien.href}>
                                <Link
                                  href={lien.href}
                                  aria-current={pathname === lien.href ? "page" : undefined}
                                  className={cn(
                                    "flex min-h-10 items-center rounded-md text-small transition-colors",
                                    pathname === lien.href ? "text-bone" : "text-mist hover:text-bone",
                                  )}
                                >
                                  {lien.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <Link
                      href={servicesHref}
                      className="flex min-h-12 items-center justify-between border-t border-line px-6 text-small font-semibold text-link transition-colors hover:text-bone"
                    >
                      {t.allServices}
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-2 text-small font-medium transition-colors",
                  isActive(item.href) ? "text-bone" : "text-mist hover:text-bone",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2 lg:gap-3">
          <Recherche en={en} />
          <div className="hidden items-center gap-3 lg:flex">
            <Bascule chemin={pathname} />
            <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <Bascule chemin={pathname} />
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpenedOn((current) => (current === pathname ? null : pathname))}
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="grid size-11 place-items-center rounded-control border border-line-strong
                         text-bone transition-colors hover:bg-white/6"
            >
              <span className="sr-only">{open ? t.closeMenu : t.openMenu}</span>
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </Container>

      <div
        id="menu-mobile"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 top-17 bottom-0 z-40 overflow-y-auto overscroll-y-contain border-t border-line
                   bg-ink px-gutter pt-4 pb-[calc(3rem+env(safe-area-inset-bottom))] lg:hidden"
      >
        <nav aria-label={t.mobileNav}>
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "block py-4 font-display text-[1.6rem] font-bold tracking-tight transition-colors",
                    isActive(item.href) ? "text-bone" : "text-mist",
                  )}
                >
                  {item.label}
                </Link>
                {item.href === servicesHref ? (
                  <ul className="-mt-1 pb-4">
                    {menu.flatMap((groupe) => groupe.items).map((lien) => (
                      <li key={lien.href}>
                        <Link
                          href={lien.href}
                          aria-current={pathname === lien.href ? "page" : undefined}
                          className={cn(
                            "flex min-h-11 items-center pl-4 text-body transition-colors",
                            pathname === lien.href ? "text-bone" : "text-mist",
                          )}
                        >
                          {lien.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink href={cta.href} size="lg" className="mt-8 w-full">
          {cta.label}
        </ButtonLink>
      </div>
    </header>
  );
}
