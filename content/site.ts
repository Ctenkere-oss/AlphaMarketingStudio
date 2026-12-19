/**
 * Configuration de l'entreprise.
 * Un seul endroit à modifier pour les coordonnées, les liens sociaux
 * et le domaine. Tout le site lit ce fichier.
 */

/** Le domaine de production. */
const PRODUCTION = "https://alphamarketingstudio.ca";

/**
 * Adresse publique du site. `NEXT_PUBLIC_SITE_URL` la remplace le temps
 * d'une phase de test — par exemple l'adresse netlify.app, avant que le
 * domaine soit branché — pour que les liens des courriels (confirmation,
 * désabonnement) mènent bien au site de test. Retirez la variable une fois
 * le domaine branché.
 */
const urlSite = (process.env.NEXT_PUBLIC_SITE_URL || PRODUCTION).replace(/\/$/, "");

export const site = {
  name: "Alpha Marketing Studio",
  legalName: "Alpha Marketing Studio",
  tagline: "Studio d'acquisition numérique à Montréal",

  founder: {
    name: "Ibrahima Sory Barry",
    firstName: "Ibrahima",
    title: "Fondateur et stratège en acquisition payante",
    photoAlt:
      "Ibrahima Sory Barry, fondateur d'Alpha Marketing Studio, en veston et col roulé",
    /** Faits vérifiables, repris dans le balisage Person. */
    foundedYear: 2024,
    school: "HEC Montréal",
    program: "Gestion marketing",
    certification: "Social Media Management et Marketing — Meta",
  },

  email: "info@alphamarketingstudio.ca",
  /** Laisser vide pour ne pas afficher de téléphone sur le site. */
  phone: "438 816-7935" as string,
  /** Le même numéro pour les liens `tel:`, au format international. */
  phoneTel: "+14388167935",

  /** Sans barre oblique finale. Sert aux URL canoniques et au sitemap. */
  url: urlSite,
  /**
   * `true` hors du domaine de production (phase de test) : le site demande
   * alors aux moteurs de recherche de ne rien indexer.
   */
  horsProduction: urlSite !== PRODUCTION,

  city: "Montréal",
  region: "QC",
  regionName: "Québec",
  country: "CA",
  /** Zone de service : tout est offert à distance, sauf le tournage. */
  zoneService: "Service en ligne partout au Canada et à l'international.",
  /** Villes où le tournage se fait sur place (données Google du service Tournage). */
  areaServed: [
    "Montréal",
    "Laval",
    "Longueuil",
    "Terrebonne",
    "Repentigny",
    "Blainville",
    "Boisbriand",
  ],
  /** Coordonnées du centre-ville, utilisées pour le balisage LocalBusiness. */
  geo: { latitude: 45.5019, longitude: -73.5674 },

  /** Studio sans adresse publique : on affiche la région desservie. */
  address: {
    locality: "Montréal",
    region: "QC",
    country: "CA",
  },

  hours: "Du lundi au vendredi, de 12 h à 17 h (HE)",

  /** Réservation en ligne — Square Appointments. */
  booking: {
    /** Script d'intégration fourni par Square. Un seul endroit à changer. */
    scriptSrc:
      "https://square.site/appointments/buyer/widget/sa2qeqc11tmnqv/LTY36KK1T6QJV.js",
    /**
     * Page de réservation Square, en repli si l'intégration ne charge pas
     * (bloqueur de traceurs, script indisponible). Vide = le repli affiche
     * seulement le courriel. À récupérer dans Square : Rendez-vous →
     * Canaux en ligne → Site de réservation.
     */
    directUrl: "https://book.squareup.com/appointments/sa2qeqc11tmnqv/location/LTY36KK1T6QJV/services" as string,
  },
  responseTime: "48 h ouvrables",

  /**
   * Réseaux sociaux. L'ordre ici est celui des icônes affichées.
   * Un lien dont l'`url` est vide n'apparaît nulle part sur le site.
   *
   * `owner` dit à qui appartient le compte : au studio ou au fondateur.
   * Les deux s'affichent ensemble, mais les données structurées les
   * séparent — `sameAs` affirme que deux adresses désignent la même
   * entité, et le profil LinkedIn d'Ibrahima n'est pas le studio.
   */
  social: {
    instagram: {
      owner: "studio",
      label: "Instagram",
      handle: "@alphamarketingstudio",
      url: "https://www.instagram.com/alphamarketingstudio/",
    },
    facebook: {
      owner: "studio",
      label: "Facebook",
      handle: "Alpha Marketing Studio",
      // URL canonique du profil. Les paramètres de suivi qui suivaient
      // l'identifiant ont été retirés : ils n'ajoutent rien et exposent
      // le chemin de navigation d'où le lien a été copié.
      url: "https://www.facebook.com/profile.php?id=61581637425216",
    },
    /** Profil personnel du fondateur, paramètres de partage retirés. */
    linkedin: {
      owner: "fondateur",
      label: "LinkedIn",
      handle: "Ibrahima Barry",
      url: "https://www.linkedin.com/in/ibrahima-barry-1116b3238",
    },
  },

  /** Numéro d'entreprise du Québec. Vide = la mention n'apparaît pas. */
  neq: "" as string,

  /**
   * Adresse postale d'entreprise (une case postale convient). La LCAP
   * l'exige dans chaque courriel de l'infolettre : tant qu'elle est
   * incomplète, le pied de page n'affiche que la ville et le serveur le
   * signale. Un marqueur n'est jamais envoyé à un abonné.
   */
  postalAddress: "294, chemin de la Plucheraie, Sainte-Marthe-sur-le-Lac (QC) J0N 1P0" as string,

  /** Infolettre — voir lib/infolettre.ts. */
  languages: ["fr-CA", "en-CA"],

  /** Tarifs affichés publiquement. Modifier ici, jamais dans les composants. */
  /**
   * TPS et TVQ. `inscrit: false` : petit fournisseur, aucune taxe n'est
   * facturée, et le site n'écrit jamais « taxes en sus ». Le jour de
   * l'inscription (obligatoire au-delà de 30 000 $ de ventes sur quatre
   * trimestres consécutifs), passez `inscrit` à true et ajoutez les
   * numéros : toutes les mentions du site suivent.
   */
  taxes: { inscrit: false as boolean, tps: "", tvq: "" },

  pricing: {
    website: { amount: 499, currency: "CAD", label: "499 $" },
    /** Deuxième forfait : le site, plus la fiche d'établissement Google et le SEO. */
    websiteGoogle: { amount: 749, currency: "CAD", label: "749 $" },
    /**
     * Entretien du site. Prix de base minimum : il peut
     * augmenter selon la taille de l'entreprise, le trafic, etc.
     * L'hébergement et les frais propres au site sont payés par le client.
     */
    maintenance: {
      amount: 99,
      currency: "CAD",
      label: "99 $",
      variable: "tarif variable selon certains critères",
      criteres:
        "la taille de votre entreprise, le volume de trafic vers votre site, le nombre de pages et la fréquence des modifications demandées",
    },
    websiteDeliveryDays: 5,
  },
} as const;

/** « Prix en dollars canadiens[, taxes en sus]. » selon l'inscription aux taxes. */
export const mentionPrix = site.taxes.inscrit
  ? "Prix en dollars canadiens, taxes en sus."
  : "Prix en dollars canadiens.";
/** Suffixe après un prix : « , taxes en sus » ou rien. */
export const suffixeTaxes = site.taxes.inscrit ? ", taxes en sus" : "";
/** Phrase finale des descriptions d'offres (données structurées). */
export const phraseTaxes = site.taxes.inscrit ? " Taxes en sus." : "";

export type SocialLink = {
  owner: "studio" | "fondateur";
  label: string;
  handle: string;
  url: string;
};

/** Liens sociaux réellement affichables (ceux dont l'URL est remplie). */
export const socialLinks: SocialLink[] = Object.values(site.social)
  .map((s) => ({ owner: s.owner, label: s.label, handle: s.handle, url: s.url }))
  .filter((s) => s.url.length > 0);

/** Adresses `sameAs` d'une entité : seulement les comptes qui sont les siens. */
export const sameAsFor = (owner: SocialLink["owner"]) =>
  socialLinks.filter((s) => s.owner === owner).map((s) => s.url);

export const absoluteUrl = (path = "/") =>
  `${site.url}${path.startsWith("/") ? path : `/${path}`}`.replace(/\/$/, "") || site.url;
