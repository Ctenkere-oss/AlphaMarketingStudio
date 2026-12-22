import { absoluteUrl, sameAsFor, site } from "@/content/site";

const ORG_ID = `${site.url}/#organization`;
const PERSON_ID = `${site.url}/#fondateur`;

/**
 * `Organization` et `LocalBusiness` fusionnés en une seule entité :
 * le studio n'a pas deux identités. Le `@id` stable
 * permet aux autres blocs d'y faire référence sans se répéter.
 */
export function organizationSchema() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: site.name,
    url: site.url,
    email: site.email,
    ...(site.phone ? { telephone: site.phoneTel } : {}),
    description:
      "Studio d'acquisition numérique à Montréal spécialisé en publicités Meta. Création de sites web, gestion des réseaux sociaux, tournage vidéo et agents IA sur mesure.",
    founder: { "@id": PERSON_ID },
    knowsLanguage: site.languages,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    areaServed: zoneEnLigne,
    ...(sameAsFor("studio").length ? { sameAs: sameAsFor("studio") } : {}),
  };
}

export function personSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.founder.name,
    jobTitle: site.founder.title,
    worksFor: { "@id": ORG_ID },
    url: absoluteUrl("/a-propos"),
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: site.founder.school,
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certificate",
      name: site.founder.certification,
      recognizedBy: { "@type": "Organization", name: "Meta" },
    },
    knowsAbout: [
      "Publicité Meta",
      "Facebook Ads",
      "Instagram Ads",
      "Marketing de contenu",
      "Référencement de sites web",
      "Agents d'intelligence artificielle",
      "Automatisation du service à la clientèle",
      "Prospection B2B",
    ],
    ...(sameAsFor("fondateur").length ? { sameAs: sameAsFor("fondateur") } : {}),
  };
}

type Offre = { name?: string; price: number; currency: string; description?: string };

/** Services offerts à distance : partout au Canada et à l'international. */
const zoneEnLigne = [
  { "@type": "Country", name: "Canada" },
  { "@type": "Place", name: "International" },
];

export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
  offer?: Offre;
  /** Plusieurs offres pour un même service (les forfaits d'ALFA, par exemple). */
  offers?: Offre[];
}) {
  const offre = (o: Offre) => ({
    "@type": "Offer",
    ...(o.name ? { name: o.name } : {}),
    price: o.price,
    priceCurrency: o.currency,
    ...(o.description ? { description: o.description } : {}),
    availability: "https://schema.org/InStock",
  });
  const toutes = [...(input.offer ? [input.offer] : []), ...(input.offers ?? [])];

  return {
    "@type": "Service",
    "@id": `${absoluteUrl(input.path)}/#service`,
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { "@id": ORG_ID },
    // Le tournage se fait sur place dans le Grand Montréal ; le reste, à distance.
    areaServed: /tournage-video-marketing|video-production/.test(input.path)
      ? site.areaServed.map((name) => ({ "@type": "City", name }))
      : zoneEnLigne,
    ...(toutes.length === 1 ? { offers: offre(toutes[0]) } : {}),
    ...(toutes.length > 1 ? { offers: toutes.map(offre) } : {}),
  };
}

export function faqSchema(items: { question: string; plainAnswer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.plainAnswer },
    })),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((step, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: step.name,
      item: absoluteUrl(step.path),
    })),
  };
}

export function articleSchema(input: {
  title: string;
  description: string;
  path: string;
  published: string;
  updated?: string;
  image?: string;
}) {
  return {
    "@type": "Article",
    headline: input.title,
    description: input.description,
    url: absoluteUrl(input.path),
    datePublished: input.published,
    dateModified: input.updated ?? input.published,
    inLanguage: "fr-CA",
    author: { "@id": PERSON_ID },
    publisher: { "@id": ORG_ID },
    image: input.image ? absoluteUrl(input.image) : `${absoluteUrl(input.path)}/opengraph-image`,
    mainEntityOfPage: absoluteUrl(input.path),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: "fr-CA",
    publisher: { "@id": ORG_ID },
  };
}
