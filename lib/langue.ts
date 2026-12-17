/**
 * Version anglaise du site.
 *
 * Le français reste la version principale. Les pages anglaises vivent
 * sous /en, avec leurs propres adresses ; cette table relie chaque page
 * française à son équivalent anglais. Une page absente de la table n'a
 * pas (encore) de version anglaise : le sélecteur de langue mène alors à
 * l'accueil de l'autre langue.
 */

export type Langue = "fr" | "en";

/** Page française → page anglaise. */
export const pagesAnglaises: Record<string, string> = {
  "/": "/en",
  "/portfolio": "/en/portfolio",
  "/services": "/en/services",
  "/services/publicite-meta": "/en/services/meta-ads",
  "/services/creation-site-web": "/en/services/website-design",
  "/services/gestion-reseaux-sociaux": "/en/services/social-media-management",
  "/services/tournage-video-marketing": "/en/services/video-production",
  "/services/seo-local": "/en/services/local-seo",
  "/a-propos": "/en/about",
  "/contact": "/en/contact",
  "/reservation": "/en/book",
  "/calculateur-budget-meta": "/en/meta-budget-calculator",
};

/** Page anglaise → page française. */
export const pagesFrancaises: Record<string, string> = Object.fromEntries(
  Object.entries(pagesAnglaises).map(([fr, en]) => [en, fr]),
);

export const estAnglais = (chemin: string) => chemin === "/en" || chemin.startsWith("/en/");

export const langueDe = (chemin: string): Langue => (estAnglais(chemin) ? "en" : "fr");

/** Retire la barre oblique finale, sauf pour la racine. */
const net = (chemin: string) => (chemin.length > 1 ? chemin.replace(/\/$/, "") : chemin);

/** Lien du sélecteur de langue : la même page dans l'autre langue, sinon l'accueil. */
export function autreLangue(chemin: string): { href: string; langue: Langue } {
  const c = net(chemin);
  if (estAnglais(c)) return { href: pagesFrancaises[c] ?? "/", langue: "fr" };
  return { href: pagesAnglaises[c] ?? "/en", langue: "en" };
}

/** Prix en anglais canadien : « $950 », « $1,999 ». */
export const price = (n: number) => `$${n.toLocaleString("en-CA")}`;
