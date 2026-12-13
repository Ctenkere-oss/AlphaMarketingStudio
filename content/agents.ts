/**
 * Les deux agents IA du studio : ALFA (prospection B2B) et FLAIR
 * (réception des appels et des messages).
 *
 * Source des faits : la description fournie par le studio en décembre
 * 2026. Rien ici n'est un résultat : les nombres sont des réglages de
 * produit ou des prix, jamais des performances. ALFA n'a pas encore de
 * résultats publics ; FLAIR n'est décrit chez Barry Avocat que pour ce
 * qui est réellement en service.
 */

import { site } from "./site";

/** Coordonnées affichées sur les pages des agents : celles du site. */
export const agentsContact = {
  email: site.email,
  phone: site.phone,
  tel: site.phoneTel,
} as const;

export type Etape = { titre: string; texte: string };
export type Qa = { question: string; reponse: string[] };

export type Forfait = {
  /** Clé de la liste blanche content/sujets.ts. */
  cle: "alfa-essentiel" | "alfa-croissance";
  nom: string;
  prix: number;
  /** Badge facultatif sur la carte. */
  badge?: string;
  resume: string;
  inclus: string[];
  /**
   * TODO Stripe — lien Stripe Checkout de ce forfait, quand il existera.
   * Vide : le bouton mène au formulaire de contact, forfait pré-rempli.
   */
  checkoutUrl: string;
};

// ---------------------------------------------------------------------------
// ALFA — Autonomous Lead Finding Agent
// ---------------------------------------------------------------------------

export const alfa = {
  slug: "alfa-prospection-b2b",
  nom: "ALFA",
  nav: "ALFA — prospection B2B par IA",
  acronyme: "Autonomous Lead Finding Agent",
  acronymeFr: "agent autonome de recherche de prospects",
  metaTitle: "ALFA : agent IA de prospection B2B, conçu pour la LCAP",
  metaDescription:
    "ALFA trouve des prospects B2B, vérifie chacun, leur écrit depuis votre propre boîte et livre des numéros à appeler. Conçu pour suivre la LCAP et la Loi 25.",

  h1: "Des prospects trouvés, vérifiés et contactés pour vous",
  promesse:
    "Dans le respect des règles canadiennes anti-pourriel. ALFA trouve des entreprises qui correspondent à votre cible, vérifie chacune, leur envoie un premier courriel personnalisé depuis votre propre boîte, et remet à votre équipe une liste de numéros d'entreprise à appeler. Côté courriel, vous n'avez rien à faire.",
  carte:
    "Un agent IA qui trouve des prospects B2B, vérifie chacun, leur écrit depuis votre boîte et livre à votre équipe des numéros à appeler.",
  prixCarte: "À partir de 650 $ / mois",
  boutonHero: "Choisir mon forfait",

  etapesTitre: "Comment fonctionne ALFA",
  etapesIntro: "Six étapes, du moteur de recherche à votre boîte de réception. Vous approuvez le modèle de courriel au départ ; le reste tourne seul.",
  etapes: [
    {
      titre: "Recherche",
      texte:
        "ALFA cherche les entreprises qui correspondent à votre cible — un secteur dans une ville, par exemple les studios de Pilates à Montréal — dans les fiches d'entreprise Google.",
    },
    {
      titre: "Vérification",
      texte:
        "Il écarte les doublons, vos clients, les entreprises déjà contactées et celles de votre liste d'exclusion. Puis il visite le site de chacune, en respectant ses consignes aux robots, pour relever le courriel général et le numéro qu'elle publie elle-même — et il note où et quand il les a trouvés.",
    },
    {
      titre: "Courriel personnalisé",
      texte:
        "L'IA rédige un premier courriel à partir de ce que l'entreprise fait réellement, en français ou en anglais selon la langue de son site. Jamais de prix, jamais de fausse promesse, toujours une mention de désabonnement et de confidentialité. Chaque courriel est vérifié, puis verrouillé : modifié après approbation, il ne part pas.",
    },
    {
      titre: "Envoi automatique",
      texte:
        "Les courriels partent un par un, avec une pause entre chacun, depuis votre propre boîte professionnelle. Jamais d'envoi en masse, et des plafonds par jour et par campagne.",
    },
    {
      titre: "Liste d'appels",
      texte:
        "Chaque jour, votre équipe reçoit des numéros d'entreprise vérifiés à appeler. Ce sont de vraies personnes de votre équipe qui appellent.",
    },
    {
      titre: "Réponses et rapports",
      texte:
        "Chaque réponse est lue et classée. Un refus, un désabonnement, une plainte ou une demande de confidentialité : l'entreprise passe aussitôt sur la liste d'exclusion. Un intérêt : vous êtes alerté sur-le-champ pour faire le suivi.",
    },
  ] satisfies Etape[],

  conformiteTitre: "Conçu pour suivre les règles canadiennes",
  conformiteIntro:
    "La prospection par courriel est encadrée au Canada. ALFA a été construit autour de ces règles plutôt que de les contourner : c'est ce qui rend chaque prospect défendable.",
  conformite: [
    {
      titre: "LCAP — Loi canadienne anti-pourriel",
      texte:
        "Les courriels ne vont qu'aux adresses professionnelles que l'entreprise publie elle-même bien en vue, sur son site par exemple, sans mention refusant la sollicitation, et le message porte sur son activité. Chaque courriel identifie l'expéditeur et contient un désabonnement qui fonctionne.",
    },
    {
      titre: "Loi 25 et LPRPDE",
      texte:
        "Le strict minimum est recueilli : des coordonnées d'affaires, rien de personnel. Une preuve est conservée pour chaque prospect, et les demandes de confidentialité sont respectées.",
    },
    {
      titre: "Règles du CRTC sur le télémarketing",
      texte:
        "Les appels entre entreprises sont exemptés des règles de la Liste nationale de numéros de télécommunication exclus (LNNTE), mais votre entreprise doit s'y inscrire, suivre les règles du télémarketing et tenir sa propre liste de numéros à ne pas appeler. ALFA l'inclut : un formulaire simple où votre équipe ajoute un numéro qui ne veut plus être appelé, et ce numéro ne vous est plus jamais livré.",
    },
    {
      titre: "Une preuve pour chaque prospect",
      texte:
        "Pour chaque courriel et chaque numéro : la page où il a été trouvé, la date, et la raison pour laquelle l'entreprise correspond à votre cible.",
    },
    {
      titre: "Des numéros publiés par l'entreprise",
      texte:
        "Uniquement des sources que l'entreprise publie elle-même : son site, sa fiche Google. Jamais les réseaux sociaux, jamais un numéro personnel.",
    },
    {
      titre: "De vraies personnes au téléphone",
      texte: "Les appels sont faits par votre équipe. Aucun appel de prospection par une voix d'IA.",
    },
  ],
  conformiteNote:
    "ALFA est conçu pour suivre ces règles ; cette page n'est pas un avis juridique. Avant tout appel de prospection, votre entreprise doit s'inscrire à la Liste nationale de numéros de télécommunication exclus (LNNTE).",

  rapportsTitre: "Vous savez tout ce qui part, et pourquoi",
  rapportsIntro:
    "Des rapports clairs, et une alerte dès qu'un prospect lève la main.",
  rapports: [
    {
      titre: "Chaque jour",
      texte:
        "Prospects trouvés, courriels envoyés, numéros livrés, et la justification légale de chaque courriel.",
    },
    { titre: "Chaque semaine", texte: "Les sept derniers jours, regroupés." },
    { titre: "Chaque mois", texte: "Le mois complet, regroupé." },
    {
      titre: "En temps réel",
      texte: "Une alerte instantanée quand un prospect manifeste de l'intérêt, pour qu'une personne fasse le suivi.",
    },
  ],

  forfaitsTitre: "Deux forfaits, sans frais d'installation",
  forfaitsIntro: "Prix en dollars canadiens, taxes en sus.",
  forfaits: [
    {
      cle: "alfa-essentiel",
      nom: "ALFA Essentiel",
      prix: 650,
      resume: "Pour démarrer une prospection régulière sur un marché ciblé.",
      inclus: [
        "Jusqu'à 5 courriels personnalisés par jour ouvrable (environ 100 par mois), envoyés automatiquement",
        "Jusqu'à 10 numéros d'entreprise vérifiés par jour ouvrable (environ 200 par mois)",
        "Jusqu'à 2 secteurs cibles et 3 villes",
        "1 boîte d'envoi (Microsoft 365 / Outlook)",
        "Courriels en français et en anglais",
        "Gestion automatique des réponses : refus, désabonnements, alertes d'intérêt",
        "Rapports quotidiens, hebdomadaires et mensuels",
        "Liste interne de numéros à ne pas appeler",
      ],
      checkoutUrl: "",
    },
    {
      cle: "alfa-croissance",
      nom: "ALFA Croissance",
      prix: 950,
      badge: "Recommandé",
      resume: "Pour couvrir plus de secteurs et de villes, avec un suivi mensuel.",
      inclus: [
        "Jusqu'à 10 courriels personnalisés par jour ouvrable (environ 200 par mois), envoyés automatiquement",
        "Jusqu'à 15 numéros d'entreprise vérifiés par jour ouvrable (environ 300 par mois)",
        "Jusqu'à 5 secteurs cibles et 10 villes",
        "Tout ce qu'inclut Essentiel",
        "Prospects excédentaires mis en réserve pour les campagnes suivantes",
        "Bilan de performance mensuel de 30 minutes",
        "Soutien prioritaire",
      ],
      checkoutUrl: "",
    },
  ] satisfies Forfait[],
  forfaitsConditions: [
    "Engagement minimal de 3 mois, puis de mois en mois.",
    "Aucuns frais d'installation : la mise en place est incluse, pendant l'appel d'accueil.",
  ],
  boutonForfait: "Commencer",

  accueilTitre: "Votre appel d'accueil de 30 minutes",
  accueilIntro: "Après l'inscription, une demi-heure suffit pour tout régler.",
  accueil: [
    "On définit vos secteurs cibles, vos villes et votre offre.",
    "Nous écrivons votre modèle de courriel, et vous l'approuvez : rien ne part sans votre accord.",
    "Nous connectons votre boîte professionnelle, de façon sécurisée.",
    "Nous vérifions l'authentification de votre domaine (SPF, DKIM, DMARC), pour que vos courriels arrivent en boîte de réception.",
    "Nous vous rappelons l'inscription à la LNNTE avant la prospection téléphonique.",
    "On choisit qui reçoit les rapports.",
  ],
  accueilDelai: "Les premiers courriels partent de 3 à 5 jours ouvrables après l'appel d'accueil.",
  accueilInfra:
    "ALFA tourne sur l'infrastructure d'Alpha Marketing Studio. Vous recevez les résultats — les courriels partent de votre boîte, les listes d'appels et les rapports arrivent chez vous. Il n'y a rien à installer.",

  faq: [
    {
      question: "Est-ce légal ?",
      reponse: [
        "ALFA est conçu pour suivre la LCAP, la Loi 25, la LPRPDE et les règles du CRTC : courriels seulement aux adresses professionnelles que l'entreprise publie elle-même, un désabonnement dans chaque message, une preuve conservée pour chaque prospect.",
        "Ce n'est pas un avis juridique. Si votre situation soulève une question précise, posez-la à un avocat.",
      ],
    },
    {
      question: "Est-ce que je dois faire quelque chose ?",
      reponse: [
        "Côté courriel, non : une fois votre modèle approuvé pendant l'appel d'accueil, ALFA trouve, écrit, envoie et trie les réponses. Votre équipe appelle les numéros de la liste et fait le suivi des prospects intéressés.",
      ],
    },
    {
      question: "Quelle adresse envoie les messages ?",
      reponse: [
        "La vôtre : la boîte professionnelle Microsoft 365 / Outlook de votre entreprise. Les réponses arrivent donc directement chez vous.",
      ],
    },
    {
      question: "Que se passe-t-il si quelqu'un dit non ?",
      reponse: [
        "Sa réponse est lue et classée automatiquement. L'entreprise et l'adresse passent aussitôt sur la liste d'exclusion, et plus rien ne leur est envoyé.",
      ],
    },
    {
      question: "Puis-je annuler ?",
      reponse: ["Oui, en tout temps après l'engagement minimal de 3 mois : l'abonnement est ensuite de mois en mois."],
    },
    {
      question: "Est-ce que vous appelez les prospects pour moi ?",
      reponse: ["Non. Votre équipe appelle ; ALFA trouve et vérifie les numéros."],
    },
  ] satisfies Qa[],

  finalTitre: "Prêt à remplir votre agenda de prospects ?",
  finalTexte: "Réservez votre appel d'accueil : en 30 minutes, on définit votre cible et votre premier courriel.",
  finalBouton: "Réserver mon appel d'accueil",
  construitAvec: "Construit avec n8n, Claude (Anthropic), Google Places et Microsoft 365.",
} as const;

// ---------------------------------------------------------------------------
// FLAIR — Five Levels Artificial Intelligence Robot
// ---------------------------------------------------------------------------

/**
 * Forfaits de FLAIR. Source unique : les cartes, le tableau comparatif,
 * la section maintenance, les données structurées et le formulaire de
 * contact lisent tous ces valeurs. Changer un prix ici le change partout.
 */
export type ForfaitFlair = {
  /** Clé de la liste blanche content/sujets.ts. */
  cle: "flair-reseaux-sociaux" | "flair-essentiel" | "flair-professionnel" | "flair-premium";
  nom: string;
  sousTitre: string;
  /** Frais d'installation, « à partir de », paiement unique (CAD). */
  installation: number;
  /** Maintenance optionnelle, par mois (CAD). */
  maintenance: number;
  badge?: string;
  fonctionnalites: string[];
  /** Ce que le forfait ne couvre pas, sous la liste. */
  nonInclus?: string;
  /** Précision affichée en bas de carte. */
  note?: string;
};

export const forfaitsFlair: ForfaitFlair[] = [
  {
    cle: "flair-reseaux-sociaux",
    nom: "Réseaux sociaux",
    sousTitre: "Votre assistant IA sur Instagram et Facebook.",
    installation: 950,
    maintenance: 200,
    fonctionnalites: [
      "Réponse aux messages privés Instagram et Facebook Messenger, 24 h/24 et 7 j/7",
      "Communication bilingue français et anglais",
      "Réponses aux questions fréquentes",
      "Présentation des services et des heures d'ouverture",
      "Collecte des coordonnées des prospects",
      "Qualification initiale des demandes",
      "Assistance à la prise de rendez-vous",
      "Transmission des demandes à l'équipe",
      "Relais vers un humain lorsque nécessaire",
      "Réponses approuvées par vous avant le lancement",
      "Configuration selon les procédures de l'entreprise",
    ],
    nonInclus:
      "Pas inclus : téléphone, texto, WhatsApp, courriel et réponses aux commentaires publics — voyez les autres forfaits.",
    note:
      "L'assistant répond aux personnes qui vous écrivent. Il faut une page Facebook et un compte Instagram professionnel reliés ; Meta peut demander une vérification de l'entreprise.",
  },
  {
    cle: "flair-essentiel",
    nom: "Essentiel",
    sousTitre: "Votre réceptionniste virtuelle intelligente.",
    installation: 1250,
    maintenance: 250,
    fonctionnalites: [
      "Assistant téléphonique IA personnalisé",
      "Réponse aux appels entrants 24 h/24 et 7 j/7",
      "Communication bilingue français et anglais",
      "Voix naturelle et personnalisée",
      "Réponses aux questions fréquentes",
      "Présentation des services de l'entreprise",
      "Communication des heures d'ouverture",
      "Collecte des coordonnées des prospects",
      "Qualification initiale des demandes",
      "Assistance à la prise de rendez-vous",
      "Transmission des demandes à l'équipe",
      "Transfert à un intervenant humain lorsque nécessaire",
      "Résumés automatisés des appels",
      "Configuration selon les procédures de l'entreprise",
      "Tests et optimisation pendant le pilote",
    ],
  },
  {
    cle: "flair-professionnel",
    nom: "Professionnel",
    sousTitre: "Automatisez vos appels et vos communications clients.",
    installation: 2500,
    maintenance: 450,
    badge: "Recommandé",
    fonctionnalites: [
      "Toutes les fonctionnalités du forfait Essentiel",
      "Gestion automatisée des SMS entrants et sortants",
      "Intégration WhatsApp Business",
      "Automatisation des courriels Outlook",
      "Accusés de réception automatiques",
      "Réponses personnalisées aux demandes courantes",
      "Envoi automatisé des liens de réservation",
      "Collecte et organisation des prospects",
      "Intégration aux outils CRM compatibles",
      "Automatisation des suivis autorisés",
      "Gestion des consentements et désabonnements",
      "Prévention des réponses en double",
      "Détection des demandes nécessitant une intervention humaine",
      "Centralisation des communications",
      "Workflows personnalisés selon les besoins de l'entreprise",
    ],
  },
  {
    cle: "flair-premium",
    nom: "Premium",
    sousTitre: "Une expérience client automatisée sur tous vos canaux.",
    installation: 3500,
    maintenance: 650,
    fonctionnalites: [
      "Toutes les fonctionnalités du forfait Professionnel",
      "Gestion automatisée des messages Instagram",
      "Gestion automatisée de Facebook Messenger",
      "Qualification des prospects provenant des réseaux sociaux",
      "Synchronisation multicanal des communications",
      "Intégrations CRM avancées",
      "Automatisations personnalisées avancées",
      "Routage intelligent des demandes",
      "Centralisation avancée des données clients",
      "Personnalisation approfondie des scénarios conversationnels",
      "Coordination entre les différents assistants IA",
      "Accompagnement personnalisé lors de l'implantation",
    ],
  },
];

/** « 1 250 $ » — espaces insécables comme séparateur de milliers et devant le $. */
export const dollars = (n: number) => `${n.toLocaleString("fr-CA").replace(/\s/g, "\u00A0")}\u00A0$`;

/** Tableau comparatif : `true` = inclus, `false` = non inclus, texte = valeur. */
type Cellule = boolean | string;
type Ligne = [Cellule, Cellule, Cellule, Cellule];

/** Une valeur par forfait, dans l'ordre : Réseaux sociaux, Essentiel, Professionnel, Premium. */
export const tableauFlair: { fonction: string; valeurs: Ligne }[] = [
  { fonction: "Appels téléphoniques IA", valeurs: [false, true, true, true] },
  { fonction: "Français et anglais", valeurs: [true, true, true, true] },
  { fonction: "Disponibilité 24/7", valeurs: [true, true, true, true] },
  { fonction: "Qualification des prospects", valeurs: [true, true, true, true] },
  { fonction: "Assistance aux rendez-vous", valeurs: [true, true, true, true] },
  { fonction: "Transfert humain", valeurs: [true, true, true, true] },
  { fonction: "SMS", valeurs: [false, false, true, true] },
  { fonction: "WhatsApp Business", valeurs: [false, false, true, true] },
  { fonction: "Courriels Outlook", valeurs: [false, false, true, true] },
  { fonction: "Intégration CRM", valeurs: [false, false, true, true] },
  { fonction: "Instagram", valeurs: [true, false, false, true] },
  { fonction: "Facebook Messenger", valeurs: [true, false, false, true] },
  { fonction: "Automatisations avancées", valeurs: [false, false, false, true] },
  { fonction: "Pilote de 30 jours", valeurs: ["Inclus", "Inclus", "Inclus", "Inclus"] },
  { fonction: "Remise des workflows après paiement complet", valeurs: [true, true, true, true] },
  { fonction: "Gestion autonome possible", valeurs: [true, true, true, true] },
  {
    fonction: "Installation à partir de",
    valeurs: forfaitsFlair.map((f) => dollars(f.installation)) as Ligne,
  },
  {
    fonction: "Maintenance facultative",
    valeurs: forfaitsFlair.map((f) => `${dollars(f.maintenance)}/mois`) as Ligne,
  },
];

/** Mention exigée sous les tarifs et dans la FAQ, mot pour mot. */
export const transparenceFlair =
  "Les frais d'installation couvrent la conception, la personnalisation et l'intégration de votre solution. Certains services technologiques tiers peuvent entraîner des frais d'utilisation récurrents, notamment la téléphonie, les SMS, les plateformes d'automatisation, l'hébergement et les modèles d'intelligence artificielle. Ces coûts varient selon votre consommation et les fournisseurs sélectionnés. Ils sont distincts des frais de maintenance facultatifs d'Alpha Marketing Studio. Une estimation personnalisée vous sera présentée avant l'implantation.";

export const flair = {
  slug: "flair-receptionniste-ia",
  nom: "FLAIR",
  nav: "FLAIR — réceptionniste IA",
  acronyme: "Five Levels Artificial Intelligence Robot",
  acronymeFr: "robot d'intelligence artificielle à cinq niveaux",
  metaTitle: "FLAIR : assistant IA sur mesure pour vos appels et messages",
  metaDescription:
    "Assistant IA bilingue qui répond 24/7 aux appels, textos, WhatsApp, courriels, Instagram et Messenger. Pilote de 30 jours, et l'assistant vous appartient.",

  etiquette: "Assistant IA sur mesure",
  h1: "Ne manquez plus jamais un appel ni un message",
  promesse:
    "Alpha Marketing Studio conçoit, personnalise et installe votre assistant IA. FLAIR répond à vos clients au téléphone, par texto, sur WhatsApp, par courriel, sur Instagram et sur Facebook Messenger — jour et nuit, en français et en anglais. Une fois l'installation payée, il vous appartient.",
  carte:
    "Un assistant IA sur mesure qui répond 24/7 au téléphone, par texto, WhatsApp, courriel, Instagram et Messenger. Pilote de 30 jours, et l'assistant vous appartient.",
  prixCarte: `À partir de ${dollars(950)}.`,
  boutonConsultation: "Réserver une consultation gratuite",
  boutonForfaits: "Découvrir les forfaits",

  avantagesTitre: "Ce qu'un assistant IA change pour votre entreprise",
  avantagesIntro:
    "Conçu pour vos procédures, branché sur vos outils, et à vous une fois l'installation payée.",
  avantages: [
    { icone: "horloge", titre: "Disponible 24 h/24 et 7 j/7" },
    { icone: "economies", titre: "Des coûts opérationnels réduits" },
    { icone: "equipe", titre: "Moins de charge de travail pour vos employés" },
    { icone: "appelManque", titre: "Moins d'appels et de prospects manqués" },
    { icone: "rapidite", titre: "Un temps de réponse amélioré" },
    { icone: "langues", titre: "Un service bilingue, français et anglais" },
    { icone: "repetition", titre: "Les tâches répétitives automatisées" },
    { icone: "centralisation", titre: "Vos communications centralisées" },
    { icone: "integration", titre: "Intégré à vos outils existants" },
    { icone: "personnalisation", titre: "Personnalisé selon vos besoins" },
    { icone: "propriete", titre: "Un assistant que vous pouvez conserver et gérer vous-même" },
  ],

  canauxTitre: "Un seul assistant, tous vos canaux",
  canauxIntro:
    "Chaque canal suit les mêmes règles : vos réponses, votre ton, votre équipe en renfort.",
  canaux: [
    {
      titre: "Téléphone",
      inclus: "Dès Essentiel",
      texte:
        "Une voix naturelle répond à chaque appel, même après les heures. Elle présente vos services, donne vos heures, répond aux questions fréquentes, qualifie la demande, aide à la prise de rendez-vous et transfère à votre équipe quand il le faut.",
    },
    {
      titre: "Texto et WhatsApp",
      inclus: "Dès Professionnel",
      texte:
        "De courtes conversations avec des réponses approuvées, dans la langue de la personne, et l'envoi automatique de vos liens de réservation.",
    },
    {
      titre: "Courriel Outlook",
      inclus: "Dès Professionnel",
      texte:
        "Accusés de réception automatiques et réponses personnalisées aux demandes courantes, depuis votre boîte Outlook, avec le bon formulaire ou le bon lien.",
    },
    {
      titre: "Instagram et Facebook Messenger",
      inclus: "Réseaux sociaux et Premium",
      texte:
        "La même approche conversationnelle, là où vos clients vous écrivent déjà, et la qualification des prospects venus des réseaux sociaux.",
    },
  ],

  securiteTitre: "Vous gardez le contrôle",
  securiteIntro:
    "Un assistant qui improvise est un risque. FLAIR est construit pour ne jamais le faire.",
  securite: [
    {
      titre: "Aucune réponse improvisée",
      texte:
        "Les messages écrits viennent d'un moteur déterministe, qui n'utilise que des textes que vous avez approuvés.",
    },
    {
      titre: "Aucun conseil",
      texte: "Ni juridique, ni médical, ni financier. Une question qui en demande un est confiée à votre équipe.",
    },
    {
      titre: "Le relais vers un humain",
      texte:
        "Quand l'assistant ne comprend pas, ou qu'une question demande un avis, il propose de parler à une personne. Votre équipe est alertée, et l'assistant se tait dans cette conversation jusqu'à ce qu'on le réactive, en un clic.",
    },
    {
      titre: "STOP, sur chaque canal",
      texte: "Une personne qui se désinscrit ne reçoit plus rien sur ce canal.",
    },
    {
      titre: "Des garde-fous",
      texte:
        "Pas de réponse en double, des limites de débit, un résumé quotidien et une alerte à la moindre panne.",
    },
    {
      titre: "Votre approbation d'abord",
      texte: "Vous approuvez chaque réponse avant le lancement.",
    },
  ],

  casTitre: "Chez Barry Avocat",
  casSousTitre: "Cabinet en droit de l'immigration, au Québec",
  casIntro:
    "FLAIR a d'abord été construit pour Barry Avocat. Voici, honnêtement, ce qui est en service aujourd'hui.",
  cas: [
    {
      canal: "Téléphone",
      etat: "Tous les scénarios de test réussis",
      texte:
        "Appel après les heures, relance « autre chose ? », lien envoyé par texto puis par courriel, alerte de rappel à l'équipe, conversation complète en anglais, désinscription par STOP.",
    },
    {
      canal: "Texto et courriel",
      etat: "En service",
      texte: "Depuis le début du projet pilote, le 5 décembre 2026.",
    },
    {
      canal: "WhatsApp",
      etat: "Connecté",
      texte: "En attente de la vérification d'entreprise par Meta.",
    },
  ],

  forfaitsTitre: "Quatre forfaits, un pilote de 30 jours",
  forfaitsIntro:
    "Installation en paiement unique, maintenance facultative. Prix en dollars canadiens, taxes en sus.",
  accroches: [
    "Pilote de 30 jours avec maintenance offerte",
    "50 % aujourd'hui, 50 % seulement si vous décidez de conserver votre assistant",
    "Testez votre solution avant de finaliser votre investissement",
  ],
  boutonForfait: "Démarrer mon pilote",
  tableauTitre: "Comparer les forfaits en détail",

  proprieteTitre: "Votre assistant IA. Votre investissement. Votre autonomie.",
  proprieteTexte:
    "Chez Alpha Marketing Studio, nous concevons une solution personnalisée que votre entreprise peut conserver et gérer de manière autonome. Une fois les frais d'installation entièrement acquittés, vous obtenez votre assistant IA, ses workflows personnalisés et les éléments nécessaires à son fonctionnement autonome, conformément aux modalités de votre contrat.",
  proprieteAvantages: [
    { icone: "paiement", titre: "Paiement unique pour la conception et l'installation" },
    { icone: "remise", titre: "Remise de l'assistant IA après paiement intégral" },
    { icone: "workflows", titre: "Remise des workflows personnalisés" },
    { icone: "configurations", titre: "Accès aux configurations propres à l'entreprise" },
    { icone: "documentation", titre: "Documentation nécessaire à la gestion autonome" },
    { icone: "liberte", titre: "Liberté de gérer la solution en interne" },
    { icone: "facultatif", titre: "Maintenance mensuelle entièrement facultative" },
    { icone: "sansAbonnement", titre: "Aucun abonnement obligatoire auprès d'Alpha Marketing Studio après le paiement complet" },
  ],
  proprieteNote:
    "Les licences, logiciels et services appartenant à des fournisseurs tiers demeurent soumis à leurs propres conditions d'utilisation.",

  piloteTitre: "Un pilote de 30 jours pour prendre une décision éclairée",
  pilote: [
    {
      titre: "Consultation et analyse des besoins",
      texte:
        "Nous analysons vos activités, vos processus, vos outils actuels et vos objectifs afin de concevoir une solution adaptée à votre entreprise.",
    },
    {
      titre: "Conception et installation",
      texte:
        "Un premier versement de 50 % des frais d'installation permet de lancer la conception, la configuration et l'intégration de votre assistant IA. Ce premier versement couvre notamment :",
      liste: [
        "L'analyse des besoins",
        "La conception des scénarios conversationnels",
        "La personnalisation de l'assistant",
        "La création des automatisations",
        "La configuration des intégrations et des connexions API",
        "La mise en place des mécanismes de sécurité",
        "Les tests techniques",
        "Le temps de développement consacré au projet",
      ],
    },
    {
      titre: "Pilote de 30 jours",
      texte:
        "Profitez de votre assistant IA pendant 30 jours afin d'évaluer ses performances dans les conditions réelles de votre entreprise. Pendant cette période, Alpha Marketing Studio assure sans frais de maintenance supplémentaires :",
      liste: [
        "La surveillance du fonctionnement",
        "Les ajustements nécessaires",
        "La correction des problèmes techniques",
        "L'optimisation des réponses",
        "L'amélioration des automatisations",
        "L'accompagnement technique",
      ],
    },
    {
      titre: "Vous décidez",
      texte: "À la fin des 30 jours, deux possibilités s'offrent à vous.",
    },
  ],
  options: [
    {
      titre: "Option A — Vous souhaitez conserver votre assistant",
      paragraphes: [
        "Vous acquittez les 50 % restants des frais d'installation et obtenez votre assistant IA ainsi que ses workflows personnalisés.",
        "Vous pouvez ensuite gérer la solution vous-même ou nous confier sa maintenance.",
      ],
    },
    {
      titre: "Option B — Vous ne souhaitez pas poursuivre",
      paragraphes: [
        "Aucun deuxième versement n'est exigé. Aucun abonnement mensuel de maintenance n'est engagé.",
        "Le premier versement demeure acquis pour couvrir le travail de conception et d'installation réalisé, conformément aux conditions contractuelles applicables.",
        "La solution est désactivée et les workflows ne sont pas transférés au client.",
      ],
    },
  ],

  maintenanceTitre: "Vous choisissez qui gère votre assistant.",
  maintenanceSousTitre:
    "Après votre pilote de 30 jours, vous êtes libre de gérer votre solution vous-même ou de nous en confier la gestion.",
  autonome: {
    titre: "Option 1 — Gestion autonome",
    prix: `0 $/mois de maintenance auprès d'Alpha Marketing Studio`,
    points: [
      "Vous gérez votre assistant IA",
      "Vous conservez vos workflows personnalisés après paiement complet",
      "Vous gérez vos propres configurations",
      "Vous effectuez vos mises à jour",
      "Vous gérez vos comptes fournisseurs",
      "Vous disposez de la documentation de fonctionnement",
      "Aucun abonnement de maintenance obligatoire auprès de notre agence",
    ],
  },
  geree: {
    titre: "Option 2 — Gestion par Alpha Marketing Studio",
    couverture:
      "La maintenance couvre l'ensemble des assistants et des plateformes inclus dans le forfait sélectionné.",
    points: [
      "Surveillance du fonctionnement des assistants",
      "Maintenance des automatisations",
      "Correction des erreurs techniques",
      "Optimisation continue des réponses",
      "Ajustement des scénarios conversationnels",
      "Maintenance des connexions API et des webhooks",
      "Vérification des mécanismes de sécurité",
      "Suivi des performances",
      "Adaptation aux évolutions des plateformes compatibles",
      "Assistance technique",
      "Ajustements courants liés aux activités de l'entreprise",
    ],
    note:
      "Les nouvelles fonctionnalités majeures et les intégrations supplémentaires peuvent faire l'objet d'une soumission distincte.",
  },

  conditionsTitre: "Disponibilité des intégrations",
  conditionsIntro:
    "Les fonctionnalités décrites sont des capacités offertes dans le cadre d'une implantation personnalisée. Certaines intégrations dépendent :",
  conditions: [
    "de la compatibilité des outils de votre entreprise ;",
    "des autorisations des plateformes concernées ;",
    "de la validation des comptes professionnels ;",
    "des capacités de votre fournisseur téléphonique ;",
    "des approbations nécessaires auprès de Meta ou d'autres fournisseurs.",
  ],

  faq: [
    {
      question: "Dois-je payer un abonnement mensuel obligatoire ?",
      reponse: [
        "Non. Après le paiement intégral des frais d'installation, vous pouvez gérer votre assistant IA de manière autonome. La maintenance proposée par Alpha Marketing Studio est entièrement facultative. Les frais des fournisseurs technologiques restent applicables selon votre utilisation.",
      ],
    },
    {
      question: "Est-ce que l'assistant IA m'appartient ?",
      reponse: [
        "Après le paiement complet, vous obtenez votre assistant personnalisé, ses configurations et ses workflows, selon les modalités prévues au contrat. Les technologies et licences de fournisseurs tiers conservent leurs conditions respectives.",
      ],
    },
    {
      question: "Que se passe-t-il si je ne suis pas satisfait après les 30 jours ?",
      reponse: [
        "Vous pouvez décider de ne pas poursuivre. Le deuxième versement de 50 % ne sera pas exigé. Le premier versement couvre le travail de conception et d'installation déjà effectué. La solution sera désactivée et aucun transfert des workflows ne sera effectué.",
      ],
    },
    {
      question: "Pourquoi dois-je payer 50 % avant le pilote ?",
      reponse: [
        "Chaque assistant nécessite un travail de développement personnalisé, de configuration, de connexion aux outils de votre entreprise, de sécurisation et de tests. Le premier versement permet de financer ces travaux avant le lancement du pilote.",
      ],
    },
    {
      question: "Puis-je gérer mon assistant moi-même ?",
      reponse: [
        "Oui. Une fois le paiement intégral effectué, vous pouvez assurer vous-même la gestion et la maintenance de votre solution ou la confier à votre équipe technique.",
      ],
    },
    {
      question: "Mon assistant peut-il fonctionner en français et en anglais ?",
      reponse: [
        "Oui. Nos assistants peuvent être configurés pour comprendre les deux langues et adapter leurs réponses à celles de vos clients.",
      ],
    },
    {
      question: "Puis-je conserver mon numéro de téléphone actuel ?",
      reponse: [
        "Selon votre fournisseur et votre configuration téléphonique, nous pouvons étudier les possibilités de transfert d'appels, de portabilité ou d'intégration à votre numéro existant.",
      ],
    },
    {
      question: "Puis-je ajouter des plateformes plus tard ?",
      reponse: [
        "Oui. Votre solution peut évoluer avec votre entreprise. Des intégrations supplémentaires peuvent être ajoutées ultérieurement sur soumission.",
      ],
    },
    {
      question: "Comment protégez-vous les données de mes clients ?",
      reponse: [
        "Nous intégrons des mécanismes de gestion des accès, de consentement, de désabonnement, de prévention des doublons et de transfert vers un intervenant humain. Les mesures sont adaptées aux exigences de votre entreprise et aux plateformes utilisées.",
      ],
    },
    {
      question: "Les coûts d'utilisation sont-ils compris dans la maintenance ?",
      reponse: [
        "Les frais des fournisseurs technologiques sont distincts des frais de maintenance, sauf disposition particulière prévue dans votre offre de service.",
        transparenceFlair,
      ],
    },
  ] satisfies Qa[],

  finalTitre: "Et si votre entreprise pouvait répondre à chaque client, même après les heures d'ouverture ?",
  finalTexte:
    "Découvrez comment un assistant IA personnalisé peut réduire votre charge de travail, améliorer votre service à la clientèle et vous aider à convertir davantage de prospects.",
  construitAvec: "Construit avec Retell AI, Twilio, n8n et Microsoft 365.",
} as const;

/** Groupe « Agents IA » de la page Services. */
export const agentsApercu = {
  label: "Les agents IA",
  intro:
    "Le studio conçoit, personnalise et installe des agents IA sur mesure. L'un trouve de nouveaux clients, l'autre répond à ceux qui vous écrivent ou vous appellent.",
  agents: [alfa, flair],
} as const;
