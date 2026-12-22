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
      "Laissez vos coordonnées : nous vous répondons sous 48 h ouvrables pour fixer votre appel d'accueil de 30 minutes.",
    message:
      "Bonjour, je souhaite démarrer avec le forfait ALFA Essentiel. Nos secteurs et villes cibles : ",
  },
  "alfa-croissance": {
    libelle: "ALFA Croissance",
    titre: "Démarrer avec ALFA Croissance",
    intro:
      "Laissez vos coordonnées : nous vous répondons sous 48 h ouvrables pour fixer votre appel d'accueil de 30 minutes.",
    message:
      "Bonjour, je souhaite démarrer avec le forfait ALFA Croissance. Nos secteurs et villes cibles : ",
  },
  "jess-essentiel": {
    libelle: "JESS Essentiel",
    titre: "Démarrer avec JESS Essentiel",
    intro:
      "Laissez vos coordonnées : nous vous répondons sous 48 h ouvrables pour préparer l'installation de JESS.",
    message:
      "Bonjour, je souhaite démarrer avec le forfait JESS Essentiel. Notre entreprise et la boîte courriel à brancher : ",
  },
  "jess-pro": {
    libelle: "JESS Pro",
    titre: "Démarrer avec JESS Pro",
    intro:
      "Laissez vos coordonnées : nous vous répondons sous 48 h ouvrables pour préparer l'installation de JESS.",
    message:
      "Bonjour, je souhaite démarrer avec le forfait JESS Pro. Notre entreprise et les boîtes courriel et l'agenda à brancher : ",
  },
  "jess-premium": {
    libelle: "JESS Premium",
    titre: "Démarrer avec JESS Premium",
    intro:
      "Laissez vos coordonnées : nous vous répondons sous 48 h ouvrables pour préparer l'installation de JESS.",
    message:
      "Bonjour, je souhaite démarrer avec le forfait JESS Premium. Notre entreprise et nos outils, nos procédures et ce que JESS devrait prendre en charge : ",
  },
  "flair-reseaux-sociaux": {
    libelle: "Pilote FLAIR Réseaux sociaux",
    titre: "Démarrer mon pilote FLAIR Réseaux sociaux",
    intro:
      "Laissez vos coordonnées : nous vous répondons sous 48 h ouvrables pour fixer la consultation et l'analyse de vos besoins, première étape du pilote.",
    message:
      "Bonjour, je souhaite démarrer un pilote FLAIR Réseaux sociaux. Notre entreprise, notre page Facebook et notre compte Instagram : ",
  },
  "flair-essentiel": {
    libelle: "Pilote FLAIR Essentiel",
    titre: "Démarrer mon pilote FLAIR Essentiel",
    intro:
      "Laissez vos coordonnées : nous vous répondons sous 48 h ouvrables pour fixer la consultation et l'analyse de vos besoins, première étape du pilote.",
    message:
      "Bonjour, je souhaite démarrer un pilote FLAIR Essentiel. Notre entreprise et les canaux qui nous intéressent : ",
  },
  "flair-professionnel": {
    libelle: "Pilote FLAIR Professionnel",
    titre: "Démarrer mon pilote FLAIR Professionnel",
    intro:
      "Laissez vos coordonnées : nous vous répondons sous 48 h ouvrables pour fixer la consultation et l'analyse de vos besoins, première étape du pilote.",
    message:
      "Bonjour, je souhaite démarrer un pilote FLAIR Professionnel. Notre entreprise et les canaux qui nous intéressent : ",
  },
  "flair-premium": {
    libelle: "Pilote FLAIR Premium",
    titre: "Démarrer mon pilote FLAIR Premium",
    intro:
      "Laissez vos coordonnées : nous vous répondons sous 48 h ouvrables pour fixer la consultation et l'analyse de vos besoins, première étape du pilote.",
    message:
      "Bonjour, je souhaite démarrer un pilote FLAIR Premium. Notre entreprise et les canaux qui nous intéressent : ",
  },
  /** Ancien lien de démo : on le garde pour les adresses déjà partagées. */
  flair: {
    libelle: "FLAIR — assistant IA",
    titre: "Parler de FLAIR",
    intro:
      "Dites-nous en quelques mots comment vos clients vous joignent aujourd'hui : nous vous répondons sous 48 h ouvrables.",
    message:
      "Bonjour, j'aimerais en savoir plus sur FLAIR. Les canaux par lesquels nos clients nous joignent : ",
  },
} as const;

export type CleSujet = keyof typeof sujets;

export const lireSujet = (valeur: unknown): CleSujet | null =>
  typeof valeur === "string" && Object.hasOwn(sujets, valeur) ? (valeur as CleSujet) : null;
