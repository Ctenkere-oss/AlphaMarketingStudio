import { site } from "./site";

export type LegalBlock = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export type LegalDoc = {
  h1: string;
  metaTitle: string;
  metaDescription: string;
  updated: string;
  intro: string[];
  blocks: LegalBlock[];
};

/** Date de dernière révision affichée sur les deux documents. */
const UPDATED = "2026-12-22";

/** Statut fiscal, repris dans les conditions d'utilisation. */
const clauseTaxes = site.taxes.inscrit
  ? `Ils s'entendent avant les taxes applicables (TPS no ${site.taxes.tps}, TVQ no ${site.taxes.tvq}).`
  : "Alpha Marketing Studio n'est pas inscrit aux fichiers de la TPS et de la TVQ, à titre de petit fournisseur : aucune de ces taxes n'est facturée. Si l'entreprise s'inscrit, les taxes applicables s'ajouteront aux nouvelles factures, et le client en sera avisé à l'avance.";

export const privacy: LegalDoc = {
  h1: "Politique de confidentialité",
  metaTitle: "Politique de confidentialité | Alpha Marketing Studio",
  metaDescription:
    "Quelles données sont recueillies, pourquoi, combien de temps elles sont conservées, et comment exercer vos droits en vertu de la Loi 25 du Québec.",
  updated: UPDATED,
  intro: [
    `${site.legalName} est une entreprise établie à ${site.city}, au ${site.regionName}. Cette politique explique quels renseignements personnels nous recueillons par l'intermédiaire de ce site, pourquoi nous les recueillons, combien de temps nous les conservons et comment vous pouvez en obtenir la communication, la rectification ou la suppression.`,
    "Elle est rédigée conformément à la Loi sur la protection des renseignements personnels dans le secteur privé du Québec, telle que modifiée par la Loi 25, ainsi qu'à la Loi canadienne anti-pourriel (LCAP).",
  ],
  blocks: [
    {
      heading: "Responsable de la protection des renseignements personnels",
      paragraphs: [
        `La Loi 25 exige qu'une personne soit désignée responsable de la protection des renseignements personnels. Chez ${site.legalName}, il s'agit de ${site.founder.name}.`,
        `Toute demande relative à vos renseignements personnels peut lui être adressée par courriel à ${site.email}.`,
      ],
    },
    {
      heading: "Renseignements recueillis",
      paragraphs: [
        "Nous ne recueillons que ce dont nous avons besoin pour répondre à une demande ou livrer un service. Aucun renseignement n'est acheté auprès de tiers, et aucun profil n'est constitué à partir de sources externes.",
      ],
      list: [
        "Formulaire de contact : votre nom, votre adresse courriel, votre numéro de téléphone et le contenu de votre message, ainsi que le forfait choisi lorsque vous arrivez depuis une page de service.",
        "Demande de site web : le nom de votre entreprise, votre nom, votre adresse courriel, votre numéro de téléphone et vos réponses aux questions sur votre projet — activité, site actuel et liens vers vos réseaux sociaux s'il y a lieu, logo si vous le transmettez, couleurs, style, objectif et langue du site, ainsi que vos disponibilités si vous demandez un appel.",
        "Assistant FLAIR (fenêtre de clavardage) : les messages que vous écrivez et les réponses de l'assistant, la page et la langue d'où vous écrivez, et un identifiant de conversation aléatoire. Si vous demandez à être rappelé et que vous l'acceptez explicitement : votre nom, votre adresse courriel ou votre numéro de téléphone, le nom de votre entreprise et votre besoin.",
        "Questionnaire de démarrage de JESS : vos coordonnées, le forfait choisi et vos réponses sur votre entreprise et vos outils (boîtes courriel, agenda, façon de suivre vos clients). Aucun mot de passe n'est demandé.",
        "Paiement en ligne : votre nom, votre adresse courriel, votre numéro de téléphone, le nom de votre entreprise et l'offre achetée. Les données de votre carte sont saisies directement chez Stripe : nous n'y avons jamais accès.",
        "Infolettre : votre adresse courriel, la date de votre inscription, la confirmation de votre consentement et le point du site depuis lequel vous vous êtes inscrit.",
        "Mesure d'audience : uniquement si vous avez accepté les témoins, des données d'utilisation agrégées (pages consultées, provenance, type d'appareil) recueillies par Google Analytics 4 et le pixel Meta.",
        "Journaux techniques : votre adresse IP et l'horodatage de vos requêtes, conservés brièvement pour limiter les envois automatisés et protéger les formulaires.",
      ],
    },
    {
      heading: "Pourquoi ces renseignements sont recueillis",
      list: [
        "Vous répondre lorsque vous nous écrivez, et préparer une proposition adaptée à votre situation.",
        "Préparer la première version de votre site web lorsque vous en faites la demande, vous envoyer le lien vers le second formulaire et, si vous l'avez demandé, vous proposer un appel.",
        "Répondre à vos questions dans la fenêtre de clavardage de l'assistant FLAIR et, si vous l'acceptez, transmettre votre demande de rappel à Ibrahima Sory Barry. Les conversations servent aussi à vérifier et à améliorer les réponses de l'assistant.",
        "Configurer JESS pour votre entreprise à partir de vos réponses au questionnaire de démarrage, et vous contacter pour son installation.",
        "Traiter votre paiement ou votre abonnement, vous envoyer vos reçus et démarrer le service acheté.",
        "Vous envoyer l'infolettre à laquelle vous vous êtes inscrit, et uniquement s'il y a eu inscription confirmée.",
        "Comprendre quelles pages du site sont utiles, si et seulement si vous avez consenti à la mesure d'audience.",
        "Protéger les formulaires contre les envois automatisés.",
      ],
    },
    {
      heading: "Consentement",
      paragraphs: [
        "Le consentement à l'infolettre est explicite et distinct : la case n'est jamais cochée d'avance, et l'inscription n'est active qu'après confirmation par un courriel de double consentement. Cette confirmation constitue la preuve de consentement exigée par la LCAP.",
        "Aucun témoin de mesure n'est déposé avant que vous ayez accepté la bannière. Refuser est aussi simple qu'accepter : un bouton, un clic, et le site fonctionne de façon identique.",
        "Le calendrier de réservation de la page Réservation est un service de Square qui dépose ses propres témoins. Il ne se charge qu'après que vous avez cliqué pour l'afficher : ce clic constitue votre consentement, et il porte sur ce service précis. Sans ce clic, aucune donnée n'est transmise à Square.",
        "Dans la fenêtre de clavardage, l'assistant FLAIR vous demande votre accord explicite avant d'enregistrer vos coordonnées pour un rappel. Il est indiqué dans la fenêtre que vous échangez avec un assistant d'intelligence artificielle, et aucune décision vous concernant n'est prise de façon automatisée.",
        "Vous pouvez retirer votre consentement en tout temps, sans avoir à vous justifier : lien de désabonnement dans chaque courriel, ou demande écrite à l'adresse ci-dessus.",
      ],
    },
    {
      heading: "Durée de conservation",
      list: [
        "Demandes reçues par le formulaire de contact : trois ans après le dernier échange, puis suppression.",
        "Réponses au formulaire de demande de site web et logos transmis (Google Sheets et Google Drive) : si vous ne commandez pas le site, suppression trente jours après le dernier échange. Si vous le commandez, conservation trois ans après le dernier échange, puis suppression.",
        "Contacts de l'infolettre : jusqu'à votre désabonnement, puis suppression dans les douze mois qui suivent. Une inscription jamais confirmée est supprimée au bout de trente jours.",
        "Conversations avec l'assistant FLAIR : douze mois après le dernier message, puis suppression. Demandes de rappel faites dans la fenêtre de clavardage : trois ans après le dernier échange, puis suppression.",
        "Données de mesure d'audience : quatorze mois, la durée maximale configurée dans Google Analytics 4.",
        "Réponses au questionnaire de démarrage de JESS : si vous ne vous abonnez pas, suppression trente jours après le dernier échange. Si vous vous abonnez, conservation pendant l'abonnement, puis trois ans après le dernier échange.",
        "Journaux techniques de protection des formulaires : moins de vingt-quatre heures.",
        "Documents liés à un mandat en cours ou terminé (soumissions, contrats, factures et reçus de paiement) : six ans après la fin de l'année d'imposition à laquelle ils se rapportent, comme l'exigent Revenu Québec et l'Agence du revenu du Canada, puis suppression.",
      ],
    },
    {
      heading: "Communication à des tiers et hébergement hors Québec",
      paragraphs: [
        "Nous ne vendons, ne louons et n'échangeons aucun renseignement personnel. Certains fournisseurs traitent des données pour notre compte, et plusieurs hébergent leurs serveurs hors du Québec. Vous en êtes informé conformément à la Loi 25.",
      ],
      list: [
        "Netlify — hébergement du site (États-Unis et réseau mondial).",
        "Microsoft (Microsoft 365) — acheminement des messages du formulaire de contact et du questionnaire de démarrage de JESS, envoi de l'infolettre et conservation de sa liste de contacts, dans la région de données du compte Microsoft 365 d'Alpha Marketing Studio.",
        "n8n (n8n GmbH, Allemagne) — réception et traitement des demandes de site web et des messages de la fenêtre de clavardage FLAIR, sur le compte infonuagique d'Alpha Marketing Studio (serveurs hors du Québec).",
        "Anthropic (États-Unis) — modèle d'intelligence artificielle Claude, qui rédige les réponses de l'assistant FLAIR à partir des messages de la conversation.",
        "Neon (serveurs hors du Québec) — base de données où sont conservés les conversations avec l'assistant FLAIR et les demandes de rappel qui y sont faites.",
        "Google (Google Sheets et Google Drive) — enregistrement des réponses aux formulaires de demande de site web et des logos transmis (États-Unis et réseau mondial).",
        "Cloudflare — vérification anti-robot Turnstile, sans témoin de suivi (réseau mondial).",
        "Stripe (Stripe, Inc., États-Unis) — traitement des paiements par carte et des abonnements mensuels. Les numéros de carte sont saisis et conservés par Stripe, jamais par Alpha Marketing Studio.",
        "Square (Block, Inc.) — calendrier de prise de rendez-vous sur la page Réservation, chargé uniquement après que vous avez cliqué pour l'afficher (États-Unis).",
        "Google Analytics 4 et Meta (pixel) — mesure d'audience, uniquement après votre consentement (États-Unis).",
      ],
    },
    {
      heading: "Vos droits",
      paragraphs: [
        "La Loi 25 vous reconnaît plusieurs droits, que vous pouvez exercer gratuitement en nous écrivant. Nous répondons dans les trente jours, comme la loi l'exige.",
      ],
      list: [
        "Accès : obtenir la liste des renseignements que nous détenons à votre sujet.",
        "Rectification : faire corriger un renseignement inexact ou incomplet.",
        "Suppression : demander l'effacement de vos renseignements, sous réserve des obligations légales de conservation.",
        "Portabilité : recevoir vos renseignements dans un format technologique structuré et couramment utilisé.",
        "Retrait du consentement : à la mesure d'audience, à l'infolettre, ou aux deux.",
        "Plainte : si notre réponse ne vous satisfait pas, vous pouvez vous adresser à la Commission d'accès à l'information du Québec.",
      ],
    },
    {
      heading: "Témoins et technologies similaires",
      paragraphs: [
        "Ce site n'utilise aucun témoin nécessitant votre consentement tant que vous ne l'avez pas donné. Votre choix est conservé localement dans votre navigateur pendant un an, puis vous est redemandé.",
        "La fenêtre de clavardage garde la conversation en cours dans le stockage de session de votre navigateur, pour qu'elle reste affichée d'une page à l'autre. Ce stockage est effacé à la fermeture de l'onglet et ne sert à aucune mesure.",
        "Un espace de stockage local retient également votre décision sur la bannière. Il ne contient aucun identifiant publicitaire et n'est jamais transmis à un tiers.",
        "Pour modifier votre choix, effacez les données de site de votre navigateur pour ce domaine : la bannière réapparaîtra à votre prochaine visite.",
      ],
    },
    {
      heading: "Sécurité",
      paragraphs: [
        "Le site est servi exclusivement en HTTPS. Les clés d'accès aux services tiers sont conservées côté serveur et ne sont jamais exposées au navigateur. Les formulaires sont protégés par un champ leurre, une limitation du nombre d'envois par adresse IP et une vérification anti-robot.",
        "Aucun système n'est parfaitement inviolable. En cas d'incident de confidentialité présentant un risque de préjudice sérieux, les personnes concernées et la Commission d'accès à l'information seront avisées, comme la Loi 25 l'exige.",
      ],
    },
    {
      heading: "Modifications de cette politique",
      paragraphs: [
        "Cette politique peut être modifiée pour refléter un changement de service ou d'obligation légale. La date de dernière mise à jour figure en haut de la page. Un changement important vous sera signalé par courriel si vous êtes inscrit à l'infolettre.",
      ],
    },
  ],
};

export const terms: LegalDoc = {
  h1: "Conditions d'utilisation",
  metaTitle: "Conditions d'utilisation — Alpha Marketing Studio, Montréal",
  metaDescription:
    "Portée des services, tarifs affichés, propriété du travail livré, responsabilités et droit applicable. Alpha Marketing Studio, Montréal, Québec.",
  updated: UPDATED,
  intro: [
    `Ce site est exploité par ${site.legalName}, entreprise de services établie à ${site.city}, au ${site.regionName}. En le consultant, vous acceptez les conditions ci-dessous.`,
    "Ces conditions encadrent l'utilisation du site. Les mandats font l'objet d'une entente écrite distincte, qui prévaut sur cette page en cas de divergence.",
  ],
  blocks: [
    {
      heading: "Nature des services",
      paragraphs: [
        "Alpha Marketing Studio offre des services de gestion de publicités Meta, de gestion des réseaux sociaux, de tournage vidéo avec notre vidéaste partenaire et de création de sites web, avec ou sans fiche d'établissement Google et référencement, ainsi que trois agents d'intelligence artificielle : ALFA, pour la prospection entre entreprises, FLAIR, pour la réception des appels et des messages, et JESS, une secrétaire pour les courriels, l'agenda et les suivis. Ces services sont offerts à distance aux entreprises de partout au Canada et à l'international, à l'exception du tournage vidéo, qui se fait sur place dans le Grand Montréal.",
        "Le contenu du site est informatif. Il ne constitue ni une offre contractuelle, ni un conseil juridique, comptable ou fiscal.",
      ],
    },
    {
      heading: "Tarifs affichés",
      paragraphs: [
        `Le forfait de création de site web est affiché à ${site.pricing.website.label} ; il couvre la conception, la rédaction, la mise en place du site et la configuration de l'hébergement. Le forfait Site web + Google, affiché à ${site.pricing.websiteGoogle.label}, comprend en plus la création ou la reprise de la fiche d'établissement Google et le référencement du site. Les frais d'hébergement, de nom de domaine et de tout service propre au site sont à la charge du client. L'entretien mensuel est facultatif, à partir de ${site.pricing.maintenance.label} par mois (${site.pricing.maintenance.variable}) : il peut augmenter selon la taille de l'entreprise, le volume de trafic vers le site, le nombre de pages et la fréquence des modifications demandées, et son montant exact est confirmé par écrit avant l'engagement. Ces montants sont en dollars canadiens. ${clauseTaxes}`,
        "Ces prix couvrent exactement la portée décrite sur la page du service. Tout élément hors de cette portée fait l'objet d'une soumission écrite distincte, acceptée avant le début des travaux.",
        "Les frais de gestion des publicités Meta, les forfaits de gestion des réseaux sociaux et les forfaits de tournage vidéo sont affichés sur la page de chaque service, en dollars canadiens. Le budget publicitaire versé aux plateformes est payé directement par le client et ne fait pas partie des honoraires. Les mandats de tournage continus sur plusieurs mois et les structures publicitaires sur mesure sont établis sur soumission.",
        "Les forfaits de l'agent ALFA sont des abonnements mensuels, offerts de deux façons : avec un engagement minimal de trois mois, puis de mois en mois, sans frais d'installation ; ou sans engagement, avec des frais d'installation uniques facturés au premier paiement et affichés sur la page du service. Le prix mensuel est le même dans les deux cas. Ces montants sont en dollars canadiens.",
        "Les forfaits de l'assistant FLAIR comportent des frais d'installation, affichés « à partir de », payables en deux versements de 50 % : le premier au démarrage, pour la conception et l'installation ; le second à la fin d'un pilote de 30 jours, seulement si le client décide de conserver la solution. Si le client ne poursuit pas, le premier versement demeure acquis pour le travail réalisé, la solution est désactivée et les workflows ne lui sont pas transférés. Après le paiement intégral, l'assistant, ses configurations et ses workflows sont remis au client selon les modalités du contrat ; les licences, logiciels et services de fournisseurs tiers demeurent soumis à leurs propres conditions. La maintenance mensuelle est facultative. Les frais d'utilisation des services technologiques tiers (téléphonie, SMS, plateformes d'automatisation, hébergement, modèles d'intelligence artificielle) sont distincts et varient selon la consommation. Ces montants sont en dollars canadiens.",
        "Les forfaits de la secrétaire JESS sont des abonnements mensuels, offerts de deux façons : avec un engagement minimal de trois mois, puis de mois en mois, sans frais d'installation ; ou sans engagement, avec des frais d'installation uniques facturés au premier paiement et affichés sur la page du service. Le prix mensuel est le même dans les deux cas. Ces montants sont en dollars canadiens.",
        "Les tarifs peuvent être modifiés en tout temps pour les nouveaux mandats. Un mandat en cours conserve les conditions acceptées au moment de sa signature.",
      ],
    },
    {
      heading: "Paiement en ligne",
      paragraphs: [
        "Les forfaits de création de site web et les abonnements ALFA peuvent être payés par carte de crédit directement sur le site. Le paiement est traité par Stripe : Alpha Marketing Studio ne reçoit ni ne conserve votre numéro de carte. Un reçu est envoyé par courriel à l'adresse utilisée pour le paiement.",
        "Les abonnements ALFA sont prélevés automatiquement chaque mois, à la date anniversaire du premier paiement, jusqu'à leur annulation.",
      ],
    },
    {
      heading: "Remboursement et annulation",
      paragraphs: [
        `Toute demande de remboursement ou d'annulation se fait par courriel à ${site.email}. Les remboursements sont versés sur la carte utilisée pour le paiement ; selon votre banque, ils apparaissent généralement dans un délai de 5 à 10 jours ouvrables. Si vous êtes un consommateur au sens de la Loi sur la protection du consommateur, cette politique s'ajoute aux droits que cette loi vous accorde.`,
      ],
      list: [
        "Site web, avant le début des travaux : si vous annulez avant d'avoir répondu au questionnaire, nous vous remboursons en entier.",
        "Site web, à la première version : si vous avez payé avant de voir votre première version et qu'elle ne vous convient pas, avisez-nous dans les 7 jours suivant sa réception. Nous vous remboursons en entier et le site n'est pas mis en ligne.",
        "Site web, après la mise en ligne : le forfait n'est plus remboursable. Les corrections sont couvertes par la ronde de révision incluse.",
        "ALFA avec engagement : l'engagement minimal est de trois mois. Après ces trois mois, vous pouvez annuler en tout temps ; l'annulation prend effet à la fin de la période mensuelle en cours, et aucun autre prélèvement n'est fait. Une annulation demandée pendant les trois premiers mois prend effet à la fin du troisième mois. Le mois entamé n'est pas remboursé.",
        "ALFA sans engagement : vous pouvez annuler en tout temps ; l'annulation prend effet à la fin de la période mensuelle en cours, et aucun autre prélèvement n'est fait. Le mois entamé n'est pas remboursé. Les frais d'installation ne sont pas remboursables une fois l'appel d'accueil tenu.",
        "JESS : les mêmes règles qu'ALFA s'appliquent, selon que vous avez choisi l'engagement de trois mois ou l'option sans engagement.",
        "Erreur de facturation ou paiement en double : remboursé en entier, dès qu'il est constaté.",
        "Autres services (publicités Meta, réseaux sociaux, tournage vidéo, assistant FLAIR, entretien de site) : selon l'entente écrite du mandat et la section Résiliation ci-dessous.",
      ],
    },
    {
      heading: "Délais",
      paragraphs: [
        `Le délai de ${site.pricing.websiteDeliveryDays} jours ouvrables annoncé pour la création d'un site court à partir du moment où le client a fourni l'ensemble des éléments demandés : réponses aux deux formulaires (ou à l'appel de 15 minutes), logo et photos s'il y a lieu, et coordonnées. L'accès au nom de domaine est requis pour la mise en ligne.`,
        "Un retard dans la fourniture de ces éléments, ou une demande de révision au-delà de la ronde incluse, décale le délai d'autant.",
      ],
    },
    {
      heading: "Propriété du travail livré",
      paragraphs: [
        "Une fois le mandat entièrement payé, le client détient les droits d'utilisation du site, des textes et des visuels produits spécifiquement pour lui.",
        "Le nom de domaine, l'hébergement, le compte publicitaire, le gestionnaire d'entreprise et la fiche Google Entreprise sont créés au nom du client et lui appartiennent en tout temps, y compris après la fin du mandat.",
        "Les méthodes, gabarits, structures de compte et outils internes utilisés pour produire le travail demeurent la propriété d'Alpha Marketing Studio.",
        "Sauf avis contraire du client, Alpha Marketing Studio peut mentionner le mandat et présenter des extraits du travail réalisé à titre de référence.",
      ],
    },
    {
      heading: "Obligations du client",
      list: [
        "Fournir des renseignements exacts et détenir les droits sur les textes, photos et marques transmis.",
        "Respecter les règles publicitaires des plateformes utilisées, ainsi que les lois applicables à son secteur d'activité.",
        "Conserver ses propres accès administrateurs et ne pas les partager avec des tiers non autorisés.",
        "Régler les factures selon les modalités convenues dans l'entente de mandat.",
      ],
    },
    {
      heading: "Limites de responsabilité",
      paragraphs: [
        "Les résultats d'une campagne publicitaire ou d'une démarche de référencement dépendent de facteurs qui échappent en partie à notre contrôle : offre du client, concurrence, saisonnalité, décisions des plateformes et modifications de leurs algorithmes. Aucun résultat chiffré n'est garanti, et toute affirmation contraire d'un fournisseur devrait être considérée avec méfiance.",
        "Alpha Marketing Studio ne peut être tenue responsable de la suspension ou de la fermeture d'un compte publicitaire décidée par une plateforme tierce, ni de l'interruption d'un service tiers d'hébergement ou d'envoi.",
        "Sauf faute intentionnelle ou faute lourde, la responsabilité totale d'Alpha Marketing Studio envers un client, pour l'ensemble des réclamations liées à un mandat, est limitée aux honoraires effectivement versés par ce client pour ce mandat au cours des trois mois précédant l'événement qui donne lieu à la réclamation.",
        "Alpha Marketing Studio n'est pas responsable des pertes indirectes, notamment la perte de revenus, de profits ou de clientèle, ni du budget publicitaire dépensé sur les plateformes selon les paramètres approuvés par le client.",
        "Le client demeure responsable du contenu qu'il fournit (textes, photos, vidéos, logos, offres et prix) et garantit qu'il détient les droits nécessaires à son utilisation. Il répond aussi du respect des règles propres à sa profession et à son secteur, notamment en matière de publicité.",
        "Ces limites ne s'appliquent pas au préjudice corporel ou moral, dont la responsabilité ne peut être exclue ni limitée (article 1474 du Code civil du Québec). Lorsque le client est un consommateur au sens de la Loi sur la protection du consommateur, elles s'appliquent seulement dans la mesure permise par cette loi.",
      ],
    },
    {
      heading: "Résiliation",
      paragraphs: [
        "Sauf si un contrat écrit prévoit une durée plus longue et ses propres conditions de résiliation, les mandats de gestion sont conclus au mois, avec un préavis de trente jours de part et d'autre. Le mois entamé est dû en entier.",
        "L'entretien mensuel d'un site peut être résilié en tout temps avec un préavis de trente jours. Les fichiers et les accès sont alors remis au client dans un délai raisonnable, sans frais de sortie.",
      ],
    },
    {
      heading: "Liens externes",
      paragraphs: [
        "Ce site peut renvoyer vers des sites tiers. Ces liens sont fournis par commodité et n'impliquent aucune approbation de leur contenu, sur lequel nous n'avons aucun contrôle.",
      ],
    },
    {
      heading: "Droit applicable",
      paragraphs: [
        "Ces conditions sont régies par les lois applicables au Québec. Tout litige relève de la compétence exclusive des tribunaux du district judiciaire de Montréal.",
      ],
    },
  ],
};
