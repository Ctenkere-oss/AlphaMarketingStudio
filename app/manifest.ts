import type { MetadataRoute } from "next";

/** Manifeste web : nom et couleurs quand le site est ajouté à l'écran d'accueil. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Alpha Marketing Studio",
    short_name: "Alpha Marketing",
    description: "Studio d'acquisition numérique pour PME du Grand Montréal.",
    lang: "fr-CA",
    start_url: "/",
    display: "standalone",
    background_color: "#07070b",
    theme_color: "#07070b",
    icons: [
      { src: "/icon", sizes: "32x32", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
