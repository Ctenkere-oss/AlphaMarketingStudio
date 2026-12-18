import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Adresse du webhook n8n du formulaire 1 (offre de site web à 500 $).
  // Le navigateur y envoie directement : elle est fixée dans le code au
  // moment du build. Après l'avoir changée dans Netlify, redéployez.
  env: {
    FORM1_WEBHOOK_URL: process.env.FORM1_WEBHOOK_URL ?? "",
  },

  // Les icônes Lucide sont importées une par une plutôt qu'en bloc :
  // seules celles réellement utilisées atteignent le navigateur.
  experimental: {
    optimizePackageImports: ["lucide-react"],
    // Pas de cache Turbopack sur disque pendant le build de production.
    // Next 16.3 l'active par défaut ; ce cache (.next/cache/turbopack/*.sst)
    // conserve des valeurs de l'environnement, dont les secrets serveur
    // (MS_CLIENT_SECRET…), et Netlify l'embarque avec le déploiement : le
    // scan des secrets bloquait la mise en ligne. Le cache de développement
    // (turbopackFileSystemCacheForDev) n'est pas touché.
    turbopackFileSystemCacheForBuild: false,
  },

  // Le courriel de bienvenue est lu dans content/emails/ au moment où une
  // inscription est confirmée. Sans cette déclaration, le fichier ne
  // serait pas copié dans la fonction serveur déployée.
  outputFileTracingIncludes: {
    "/api/infolettre/confirmer": ["./content/emails/01-bienvenue.md"],
  },

  // Anciennes adresses, redirigées de façon permanente (301/308).
  async redirects() {
    return [
      {
        source: "/services/publicite-meta-tournage-video",
        destination: "/services/tournage-video-marketing",
        permanent: true,
      },
      // Le SEO local n'est plus un service seul : il fait partie de la création de site web.
      {
        source: "/services/seo-local",
        destination: "/services/creation-site-web",
        permanent: true,
      },
      {
        source: "/blogue/cout-campagne-meta-ads-pme-quebec",
        destination: "/blogue/cout-campagne-meta-ads-quebec",
        permanent: true,
      },
      {
        source: "/en/services/local-seo",
        destination: "/en/services/website-design",
        permanent: true,
      },
    ];
  },

  // En-têtes de sécurité. L'hébergeur ne les ajoute pas tout seul.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
