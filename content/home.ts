export const hero = {
  h1: "Des clients qui vous trouvent avant de trouver votre concurrent.",
  lead:
    "Nous gérons des campagnes de publicité Meta pour les PME du Grand Montréal — c'est le cœur du métier. Sites web et réseaux sociaux viennent en appui, quand ils rendent la publicité moins chère.",
  ctaPrimary: { href: "/reservation", label: "Prendre un rendez-vous" },
  ctaSecondary: { href: "/services", label: "Voir les services" },
  guideLink: { href: "#guide", label: "Ou commencez par le guide gratuit" },
  assurances: [
    "Réponse sous 48 h",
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
      quote: "J'ai mis 800 $ sur Facebook le mois passé. Je n'ai rien vu passer.",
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

export const caseStudy = {
  eyebrow: "Étude de cas",
  client: "Barry Avocat",
  title: "Un cabinet d'avocats qui publie comme un média",
  context:
    "Cabinet montréalais en droit de l'immigration et en droit des affaires. Une clientèle qui cherche des réponses avant de chercher un avocat, et qui pose ses questions sur Instagram et TikTok bien avant de décrocher le téléphone.",
  work: [
    "Ligne éditoriale bâtie sur les questions réellement posées en consultation : parrainage, permis de travail, refus, délais.",
    "Calendrier de publication récurrent sur Instagram et TikTok, tenu sans interruption.",
    "Tournage et montage des vidéos courtes : cadrage, éclairage, sous-titres, accroche dans les deux premières secondes.",
    "Format signature reconnaissable — décor, habillage graphique et typographie constants d'une vidéo à l'autre.",
    "Reprise des meilleures publications organiques en publicités, plutôt que de produire des publicités à part.",
  ],
  adsLink:
    "Ce mandat est un mandat de contenu, pas de publicité. Il est ici parce qu'il montre d'où viennent les meilleures publicités : les publications qui fonctionnent en organique deviennent les publicités qui coûtent le moins cher.",
  outcomeIntro:
    "Les résultats chiffrés de ce mandat appartiennent au client. Ils seront affichés ici une fois qu'il aura donné son accord et que nous aurons extrait les données exactes des comptes.",
  results: [
    {
      label: "Croissance de l'audience",
      note: "[[CHIFFRE À CONFIRMER : abonnés gagnés sur la période, Instagram et TikTok]]",
    },
    {
      label: "Portée des publications",
      note: "[[CHIFFRE À CONFIRMER : comptes atteints par mois, moyenne sur 3 mois]]",
    },
    {
      label: "Demandes de consultation",
      note: "[[CHIFFRE À CONFIRMER : demandes attribuées aux réseaux sociaux]]",
    },
  ],
  formats: [
    "Vidéo verticale de 15 à 30 secondes, sous-titrée",
    "Habillage graphique constant d'une publication à l'autre",
    "Publication simultanée sur Instagram et TikTok",
    "Reprise des meilleures publications en publicités",
  ],
} as const;

export const aboutShort = {
  title: "Pas d'intermédiaire. Jamais.",
  body: [
    "Chez Alpha Marketing Studio, votre compte publicitaire, vos campagnes, les réponses à vos courriels et votre rapport mensuel sont faits au même endroit, par le studio qui connaît votre dossier.",
    "Pas de gestionnaire de compte qui relaie vos questions à quelqu'un d'autre. Pas de junior à qui on refile votre budget parce que vous êtes un petit client.",
  ],
  cta: { href: "/a-propos", label: "Lire la suite" },
} as const;

export const guide = {
  title: "Les 7 erreurs qui font brûler un budget Meta Ads",
  subtitle: "Et comment les corriger cette semaine.",
  body:
    "Un guide court, écrit à partir des comptes publicitaires que nous ouvrons chaque mois. Les mêmes sept erreurs reviennent presque toujours, et six d'entre elles se corrigent en moins d'une heure sans budget supplémentaire.",
  bullets: [
    "Pourquoi votre objectif de campagne travaille probablement contre vous",
    "Le nombre d'ensembles de publicités à ne pas dépasser sous 1 000 $ par mois",
    "Ce qu'il faut regarder à la place du coût par clic",
  ],
  cta: "Recevoir le guide",
} as const;
