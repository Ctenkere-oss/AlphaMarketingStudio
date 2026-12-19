import { mentionPrix, site } from "./site";
import { prix } from "./tarifs";

export type Faq = { question: string; answer: string[] };

export const faqs: Faq[] = [
  {
    question: "Combien dois-je investir en publicité pour commencer ?",
    answer: [
      "Comptez au minimum 20 $ par jour de budget média, payés directement à Meta depuis votre carte : environ 300 $ pour une campagne de deux semaines, ou 600 $ par mois. Nous calculons le budget par jour parce que certaines campagnes durent moins d'un mois. Ce minimum peut varier selon votre objectif de demandes (leads), mais 20 $ par jour est la règle de base. En dessous, les campagnes accumulent trop peu de conversions pour que les décisions reposent sur autre chose que du hasard.",
      "Ce montant est distinct de nos honoraires de gestion. Si votre budget ne permet pas encore ce niveau, nous vous le dirons dès notre premier appel et nous vous orienterons plutôt vers votre site ou votre fiche Google, qui coûtent moins cher à corriger.",
    ],
  },
  {
    question: "Combien coûtent vos services ?",
    answer: [
      `Nos prix sont affichés sur la page de chaque service. La gestion des publicités Meta commence à ${prix(949)} par mois, la gestion des réseaux sociaux à ${prix(349)} par mois, le tournage vidéo avec sa mise en marché à ${prix(1999)}, et le site web est à ${prix(site.pricing.website.amount)}, ou à ${prix(site.pricing.websiteGoogle.amount)} avec la fiche Google et le SEO. L'assistant IA FLAIR s'installe à partir de ${prix(949)}, et l'agent de prospection ALFA commence à ${prix(649)} par mois.`,
      `${mentionPrix} Le budget publicitaire n'est jamais inclus : vous le payez directement à Meta. Les mandats sur mesure font l'objet d'une soumission écrite avant tout engagement.`,
    ],
  },
  {
    question: "Qui fournit les vidéos et les photos de mes publicités ?",
    answer: [
      "Vous, en principe : au minimum les vidéos, et vos photos si vous en avez. Nous travaillons avec ce que vous nous remettez. Le montage peut être fait par notre équipe, à un prix convenu avec vous avant le début du mandat.",
      "Vous n'avez pas de vidéos ? Notre offre Tournage vidéo + marketing s'en charge : notre vidéaste partenaire tourne vos vidéos et vos photos sur place, puis nous les publions sur vos réseaux ou les mettons en publicité.",
    ],
  },
  {
    question: "Est-ce que je garde la propriété de mon compte publicitaire ?",
    answer: [
      "Oui, et c'est non négociable de notre côté aussi. Le compte publicitaire et le gestionnaire d'entreprise sont créés au nom de votre entreprise, avec votre courriel comme administrateur principal. Nous y accédons comme partenaires.",
      "Concrètement : vous voyez les mêmes chiffres que nous en tout temps, et si on cesse de travailler ensemble, vous conservez votre historique, vos audiences et votre pixel. Un compte publicitaire hébergé chez une agence est un des pièges les plus coûteux du secteur.",
    ],
  },
  {
    question: "Combien de temps avant de voir des résultats ?",
    answer: [
      "Pour la publicité Meta, les premières demandes arrivent généralement dans les deux à trois semaines, le temps que les campagnes sortent de leur phase d'apprentissage. Le premier mois sert autant à apprendre qu'à vendre : c'est là qu'on découvre quelles publicités et quelles audiences tiennent.",
      "Pour votre fiche d'établissement Google, les résultats peuvent bouger en deux à quatre semaines, tandis que les pages de service de votre site demandent trois à six mois pour se positionner. Pour le contenu organique, l'effet se mesure sur six mois de régularité, pas sur trois publications.",
    ],
  },
  {
    question: "Est-ce que le site m'appartient ?",
    answer: [
      `Oui. Le nom de domaine est enregistré au nom de votre entreprise et le site vous appartient dès qu'il est payé. L'entretien est un service et non une location : à partir de ${site.pricing.maintenance.label} par mois (${site.pricing.maintenance.variable}). L'hébergement et les frais propres au site sont à votre charge.`,
      "Si vous décidez d'arrêter l'entretien, nous vous remettons les fichiers et les accès, et vous êtes libre de l'héberger où vous voulez ou de le confier à quelqu'un d'autre. Aucune pénalité, aucune clause de sortie.",
    ],
  },
  {
    question: "Y a-t-il un contrat à long terme ?",
    answer: [
      "Oui, c'est possible. Le prix et les modalités d'un contrat à long terme se discutent avec vous et sont convenus par écrit avant toute signature.",
      "Sinon, les mandats de gestion fonctionnent au mois, avec un préavis de trente jours de part et d'autre. C'est suffisant pour terminer proprement le mois en cours et vous transférer ce qui est en production.",
      "Nous demandons en revanche un engagement moral de trois mois au départ d'un mandat publicitaire, parce que juger une campagne après trois semaines n'a pas de sens. Si les résultats ne sont pas là au bout de trois mois, la conversation est facile : les chiffres sont dans votre compte, pas dans le nôtre.",
    ],
  },
  {
    question: "Pourquoi travailler avec un studio plutôt qu'avec une grande agence ?",
    answer: [
      "Parce que dans une agence, un budget comme le vôtre arrive rarement sur le bureau du meilleur stratège. Vous parlez à un gestionnaire de compte, qui relaie à un exécutant que vous ne rencontrerez jamais, et une partie de vos honoraires paie cette chaîne.",
      "Ici, il n'y a pas d'intermédiaire : le studio qui monte votre compte publicitaire est aussi celui qui répond à vos courriels et qui vous explique votre rapport. La contrepartie honnête : nous prenons un nombre limité de mandats à la fois, et il nous arrive de devoir refuser.",
    ],
  },
  {
    question: "Travaillez-vous avec des entreprises hors de Montréal ?",
    answer: [
      "Oui. Nous sommes basés à Montréal, mais la publicité Meta, la gestion des réseaux sociaux, les sites web et les agents IA se font entièrement en ligne : nous servons des entreprises partout au Canada et à l'international, avec des rencontres en visioconférence.",
      "Seul le tournage vidéo se fait sur place, dans le Grand Montréal : Montréal, Laval, la Rive-Nord et la Rive-Sud.",
    ],
  },
];

export const faqSection = {
  title: "Les questions qu'on nous pose avant de signer",
  intro:
    "Les réponses ci-dessous sont celles que nous donnons au téléphone. Si la vôtre n'y est pas, écrivez-nous : nous ajouterons la réponse ici.",
} as const;
