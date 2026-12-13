import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { absoluteUrl, site } from "@/content/site";
import { emettreJeton, jetonsConfigures, lireJeton } from "./jeton";
import { graph, isGraphConfigured, mailbox, sendGraphMail } from "./microsoft-graph";

/**
 * Infolettre sur Microsoft 365.
 *
 * La liste vit dans les contacts Outlook d'une boîte dédiée
 * (`MS_NEWSLETTER_SENDER`, par défaut la boîte du site), dossier
 * « Infolettre ». Chaque contact porte une catégorie qui dit où il en est,
 * et ses notes gardent l'historique daté de son consentement : c'est la
 * preuve exigée par la LCAP.
 *
 *   inscription  →  « Infolettre — en attente »  + courriel de confirmation
 *   clic         →  « Infolettre — confirmé »    + courriel du guide
 *   désabonnement → « Infolettre — désabonné »
 *
 * L'infolettre elle-même s'envoie depuis Outlook, aux seuls contacts
 * « confirmé », en copie cachée. Mode d'emploi : content/emails/00-lisez-moi.md.
 */

export const STATUT = {
  attente: "Infolettre — en attente",
  confirme: "Infolettre — confirmé",
  desabonne: "Infolettre — désabonné",
} as const;

const DOSSIER = "Infolettre";
const VALIDITE_CONFIRMATION_JOURS = 7;
// Le lien de désabonnement d'un courriel doit marcher longtemps après
// son envoi : on le garde valide deux ans.
const VALIDITE_DESABONNEMENT_JOURS = 730;
// Délai minimal entre deux courriels de confirmation pour la même
// adresse : le formulaire ne doit pas pouvoir servir à inonder quelqu'un.
const DELAI_RENVOI_MS = 10 * 60 * 1000;

export const boiteInfolettre = () =>
  process.env.MS_NEWSLETTER_SENDER || process.env.MS_SENDER || "";

/** Graph, une clé de signature et une boîte : tout ce qu'il faut. */
export const infolettreConfiguree = () =>
  isGraphConfigured() && jetonsConfigures() && boiteInfolettre().length > 0;

// ---------------------------------------------------------------------------
// Contacts
// ---------------------------------------------------------------------------

type Contact = {
  id: string;
  categories?: string[];
  personalNotes?: string;
  lastModifiedDateTime?: string;
};

const horodatage = () =>
  new Date().toLocaleString("fr-CA", { timeZone: "America/Toronto", hour12: false }) + " (HE)";

async function lire<T>(response: Response, contexte: string): Promise<T> {
  if (!response.ok) {
    const corps = await response.text().catch(() => "");
    throw new Error(`${contexte} : Microsoft Graph ${response.status} ${corps.slice(0, 300)}`);
  }
  return (await response.json()) as T;
}

let dossierEnCache: { boite: string; id: string } | null = null;

/** Le dossier « Infolettre » de la boîte, créé au premier besoin. */
async function dossier(): Promise<string> {
  const boite = boiteInfolettre();
  if (dossierEnCache?.boite === boite) return dossierEnCache.id;

  const filtre = encodeURIComponent(`displayName eq '${DOSSIER}'`);
  const trouves = await lire<{ value: { id: string }[] }>(
    await graph(`${mailbox(boite)}/contactFolders?$filter=${filtre}`),
    "recherche du dossier",
  );

  const id =
    trouves.value[0]?.id ??
    (
      await lire<{ id: string }>(
        await graph(`${mailbox(boite)}/contactFolders`, {
          method: "POST",
          body: { displayName: DOSSIER },
        }),
        "création du dossier",
      )
    ).id;

  dossierEnCache = { boite, id };
  return id;
}

async function trouver(email: string): Promise<Contact | null> {
  // Dans un filtre OData, l'apostrophe s'échappe en la doublant.
  const adresse = email.replace(/'/g, "''");
  const filtre = encodeURIComponent(`emailAddresses/any(a:a/address eq '${adresse}')`);
  const champs = "id,categories,personalNotes,lastModifiedDateTime";
  const res = await lire<{ value: Contact[] }>(
    await graph(
      `${mailbox(boiteInfolettre())}/contactFolders/${await dossier()}/contacts?$filter=${filtre}&$select=${champs}&$top=1`,
    ),
    "recherche du contact",
  );
  return res.value[0] ?? null;
}

const statutDe = (c: Contact | null) =>
  c?.categories?.find((cat) => (Object.values(STATUT) as string[]).includes(cat)) ?? null;

const noter = (c: Contact | null, ligne: string) =>
  [c?.personalNotes?.trim(), `${horodatage()} — ${ligne}`].filter(Boolean).join("\n");

async function enregistrer(c: Contact | null, email: string, statut: string, ligne: string) {
  const champs = { categories: [statut], personalNotes: noter(c, ligne) };
  const boite = mailbox(boiteInfolettre());

  const response = c
    ? await graph(`${boite}/contacts/${c.id}`, { method: "PATCH", body: champs })
    : await graph(`${boite}/contactFolders/${await dossier()}/contacts`, {
        method: "POST",
        body: { displayName: email, emailAddresses: [{ address: email, name: email }], ...champs },
      });

  await lire(response, "enregistrement du contact");
}

// ---------------------------------------------------------------------------
// Courriels
// ---------------------------------------------------------------------------

const echapper = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const lienDesabonnement = (email: string) =>
  absoluteUrl(
    `/infolettre/desabonnement?jeton=${emettreJeton(email, "desabonner", VALIDITE_DESABONNEMENT_JOURS)}`,
  );

/**
 * Gabarit commun : le texte, puis le pied de page exigé par la LCAP —
 * nom de l'entreprise, adresse postale, et un moyen de se désabonner.
 */
function gabarit(email: string, contenu: string, apercu = "") {
  // Une adresse encore marquée [[…]] est incomplète : on ne l'envoie pas.
  const adresse = site.postalAddress.includes("[[") ? "" : site.postalAddress.trim();
  if (!adresse) {
    console.warn(
      "[infolettre] `postalAddress` est vide ou incomplète dans content/site.ts — la LCAP exige une adresse postale dans chaque courriel commercial.",
    );
  }
  const identite = [site.legalName, adresse || `${site.city} (${site.region})`]
    .map(echapper)
    .join(" · ");

  return `<!doctype html><html lang="fr-CA"><body style="margin:0;background:#f5f5f7">
<div style="display:none;max-height:0;overflow:hidden">${echapper(apercu)}</div>
<div style="max-width:560px;margin:0 auto;padding:32px 24px;font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;font-size:16px;line-height:1.6;color:#1a1a1a;background:#ffffff">
${contenu}
<hr style="border:0;border-top:1px solid #e4e4e7;margin:32px 0 16px">
<p style="margin:0;font-size:13px;line-height:1.5;color:#71717a">${identite}<br>
Vous recevez ce courriel parce que cette adresse a été inscrite sur ${echapper(site.url.replace(/^https?:\/\//, ""))}.
<a href="${lienDesabonnement(email)}" style="color:#4f46e5">Se désabonner</a></p>
</div></body></html>`;
}

function courrielConfirmation(email: string) {
  const lien = absoluteUrl(
    `/infolettre/confirmer?jeton=${emettreJeton(email, "confirmer", VALIDITE_CONFIRMATION_JOURS)}`,
  );
  return gabarit(
    email,
    `<p>Bonjour,</p>
<p>Vous avez demandé à recevoir l'infolettre d'${echapper(site.name)} et le guide « Les 7 erreurs qui font brûler un budget Meta Ads ». Il reste une étape : confirmer que cette adresse est bien la vôtre.</p>
<p style="margin:28px 0"><a href="${lien}" style="display:inline-block;padding:12px 22px;border-radius:999px;background:#4f46e5;color:#ffffff;font-weight:600;text-decoration:none">Confirmer mon inscription</a></p>
<p style="font-size:14px;color:#52525b">Le lien est valable ${VALIDITE_CONFIRMATION_JOURS} jours. Si vous n'avez rien demandé, ignorez ce courriel : sans confirmation, cette adresse ne recevra rien d'autre.</p>`,
    "Un clic pour confirmer, et le guide part.",
  );
}

/** Le courriel du guide, rédigé dans content/emails/01-livraison-guide.md. */
async function courrielGuide(email: string, guide: string) {
  const fichier = path.join(process.cwd(), "content/emails/01-livraison-guide.md");
  const { data, content } = matter(await fs.readFile(fichier, "utf8"));
  const html = (await marked.parse(content.replaceAll("LIEN_VERS_LE_PDF", guide))).replace(
    /<a href=/g,
    '<a style="color:#4f46e5" href=',
  );
  return {
    objet: String(data.objet ?? "Votre guide est prêt"),
    html: gabarit(email, html, String(data.preheader ?? "")),
  };
}

/** URL du guide, ou `null` tant que le marqueur est en place. */
function urlGuide(): string | null {
  const url = site.newsletter.guideUrl;
  if (!url || url.startsWith("[[")) return null;
  return url.startsWith("/") ? absoluteUrl(url) : url;
}

// ---------------------------------------------------------------------------
// Les trois opérations
// ---------------------------------------------------------------------------

export type Inscription = "envoye" | "deja-inscrit" | "deja-en-attente";

/** Inscription : contact « en attente » et courriel de confirmation. */
export async function inscrire(email: string, source: string): Promise<Inscription> {
  const c = await trouver(email);
  const statut = statutDe(c);

  if (statut === STATUT.confirme) return "deja-inscrit";

  if (statut === STATUT.attente && c?.lastModifiedDateTime) {
    const ecoule = Date.now() - Date.parse(c.lastModifiedDateTime);
    if (ecoule < DELAI_RENVOI_MS) return "deja-en-attente";
  }

  await enregistrer(c, email, STATUT.attente, `inscription demandée (source : ${source})`);

  const parti = await sendGraphMail({
    from: boiteInfolettre(),
    to: [email],
    subject: "Confirmez votre inscription",
    html: courrielConfirmation(email),
  });
  if (!parti) throw new Error("le courriel de confirmation n'est pas parti");
  return "envoye";
}

export type Confirmation = "confirme" | "deja-confirme" | "lien-invalide";

/** Clic sur le bouton de la page de confirmation. */
export async function confirmer(jeton: string): Promise<Confirmation> {
  const email = lireJeton(jeton, "confirmer");
  if (!email) return "lien-invalide";

  const c = await trouver(email);
  const statut = statutDe(c);
  if (statut === STATUT.confirme) return "deja-confirme";
  // Désabonné depuis l'envoi du lien, ou contact supprimé à la main :
  // le retrait le plus récent l'emporte sur un vieux lien.
  if (!c || statut !== STATUT.attente) return "lien-invalide";

  await enregistrer(c, email, STATUT.confirme, "inscription confirmée par le lien du courriel");

  const guide = urlGuide();
  if (!guide) {
    console.warn(
      "[infolettre] inscription confirmée, mais le guide n'est pas envoyé : `newsletter.guideUrl` n'est pas encore renseigné dans content/site.ts.",
    );
    return "confirme";
  }

  const { objet, html } = await courrielGuide(email, guide);
  const parti = await sendGraphMail({
    from: boiteInfolettre(),
    to: [email],
    subject: objet,
    html,
    // Le courriel invite à répondre : les réponses vont à l'adresse que
    // vous lisez vraiment, pas dans la boîte d'expédition de l'infolettre.
    replyTo: site.email,
  });
  if (!parti) console.error("[infolettre] inscription confirmée, mais le courriel du guide n'est pas parti");
  return "confirme";
}

/**
 * Désabonnement, par jeton (lien d'un courriel automatique) ou par
 * adresse saisie (infolettre envoyée depuis Outlook). Ne dit jamais si
 * l'adresse figurait sur la liste.
 */
export async function desabonner(email: string): Promise<void> {
  const c = await trouver(email);
  const statut = statutDe(c);
  if (!c || statut === STATUT.desabonne) return;
  await enregistrer(c, email, STATUT.desabonne, "désabonnement");
}

/**
 * Ménage quotidien, pour que la politique de confidentialité dise vrai :
 * un contact désabonné est supprimé dans les douze mois (ici onze, pour
 * garder de la marge), une inscription jamais confirmée au bout de
 * trente jours. La date de référence est la dernière modification du
 * contact, c'est-à-dire son dernier changement de statut.
 */
export const DELAIS_SUPPRESSION_JOURS = { desabonne: 335, attente: 30 } as const;

export async function menage(): Promise<{ examines: number; supprimes: number }> {
  const boite = mailbox(boiteInfolettre());
  const jour = 24 * 60 * 60 * 1000;
  const limite = {
    [STATUT.desabonne]: Date.now() - DELAIS_SUPPRESSION_JOURS.desabonne * jour,
    [STATUT.attente]: Date.now() - DELAIS_SUPPRESSION_JOURS.attente * jour,
  } as Record<string, number>;

  // D'abord lire toute la liste, ensuite supprimer. Graph désigne la
  // page suivante par un décalage (`$skip`) : supprimer en cours de
  // lecture ferait remonter les contacts suivants, et certains
  // passeraient entre deux pages sans être examinés.
  let examines = 0;
  const aSupprimer: string[] = [];
  let page: string | null =
    `${boite}/contactFolders/${await dossier()}/contacts?$select=id,categories,lastModifiedDateTime&$top=100`;

  while (page) {
    const res: { value: Contact[]; "@odata.nextLink"?: string } = await lire(
      await graph(page),
      "lecture de la liste",
    );
    for (const c of res.value) {
      examines++;
      const statut = statutDe(c);
      const modifie = Date.parse(c.lastModifiedDateTime ?? "");
      if (statut && statut in limite && modifie < limite[statut]) aSupprimer.push(c.id);
    }
    // Graph renvoie l'adresse complète de la page suivante.
    const suivante = res["@odata.nextLink"];
    page = suivante ? suivante.replace(/^https:\/\/graph\.microsoft\.com\/v1\.0/, "") : null;
  }

  let supprimes = 0;
  for (const id of aSupprimer) {
    const del = await graph(`${boite}/contacts/${id}`, { method: "DELETE" });
    if (del.ok) supprimes++;
    else console.error("[infolettre] suppression refusée", id, del.status);
  }
  return { examines, supprimes };
}

export { lireJeton };
