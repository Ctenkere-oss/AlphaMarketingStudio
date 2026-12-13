/**
 * Sujets qu'un lien peut pré-remplir dans le formulaire de contact
 * (`/contact?plan=alfa-essentiel`, `/contact?service=flair`).
 *
 * Liste blanche : une valeur absente d'ici est ignorée, en page comme
 * dans le courriel. Personne ne peut donc faire afficher ou expédier un
 * texte arbitraire en trafiquant l'adresse.
 *
 * Module volontairement minuscule : le formulaire, côté navigateur,
 * l'importe sans embarquer tout le contenu des pages des agents.
 */
export const sujets = {
  "alfa-essentiel": {
    libelle: "ALFA Essentiel",
    titre: "Démarrer avec ALFA Essentiel",
    intro:
      "Laissez vos coordonnées : je vous réponds sous 48 h pour fixer votre appel d'accueil de 30 minutes.",
    message:
      "Bonjour, je souhaite démarrer avec le forfait ALFA Essentiel. Nos secteurs et villes cibles : ",
  },
  "alfa-croissance": {
    libelle: "ALFA Croissance",
    titre: "Démarrer avec ALFA Croissance",
    intro:
      "Laissez vos coordonnées : je vous réponds sous 48 h pour fixer votre appel d'accueil de 30 minutes.",
    message:
      "Bonjour, je souhaite démarrer avec le forfait ALFA Croissance. Nos secteurs et villes cibles : ",
  },
  flair: {
    libelle: "FLAIR — réceptionniste IA",
    titre: "Réserver une démo de FLAIR",
    intro:
      "Dites-moi en quelques mots comment vos clients vous joignent aujourd'hui : je vous réponds sous 48 h pour fixer la démo.",
    message:
      "Bonjour, j'aimerais une démo de FLAIR. Les canaux par lesquels nos clients nous joignent : ",
  },
} as const;

export type CleSujet = keyof typeof sujets;

export const lireSujet = (valeur: unknown): CleSujet | null =>
  typeof valeur === "string" && Object.hasOwn(sujets, valeur) ? (valeur as CleSujet) : null;
