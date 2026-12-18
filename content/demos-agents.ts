/**
 * Démonstrations des agents IA. Tout est inventé : entreprises, prénoms,
 * numéros (555) et messages. Les scénarios ne montrent que ce que FLAIR
 * et ALFA font réellement (voir content/agents.ts) : réponses approuvées,
 * liens de réservation, bilinguisme, relais vers un humain ; recherche,
 * vérification, courriel depuis votre boîte, liste d'appels, exclusions.
 */

export type Message = { de: "client" | "flair"; texte: string; lien?: string };
export type Scenario = { canal: string; entreprise: string; heure: string; messages: Message[] };

export const demoFlair = {
  libelle: "Exemple de conversation · entreprises et clients fictifs",
  ariaLabel: "Démonstration : FLAIR répond à des clients par texto, Messenger et WhatsApp",
  scenarios: [
    {
      canal: "Texto",
      entreprise: "Studio Pilates Lumière",
      heure: "23 h 14",
      messages: [
        { de: "client", texte: "Bonsoir ! Avez-vous encore de la place au cours de samedi 9 h ?" },
        { de: "flair", texte: "Bonsoir ! Oui, il reste 3 places au cours de 9 h samedi. Vous pouvez réserver ici :", lien: "Réserver ma place" },
        { de: "client", texte: "Parfait, c'est fait. Merci !" },
        { de: "flair", texte: "Merci à vous ! La confirmation arrive par courriel. À samedi !" },
      ],
    },
    {
      canal: "Messenger",
      entreprise: "Esthétique Auto Nord",
      heure: "7 h 52",
      messages: [
        { de: "client", texte: "Hi, do you do ceramic coating on SUVs?" },
        { de: "flair", texte: "Hi! Yes, we do ceramic coating on SUVs. To prepare your quote, what's the make and year of your vehicle?" },
        { de: "client", texte: "Toyota RAV4 2022" },
        { de: "flair", texte: "Thanks! I've passed your request to our team. You'll get your quote by email today." },
      ],
    },
    {
      canal: "WhatsApp",
      entreprise: "Plomberie Rive-Sud",
      heure: "18 h 37",
      messages: [
        { de: "client", texte: "J'ai une fuite sous l'évier, pouvez-vous venir aujourd'hui ?" },
        { de: "flair", texte: "Je comprends, c'est urgent. Je transmets votre demande à un plombier de l'équipe. Quel est le meilleur numéro pour vous joindre ?" },
        { de: "client", texte: "514 555-0142" },
        { de: "flair", texte: "Merci. Un membre de l'équipe vous rappelle dans les prochaines minutes." },
      ],
    },
  ] satisfies Scenario[],
};

export type EtapeAlfa = { cle: string; titre: string; icone: string };

export const demoAlfa = {
  libelle: "Exemple de parcours · entreprises et coordonnées fictives",
  ariaLabel: "Démonstration : le parcours d'un prospect avec ALFA, de la recherche à l'appel de votre équipe",
  etapes: [
    { cle: "recherche", titre: "Recherche", icone: "loupe" },
    { cle: "verification", titre: "Vérification", icone: "bouclier" },
    { cle: "note", titre: "Note", icone: "etoile" },
    { cle: "courriel", titre: "Courriel", icone: "enveloppe" },
    { cle: "livraison", titre: "Coordonnées", icone: "fiche" },
    { cle: "appel", titre: "Votre équipe", icone: "telephone" },
  ] satisfies EtapeAlfa[],
  recherche: {
    requete: "Vos niches : studios de Pilates et de yoga · Montréal",
    resultats: ["Studio Pilates Lumière", "Pilates Atelier Centre", "Corps & Souffle Studio", "Studio Équilibre Est"],
    trouve: 0,
    note: "Fiches d'entreprise Google et sites publics",
  },
  verification: [
    "Courriel général publié sur son site",
    "Pas déjà client, pas déjà contacté",
    "Absent de votre liste d'exclusion",
    "Correspond à votre cible",
  ],
  note: {
    titre: "Classés du plus qualifié au moins qualifié",
    lignes: [
      { entreprise: "Studio Pilates Lumière", note: "9/10", commentaire: "Niche exacte, deux succursales à Montréal" },
      { entreprise: "Corps & Souffle Studio", note: "7/10", commentaire: "Bonne niche, une seule petite salle" },
      { entreprise: "Studio Équilibre Est", note: "5/10", commentaire: "Niche voisine, surtout des cours en ligne" },
    ],
  },
  courriel: {
    de: "vous@votreentreprise.ca",
    a: "info@studio-lumiere.exemple",
    objet: "Une idée pour remplir vos cours du matin",
    corps: "Bonjour, j'ai vu que vous offrez des cours de Pilates réformateur à Montréal…",
    pied: "Se désabonner · Confidentialité",
  },
  livraison: {
    titre: "Nouveau prospect à appeler",
    entreprise: "Studio Pilates Lumière",
    telephone: "514 555-0188",
    source: "Numéro publié sur son site, vérifié aujourd'hui",
    note: "Note 9/10 · Niche exacte, deux succursales à Montréal",
  },
  appel: {
    titre: "Votre équipe appelle",
    texte: "Un membre de votre équipe fait le suivi, avec tout le contexte en main.",
    alerte: "Réponse au courriel : « Oui, appelez-nous cette semaine ! »",
  },
};
