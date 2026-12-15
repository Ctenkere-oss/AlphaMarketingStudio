import type { Metadata } from "next";
import { absoluteUrl, site } from "@/content/site";
import { estAnglais, pagesAnglaises, pagesFrancaises } from "@/lib/langue";

type Input = {
  title: string;
  description: string;
  path: string;
  /** Image Open Graph propre à la page. Par défaut : celle générée pour la route. */
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
};

/**
 * Fabrique les métadonnées d'une page.
 * `title` : 50–60 caractères, `description` : 140–160. Le script
 * `npm run check:seo` vérifie ces bornes sur tout le site.
 */
export function buildMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  noIndex,
}: Input): Metadata {
  const url = absoluteUrl(path);
  // Version anglaise : chaque page déclare son équivalent dans l'autre
  // langue quand il existe (hreflang), le français restant la valeur par défaut.
  const anglais = estAnglais(path);
  const cheminFr = anglais ? pagesFrancaises[path] : path;
  const cheminEn = anglais ? path : pagesAnglaises[path];
  const languages: Record<string, string> = {};
  if (cheminFr) languages["fr-CA"] = absoluteUrl(cheminFr);
  if (cheminEn) languages["en-CA"] = absoluteUrl(cheminEn);
  if (cheminFr) languages["x-default"] = absoluteUrl(cheminFr);
  // Sans image explicite, on laisse la convention de fichier de Next
  // (`opengraph-image.tsx`) remplir `openGraph.images` et `twitter.images` :
  // chaque segment hérite de l'image du segment parent le plus proche.
  const images = image ? [{ url: image, width: 1200, height: 630, alt: title }] : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages,
    },
    // Pendant une phase de test (adresse provisoire), aucune page ne s'indexe.
    robots: noIndex || site.horsProduction ? { index: false, follow: false } : undefined,
    openGraph: {
      type,
      url,
      siteName: site.name,
      title,
      description,
      locale: anglais ? "en_CA" : "fr_CA",
      ...(cheminFr && cheminEn ? { alternateLocale: anglais ? "fr_CA" : "en_CA" } : {}),
      ...(images ? { images } : {}),
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(images ? { images: images.map((i) => i.url) } : {}),
    },
  };
}
