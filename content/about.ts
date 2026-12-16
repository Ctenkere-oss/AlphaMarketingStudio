import { site } from "./site";

export const about = {
  metaTitle: "À propos — Ibrahima Sory Barry, fondateur du studio",
  metaDescription:
    "Ibrahima Sory Barry, fondateur d'Alpha Marketing Studio à Montréal. Certifié Meta, étudiant à HEC Montréal, responsable marketing chez Barry Avocat.",
  h1: "Nous montons vos campagnes nous-mêmes",
  lead:
    "Alpha Marketing Studio est un studio d'acquisition numérique à Montréal. Vous parlez directement au studio qui exécute, du premier appel jusqu'au rapport mensuel.",

  story: {
    heading: "Pourquoi ce studio existe",
    paragraphs: [
      "Le studio est né d’une question à laquelle bien des entrepreneurs ont du mal à répondre. Parmi les gens qui ont répondu à une publicité, combien sont devenus clients ?",
      "Ibrahima Sory Barry a lancé Alpha Marketing Studio en juin 2024, après environ trois ans à faire de la publicité numérique de l'intérieur, pour un cabinet d'avocats et pour des PME du Grand Montréal. Il voulait que chaque entrepreneur puisse relier une vente à la campagne qui lui avait amené ce client.",
      "C'est pour ça que chaque mandat commence par la même chose : suivre chaque demande, du premier contact jusqu'au client signé, dans un tableau que vous pouvez ouvrir vous-même. Les campagnes Meta de génération de demandes sont le cœur du studio ; le site web, la vidéo et les agents IA viennent ensuite, quand ils aident ces campagnes à rapporter.",
      "Il est certifié par Meta en gestion de médias sociaux et en marketing, et étudie la gestion marketing à HEC Montréal. Les deux servent à la même chose : savoir ce que la plateforme fait réellement de votre budget, et savoir le traduire en français à quelqu'un qui a une entreprise à faire tourner.",
      "En parallèle du studio, il est responsable du marketing chez Barry Avocat, un cabinet montréalais en droit de l'immigration et en droit des affaires. Il y est depuis la fondation du cabinet : stratégie, réseaux sociaux, création de contenu, production vidéo et développement de la présence numérique. C'est un mandat qui oblige à tenir une cadence sur des années, pas sur trois semaines — et c'est ce qui a formé notre façon de travailler.",
      "Ce cabinet a aussi fixé notre exigence sur le fond : rendre un sujet compliqué accessible, en donnant une information claire plutôt qu'un argumentaire. Ça vaut pour le droit de l'immigration comme pour la publicité Meta.",
    ],
  },

  difference: {
    heading: "Ce qu'une grosse agence fait autrement",
    paragraphs: [
      "Dans une agence, le budget d'une PME de 1 500 $ par mois n'arrive pas sur le bureau du meilleur stratège. Il arrive chez un gestionnaire de compte, qui relaie vos questions à un exécutant que vous ne rencontrerez jamais. Une partie de ce que vous payez sert à faire tourner cette chaîne.",
      "Ici, il n'y a pas de chaîne. Le studio qui monte votre compte publicitaire est aussi celui qui répond à vos courriels et qui vous explique votre rapport. Quand quelque chose ne fonctionne pas, vous le savez le jour où nous le voyons.",
      "La contrepartie honnête : nous prenons un nombre limité de mandats à la fois, et il nous arrive de refuser du travail. Une agence de trente personnes ne vous dira jamais non.",
    ],
  },

  principles: {
    heading: "Notre façon de travailler",
    items: [
      {
        title: "Vos comptes vous appartiennent",
        body:
          "Compte publicitaire, gestionnaire d'entreprise, nom de domaine, fiche Google : tout est créé au nom de votre entreprise, avec votre courriel comme administrateur. Nous y accédons comme partenaires. Si on cesse de travailler ensemble, vous ne perdez rien.",
      },
      {
        title: "Un rapport que vous pouvez lire",
        body:
          "Chaque mois, en français : ce qui a été dépensé, ce que ça a rapporté, ce que nous changeons et pourquoi. Vous avez accès aux mêmes tableaux de bord que nous, en tout temps, sans avoir à les demander.",
      },
      {
        title: "Au mois, ou à long terme si vous le voulez",
        body:
          "Par défaut, les mandats fonctionnent au mois, avec trente jours de préavis de part et d'autre : si les résultats ne suivent pas, vous n'avez pas besoin de notre permission pour arrêter. Un contrat à long terme reste possible ; le prix et les modalités se discutent avec vous.",
      },
      {
        title: "Nous vous disons quand ce n'est pas pour nous",
        body:
          "Boutique en ligne complexe, campagnes Google Ads, refonte de marque : ce n'est pas notre terrain. Nous préférons vous orienter vers quelqu'un de mieux placé plutôt que de livrer un compromis que vous paierez quand même.",
      },
    ],
  },

  facts: [
    { label: "Studio fondé en", value: String(site.founder.foundedYear) },
    { label: "Certification", value: "Meta — médias sociaux et marketing" },
    { label: "Formation", value: `${site.founder.program}, ${site.founder.school}` },
    { label: "Aussi", value: "Responsable marketing chez Barry Avocat" },
    { label: "Basé à", value: `${site.city}, ${site.regionName}` },
    { label: "Langues de travail", value: "Français et anglais" },
  ],

  cta: {
    heading: "On se parle ?",
    body:
      "Une consultation gratuite est la façon la plus simple de voir si on travaille bien ensemble. Vous nous parlez de votre entreprise et de vos objectifs, nous vous expliquons ce que nous ferions pour vous, et vous décidez ensuite.",
  },
} as const;
