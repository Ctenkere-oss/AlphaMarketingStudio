/**
 * Index de la recherche du site, construit après `next build`.
 *
 * Lit le sitemap généré, puis le HTML pré-rendu de chaque page
 * (.next/server/app/**.html) : titre, description, titres de sections et
 * texte du contenu principal (<main>). Écrit public/recherche.json, que la
 * boîte de recherche de l'en-tête charge à la première ouverture.
 *
 * Les pages absentes du sitemap (merci, confirmations de paiement, pages
 * non indexées) ne sont donc jamais proposées dans la recherche.
 */
import fs from "node:fs";
import path from "node:path";

const RACINE = process.cwd();
const APP = path.join(RACINE, ".next", "server", "app");
const SORTIE = path.join(RACINE, "public", "recherche.json");
const TEXTE_MAX = 16000;

// Pages rendues à la demande (pas de HTML pré-rendu) : titre et texte de secours.
const SECOURS = {
  "/contact": {
    t: "Contact — Alpha Marketing Studio",
    d: "Écrivez-nous : publicités Meta, site web, réseaux sociaux, vidéo ou agents IA. Réponse sous 48 h ouvrables, sans engagement.",
    h: ["Contact", "Formulaire", "Courriel", "Téléphone"],
    x: "Formulaire de contact. Écrivez-nous par courriel à info@alphamarketingstudio.ca ou appelez le 438 816-7935. Soumission, question, demande de prix, rendez-vous.",
  },
  "/en/contact": {
    t: "Contact — Alpha Marketing Studio",
    d: "Write to us about Meta ads, websites, social media, video or AI agents. Reply within 48 business hours.",
    h: ["Contact", "Form", "Email", "Phone"],
    x: "Contact form. Email info@alphamarketingstudio.ca or call 438 816-7935. Quote, question, pricing, appointment.",
  },
};

const ENTITES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", laquo: "«", raquo: "»", hellip: "…", ndash: "–", mdash: "—" };

function decoder(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITES[n.toLowerCase()] ?? m);
}

const nettoyer = (html) =>
  decoder(
    html
      .replace(/<(script|style|svg|noscript|template|video|iframe)\b[\s\S]*?<\/\1>/gi, " ")
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<\/(p|div|li|h[1-6]|section|article|td|th|dt|dd|summary)>/gi, ". ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .replace(/(\s*\.\s*){2,}/g, ". ")
    .replace(/\s+([.,])/g, "$1")
    .trim()
    .normalize("NFC");

const balise = (html, re) => {
  const m = html.match(re);
  return m ? nettoyer(m[1]) : "";
};

function fichierDe(chemin) {
  if (chemin === "/") return path.join(APP, "index.html");
  return path.join(APP, `${chemin.slice(1)}.html`);
}

function lire(chemin) {
  const fichier = fichierDe(chemin);
  if (!fs.existsSync(fichier)) return SECOURS[chemin] ? { u: chemin, ...SECOURS[chemin] } : null;
  const html = fs.readFileSync(fichier, "utf8");
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? html;
  const titre = balise(html, /<title>([\s\S]*?)<\/title>/i).replace(/\s*[|—–-]\s*Alpha Marketing Studio\s*$/i, "");
  const description = decoder(html.match(/<meta name="description" content="([^"]*)"/i)?.[1] ?? "");
  const h1 = balise(main, /<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const sections = [...main.matchAll(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/gi)].map((m) => nettoyer(m[1])).filter(Boolean);
  // Le fil d'Ariane et les menus ne disent rien du contenu de la page.
  let texte = nettoyer(main.replace(/<nav\b[\s\S]*?<\/nav>/gi, " ")).replace(/^[\s.·]+/, "");
  if (texte.length > TEXTE_MAX) texte = `${texte.slice(0, TEXTE_MAX)}…`;
  return {
    u: chemin,
    t: titre || h1,
    d: description,
    h: [...new Set([h1, ...sections].filter(Boolean))].slice(0, 40),
    x: texte,
  };
}

const sitemapFichier = path.join(APP, "sitemap.xml.body");
if (!fs.existsSync(sitemapFichier)) {
  console.warn("Recherche : sitemap introuvable, index non généré.");
  process.exit(0);
}
const chemins = [...fs.readFileSync(sitemapFichier, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
  const p = new URL(m[1]).pathname;
  return p.length > 1 ? p.replace(/\/$/, "") : p;
});

const index = [];
const manquantes = [];
for (const chemin of chemins) {
  const page = lire(chemin);
  if (page) index.push(page);
  else manquantes.push(chemin);
}

fs.writeFileSync(SORTIE, JSON.stringify(index));
console.log(
  `Recherche : ${index.length} pages indexées (${Math.round(fs.statSync(SORTIE).size / 1024)} ko)` +
    (manquantes.length ? ` — sans HTML : ${manquantes.join(", ")}` : ""),
);
