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

/** Coordonnées affichées sur les pages des agents. */
export const agentsContact = {
  email: "info@alphamarketingstudio.ca",
  phone: "514 887-8038",
  tel: "+15148878038",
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
    "J'écris votre modèle de courriel, et vous l'approuvez : rien ne part sans votre accord.",
    "Je connecte votre boîte professionnelle, de façon sécurisée.",
    "Je vérifie l'authentification de votre domaine (SPF, DKIM, DMARC), pour que vos courriels arrivent en boîte de réception.",
    "Je vous rappelle l'inscription à la LNNTE avant la prospection téléphonique.",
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

export const flair = {
  slug: "flair-receptionniste-ia",
  nom: "FLAIR",
  nav: "FLAIR — réceptionniste IA",
  acronyme: "Five Levels Artificial Intelligence Robot",
  acronymeFr: "robot d'intelligence artificielle à cinq niveaux",
  metaTitle: "FLAIR : réceptionniste IA 24/7, appels, textos et WhatsApp",
  metaDescription:
    "FLAIR répond à vos clients au téléphone, par texto, WhatsApp, Instagram et Messenger, 24/7, en français et en anglais, avec seulement vos réponses approuvées.",

  h1: "Ne manquez plus jamais un appel ni un message",
  promesse:
    "FLAIR répond à vos clients sur tous leurs canaux : appels, textos, WhatsApp, Instagram et Facebook Messenger, plus un accusé de réception automatique de vos courriels. Jour et nuit, en français et en anglais, avec uniquement les réponses que vous avez approuvées.",
  carte:
    "Une réceptionniste IA qui répond 24/7 au téléphone, par texto, WhatsApp, Instagram et Messenger, avec uniquement vos réponses approuvées.",
  prixCarte: "Mise en place 2 950 $, puis 650 $ / mois",
  boutonDemo: "Réserver une démo",

  canauxTitre: "Un seul assistant, tous vos canaux",
  canauxIntro: "Chaque canal fonctionne avec les mêmes règles : vos réponses, votre ton, votre équipe en renfort.",
  canaux: [
    {
      titre: "Téléphone",
      texte:
        "Un assistant vocal répond à chaque appel, même après les heures, et donne vos heures d'ouverture. Il répond aux questions approuvées, envoie le lien de réservation par texto — ou par courriel si la personne préfère — et prend les demandes de rappel en alertant votre équipe aussitôt.",
    },
    {
      titre: "Texto et WhatsApp",
      texte:
        "De courtes conversations avec des réponses préapprouvées, dans la langue de la personne. L'assistant se présente comme un assistant virtuel.",
    },
    {
      titre: "Instagram et Facebook Messenger",
      texte: "La même approche conversationnelle que pour les textos et WhatsApp, là où vos clients vous écrivent déjà.",
    },
    {
      titre: "Courriel",
      texte:
        "Un accusé de réception instantané, à l'image de votre entreprise, avec le bon formulaire ou le bon lien. Pas de conversation par courriel : votre équipe répond.",
    },
  ],

  securiteTitre: "Vous gardez le contrôle",
  securiteIntro: "Une réceptionniste IA qui improvise est un risque. FLAIR est construit pour ne jamais le faire.",
  securite: [
    {
      titre: "Aucune réponse improvisée",
      texte: "Les réponses viennent d'un moteur déterministe, qui n'utilise que des textes que vous avez approuvés.",
    },
    {
      titre: "Aucun conseil",
      texte: "Ni juridique, ni médical, ni financier. Une question qui en demande un est confiée à votre équipe.",
    },
    {
      titre: "Le relais « HUMAN »",
      texte:
        "Quand l'assistant ne comprend pas, ou qu'une question demande un avis, il propose de parler à une personne. Votre équipe est alertée par courriel et par texto, et l'assistant se tait dans cette conversation jusqu'à ce qu'on le réactive, en un clic.",
    },
    {
      titre: "STOP, sur chaque canal",
      texte: "Une personne qui se désinscrit ne reçoit plus rien sur ce canal.",
    },
    {
      titre: "Des garde-fous",
      texte: "Pas de réponse en double, des limites de débit, un résumé quotidien et une alerte à la moindre panne.",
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

  prixTitre: "Un projet sur mesure, des prix clairs",
  prixIntro: "Prix en dollars canadiens, taxes en sus.",
  prix: [
    {
      titre: "Mise en place",
      montant: "2 950 $",
      unite: "une fois",
      texte:
        "Configuration, rédaction et approbation de toutes les réponses, tests sur chaque canal, et lancement.",
    },
    {
      titre: "Gestion et maintenance",
      montant: "650 $",
      unite: "par mois",
      texte: "Surveillance, ajustements et entretien de l'assistant sur tous vos canaux.",
    },
  ],
  prixUsage:
    "L'utilisation des plateformes (appels, textos, WhatsApp) est facturée en sus, au coût réel : environ 200 $ par mois pour quelque 200 appels et 1 000 messages. C'est une estimation, pas un plafond : la facture suit votre volume.",

  deroulementTitre: "Comment se déroule un projet",
  deroulement: [
    { titre: "Appel de découverte", texte: "On regarde comment vos clients vous joignent aujourd'hui." },
    { titre: "Vos règles et vos réponses", texte: "Je recueille vos consignes et les réponses que l'assistant pourra donner." },
    { titre: "Construction et tests", texte: "L'assistant est construit et testé sur chaque canal." },
    { titre: "Votre approbation", texte: "Vous approuvez chaque réponse, une par une." },
    { titre: "Pilote et lancement", texte: "Un pilote pour valider en conditions réelles, puis le lancement." },
    { titre: "Suivi", texte: "Surveillance et maintenance, chaque mois." },
  ] satisfies Etape[],

  faq: [
    {
      question: "Peut-il donner des conseils ?",
      reponse: [
        "Non. FLAIR ne donne que les réponses que vous avez approuvées. Une question qui demande un avis est confiée à votre équipe.",
      ],
    },
    {
      question: "Et s'il ne comprend pas ?",
      reponse: [
        "Il propose de parler à une personne. Votre équipe est alertée par courriel et par texto, et l'assistant se tait dans cette conversation jusqu'à ce que quelqu'un le réactive.",
      ],
    },
    {
      question: "Dans quelles langues répond-il ?",
      reponse: ["En français et en anglais, dans la langue de la personne qui écrit ou qui appelle."],
    },
    {
      question: "Puis-je garder mon numéro actuel ?",
      reponse: [
        "Oui. Vos clients continuent de composer le même numéro : les appels sont acheminés vers FLAIR. On choisit ensemble, pendant l'appel de découverte, la façon de le faire avec votre fournisseur.",
      ],
    },
    {
      question: "Que couvrent les frais de plateforme ?",
      reponse: [
        "Les minutes d'appel, les textos et les messages WhatsApp facturés par les fournisseurs de téléphonie et de messagerie, refacturés au coût réel. Comptez environ 200 $ par mois pour quelque 200 appels et 1 000 messages : c'est une estimation, pas un plafond.",
      ],
    },
  ] satisfies Qa[],

  finalTitre: "Voyez FLAIR répondre à votre place",
  finalTexte: "Une démo, sur vos vrais cas : les questions que vos clients posent vraiment.",
  construitAvec: "Construit avec Retell AI, Twilio, n8n et Microsoft 365.",
} as const;

/** Groupe « Agents IA » de la page Services. */
export const agentsApercu = {
  label: "Les agents IA",
  intro:
    "Deux agents conçus et testés par le studio. L'un trouve de nouveaux clients, l'autre répond à ceux qui vous écrivent ou vous appellent.",
  agents: [alfa, flair],
} as const;
