/**
 * Ménage quotidien de la liste de l'infolettre (fonction planifiée Netlify).
 *
 * Elle appelle la route /api/infolettre/menage du site, qui supprime les
 * contacts désabonnés depuis onze mois et les inscriptions jamais
 * confirmées depuis trente jours — c'est ce que promet la politique de
 * confidentialité. La route refuse tout appel qui n'apporte pas
 * `CRON_SECRET` : personne d'autre ne peut la déclencher.
 *
 * Netlify n'exécute les fonctions planifiées que sur les déploiements
 * publiés, et elles ne sont pas appelables par une adresse web. Pour la
 * lancer à la main : tableau de bord Netlify → Functions → cette fonction
 * → Run now.
 */
async function menageInfolettre(req, context) {
  const secret = process.env.CRON_SECRET;
  const site = context?.site?.url ?? process.env.URL;

  if (!secret || !site) {
    console.error("[ménage] CRON_SECRET ou l'adresse du site manque : rien n'a été fait.");
    return;
  }

  const reponse = await fetch(new URL("/api/infolettre/menage", site), {
    headers: { Authorization: `Bearer ${secret}` },
  });
  const bilan = await reponse.json().catch(() => ({}));
  console.log(`[ménage] HTTP ${reponse.status}`, bilan);
}

export default menageInfolettre;

// Tous les jours à 9 h UTC, soit 4 h ou 5 h à Montréal selon la saison.
export const config = {
  schedule: "0 9 * * *",
};
