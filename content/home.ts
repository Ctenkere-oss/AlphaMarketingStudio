export const hero = {
  h1: "Des clients qui vous trouvent avant de trouver votre concurrent.",
  lead:
    "Nous gérons des campagnes de publicité Meta pour les PME du Grand Montréal — c'est le cœur du métier. Autour, tout ce qui les rend plus rentables : site web, réseaux sociaux, tournage vidéo, SEO local et agents IA.",
  ctaPrimary: { href: "/reservation", label: "Prendre un rendez-vous" },
  ctaSecondary: { href: "/services", label: "Voir les services" },
  assurances: [
    "Réponse sous 48 h ouvrables",
    "Sans engagement",
    "Rapport mensuel transparent",
  ],
  /**
   * Tableau de test de publicités — remplace la grille d'images.
   * Ce sont des TYPES D'ANGLE, pas des publicités inventées : le bloc
   * décrit une méthode de travail, il n'affirme rien sur des résultats.
   */
  tests: [
    { angle: "Le prix affiché", format: "Vidéo 15 s", state: "Retirée" },
    { angle: "Le problème d'abord", format: "Vidéo 30 s", state: "Retirée" },
    { angle: "Arrêter de booster", format: "Vidéo 20 s", state: "Active" },
    { angle: "La démonstration", format: "Carrousel", state: "Retirée" },
    { angle: "La question à l'écran", format: "Vidéo 15 s", state: "Retirée" },
    { angle: "L'offre datée", format: "Image fixe", state: "Retirée" },
  ],
  testsTitle: "Test de publicités en cours",
  testsCaption:
    "Plusieurs publicités en parallèle, chacune testant un angle différent. Celles qui ne trouvent pas leur public sont retirées en quelques jours, et leur budget va à celle qui reste.",
  winnerNote: "reçoit le budget des autres",
} as const;

export const credibility = {
  sectorsLabel: "Nous travaillons avec",
  note: "PME du Grand Montréal, de Laval à la Rive-Nord.",
  sectors: [
    "Cabinets d'avocats",
    "Cliniques et santé",
    "Comptables",
    "Restaurants",
    "Commerces de détail",
    "Entreprises de services",
  ],
} as const;

export const problem = {
  title: "Trois phrases que nous entendons chaque semaine",
  intro:
    "Ce ne sont pas des problèmes de marketing. Ce sont des problèmes d'argent qui sort sans revenir.",
  items: [
    {
      quote: "J'ai mis 800 $ sur Facebook le mois passé. Je n'ai rien vu passer.",
      diagnosis:
        "Un compte publicitaire monté à la va-vite dépense la totalité de son budget à trouver des gens qui aiment vos photos. Personne ne lui a jamais dit qu'il devait trouver des acheteurs. La différence tient à la structure du compte et à ce qu'on lui demande d'optimiser.",
    },
    {
      quote: "Le monde clique, mais personne ne m'appelle.",
      diagnosis:
        "Le trafic n'est presque jamais le problème. La page d'arrivée, elle, demande souvent au visiteur de faire un effort : chercher le numéro, deviner le prix, remplir onze champs. Chaque friction retirée est une soumission de plus.",
    },
    {
      quote: "Quand on cherche mon service à Montréal, c'est mon concurrent qui sort.",
      diagnosis:
        "La recherche locale se joue sur trois choses : une fiche d'entreprise complète et vivante, des pages qui répondent à la question exacte que les gens tapent, et un site assez rapide pour être servi en premier. Aucune des trois ne demande de budget publicitaire.",
    },
  ],
} as const;

export const method = {
  title: "Comment ça se passe, concrètement",
  intro:
    "Quatre étapes. La première est une consultation gratuite : vous repartez avec une idée claire de ce que nous ferions pour vous, même si on ne travaille pas ensemble.",
  steps: [
    {
      name: "Consultation",
      duration: "Semaine 1",
      body:
        "Vous nous parlez de votre entreprise, de vos clients et de vos objectifs. Nous vous expliquons comment nous travaillerions, ce que ça coûterait et par quoi commencer. C'est gratuit, et sans engagement.",
    },
    {
      name: "Stratégie",
      duration: "Semaine 1 à 2",
      body:
        "On choisit un objectif mesurable et un seul : appels, soumissions, réservations, ventes. Nous en déduisons le budget minimum viable, les audiences à tester et les messages à mettre de l'avant. Vous approuvez avant qu'un dollar soit dépensé.",
    },
    {
      name: "Exécution",
      duration: "En continu",
      body:
        "Montage du compte, mise en ligne des publicités, puis test après test. Les publicités qui ne performent pas sont coupées vite. Celles qui fonctionnent reçoivent le budget des autres.",
    },
    {
      name: "Rapport",
      duration: "Chaque mois",
      body:
        "Un rapport en français, lisible en cinq minutes : ce qui a été dépensé, ce que ça a rapporté, ce que nous changeons le mois prochain et pourquoi. Vos comptes vous appartiennent, vous voyez les mêmes chiffres que nous en tout temps.",
    },
  ],
} as const;

/**
 * Étude de cas : la campagne Loi C-12 de Barry Avocat.
 * Source : « Bilan de campagne / Barry Avocat », Alpha Marketing Studio,
 * 15 octobre 2026 (indicateurs du gestionnaire de publicités Meta et
 * exports du gestionnaire de formulaires). Les chiffres sont reproduits
 * tels quels, sans arrondi flatteur.
 */
export const caseStudy = {
  eyebrow: "Étude de cas",
  client: "Barry Avocat",
  title: "22 demandes qualifiées pour 471 $ de publicité",
  context:
    "Campagne Meta de génération de demandes pour un cabinet montréalais en droit de l'immigration, diffusée sur Facebook et Instagram du 13 septembre au 13 octobre 2026. La cible : les personnes du Québec visées par la loi C-12, une niche juridique étroite, soumise à des délais stricts.",
  chiffres: [
    { valeur: "22", libelle: "demandes reçues en 30 jours" },
    { valeur: "21,43 $", libelle: "coût moyen par demande" },
    { valeur: "7,3 %", libelle: "taux de clic, très élevé pour Facebook et Instagram" },
    { valeur: "−53 %", libelle: "de coût par demande entre la 1re et la 4e semaine" },
  ],
  budget: "Budget publicitaire total : 471 $, pour 11 505 personnes touchées au Québec.",
  qualiteTitre: "Des demandes qui correspondent au profil visé",
  qualite: [
    { valeur: "19 / 20", libelle: "ont demandé à être contactées pour une représentation" },
    { valeur: "11 / 20", libelle: "dossiers immédiatement actionnables pour le cabinet" },
    { valeur: "20 / 20", libelle: "personnes déjà au Canada, avec un numéro canadien" },
  ],
  evolutionTitre: "Le coût par demande, semaine après semaine",
  evolution: [
    { periode: "13 → 19 sept.", demandes: 4, cout: 31.82 },
    { periode: "20 → 26 sept.", demandes: 5, cout: 20.94 },
    { periode: "27 sept. → 3 oct.", demandes: 5, cout: 20.98 },
    { periode: "4 → 10 oct.", demandes: 7, cout: 14.97 },
  ],
  evolutionNote:
    "À budget quotidien constant. Une fois la phase d'apprentissage terminée, l'algorithme a trouvé les bonnes personnes : la quatrième semaine a livré le plus de demandes, au plus bas coût.",
  work: [
    "Campagne à objectif de génération de demandes, avec formulaire Meta intégré.",
    "Audience restreinte au Québec. Un ensemble testé hors Québec n'a produit aucune demande : il a été arrêté après 30 $.",
    "Suivi du coût par demande chaque semaine, à budget constant.",
    "Classement de chaque demande reçue, pour que le cabinet rappelle d'abord les dossiers prioritaires.",
    "Bilan final où chaque indicateur est expliqué en français clair.",
  ],
  contenu:
    "Le studio gère aussi les réseaux sociaux du cabinet depuis sa fondation : des vidéos courtes qui répondent aux questions posées en consultation. Les deux visuels de cette section en sont tirés.",
  source:
    "Source : bilan de campagne du 15 octobre 2026, indicateurs du gestionnaire de publicités Meta. Le classement des demandes repose sur les réponses au formulaire.",
} as const;

export const aboutShort = {
  title: "Pas d'intermédiaire. Jamais.",
  body: [
    "Chez Alpha Marketing Studio, votre compte publicitaire, vos campagnes, les réponses à vos courriels et votre rapport mensuel sont faits au même endroit, par le studio qui connaît votre dossier.",
    "Pas de gestionnaire de compte qui relaie vos questions à quelqu'un d'autre. Pas de junior à qui on refile votre budget parce que vous êtes un petit client.",
  ],
  cta: { href: "/a-propos", label: "Lire la suite" },
} as const;
