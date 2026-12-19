import type { MetadataRoute } from "next";
import { absoluteUrl, site } from "@/content/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Phase de test : rien ne doit être indexé, sinon Google garderait en
  // mémoire une copie du site sous l'adresse provisoire.
  if (site.horsProduction) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Page de remerciement et routes d'API : aucun intérêt en recherche.
        disallow: ["/merci", "/paiement-confirme/", "/api/"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: site.url,
  };
}
