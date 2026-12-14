# À compléter avant la mise en ligne

Liste consolidée de tout ce que je ne pouvais pas inventer. Chaque ligne indique le fichier et le numéro de ligne.

Pour régénérer cette liste à tout moment :

```bash
npm run todos
```

**Ne mettez pas le site en production tant que la section « Bloquant » n'est pas vide.** Les marqueurs apparaissent en jaune vif sur les pages : ils sont impossibles à manquer, et c'est voulu.

---

## Bloquant — visible sur le site public

### 1. Chiffres de l'étude de cas — Barry Avocat — réglé

Les chiffres viennent du bilan de la campagne Loi C-12 (15 octobre 2026) : `content/home.ts` → `caseStudy`, repris sur la page Publicités Meta. Le bilan porte la mention « Confidentiel » : **l'accord écrit de Me Barry pour la publication de ces chiffres a été obtenu par courriel** (confirmé le 14 décembre). Gardez ce courriel dans vos dossiers.

---|---|
| Croissance de l'audience | Abonnés gagnés sur la période, Instagram et TikTok |
| Portée des publications | Comptes atteints par mois, moyenne sur trois mois |
| Demandes de consultation | Demandes attribuées aux réseaux sociaux |

**Deux conditions avant de publier ces chiffres :**

1. **L'accord écrit du client.** Un courriel suffit, mais il en faut un.
2. **Les données exactes**, extraites des comptes — pas une estimation de mémoire.

Si le client refuse ou si les données ne sont pas extractibles, **supprimez simplement le bloc `results`** dans `content/home.ts` : la section fonctionne très bien sans, parce que le reste de l'étude de cas est qualitatif et vérifiable. Un tableau de résultats vide vaut mieux qu'un tableau de résultats inventé.

> Ne remplacez jamais ces marqueurs par une approximation flatteuse. Un faux résultat sur la vitrine d'une agence est un risque légal autant que réputationnel — et c'est exactement le genre de chose qu'un prospect vérifie.

---

## Réglé le 16 septembre

Quatre points de cette liste sont tombés grâce aux informations que vous avez fournies.

| Point | Ce qui a été fait |
|---|---|
| **Photo du fondateur** | Votre portrait est recadré en 4:5 (960 × 1200 px) et affiché en grand sur la page À propos, plus en médaillon sur l'accueil. `public/images/fondateur.webp`. |
| **Année de fondation** | 2024, affichée dans la fiche latérale de la page À propos et écrite dans le premier paragraphe. |
| **Parcours** | Certification Meta en gestion de médias sociaux et marketing, études en gestion marketing à HEC Montréal, et votre rôle de responsable marketing chez Barry Avocat depuis la fondation du cabinet. Le tout est dans `content/about.ts` et repris en données structurées `Person` (`alumniOf`, `hasCredential`). |
| **Nom du client** | Corrigé partout : **Barry Avocat**, et non « Ayram Barry Avocat ». Vos propres publications signent `@barry.avocat` et le logo de vos créas affiche « BARRY AVOCAT ». Dites-le-moi si la raison sociale complète diffère. |

Il reste une chose que je ne peux pas écrire à votre place : **l'anecdote fondatrice**. Le premier paragraphe de la page À propos dit aujourd'hui que vous avez vu le même scénario se répéter chez des PME. C'est vrai mais générique. Si vous avez un mandat, une conversation ou un constat précis qui vous a décidé à lancer le studio en 2024, deux phrases à cet endroit valent mieux que tout le reste de la page. Modifiez le premier paragraphe de `story.paragraphs` dans `content/about.ts`.

## Important — pas encore visible, mais attendu

### 2. URL de repli de votre page de réservation Square — fournie le 14 décembre

`content/site.ts` → `booking.directUrl`

**État :** l'adresse publique Square est en place (demande de fusion #1, fusionnée le 14 décembre). Le courriel de suivi n8n de l'offre à 500 $ l'utilise aussi. Le calendrier intégré se charge bien sur `/reservation`.

**Reste à régler dans Square, pas dans le code :**

1. **Les services proposés.** Le calendrier affiche des services de massage. Il doit offrir une « Consultation gratuite » de 30 minutes, à 0 $.
2. **La langue** de la page de réservation : sa bannière de témoins s'affiche en anglais.

Le calendrier Square est intégré sur `/reservation`. S'il ne se charge pas — un bloqueur de publicités suffit — la page bascule sur un repli. Il lui manque une valeur : l'adresse publique de votre page de réservation Square.

Où la trouver : dans Square, **Rendez-vous → Canaux en ligne → Site de réservation**. Copiez l'adresse publique et collez-la dans `booking.directUrl`.

Tant que le champ contient le marqueur, le repli n'affiche que votre courriel — ce qui fonctionne, mais fait perdre les gens qui voulaient simplement cliquer.

> **À vérifier après le déploiement.** Je n'ai pas pu tester l'intégration : le réseau de cet environnement de développement bloque `square.site`. Le code est écrit pour les deux comportements possibles du script d'intégration, mais ouvrez `/reservation` sur le site en ligne, cliquez « Afficher le calendrier », et confirmez que le calendrier apparaît. S'il ne s'affiche pas au bout de huit secondes, la page bascule d'elle-même sur le repli — dites-le-moi et j'ajusterai.

### 2 bis. Chiffres à confirmer par Ibrahima

- **Budget publicitaire — réglé le 14 décembre.** Règle de base : au moins 20 $ par jour (environ 300 $ pour deux semaines, 600 $ par mois), le minimum pouvant varier selon l'objectif de demandes. Mis à jour dans la FAQ (`content/faq.ts`), la page Publicités Meta (`content/services.ts`) et l'article sur le coût d'une campagne Meta.
- **« Engagement moral de trois mois » — réglé le 14 décembre.** Gardé tel quel. La même réponse de la FAQ dit maintenant qu'un contrat à long terme est possible, prix et modalités à discuter ; la page À propos et la clause Résiliation des conditions d'utilisation ont été alignées.

### 3. Guide gratuit — retiré

L'offre de guide gratuit a été retirée du site. L'infolettre reste : à la confirmation, l'abonné reçoit `content/emails/01-bienvenue.md`.

### 4. TikTok — retiré

Le studio n'affiche pas de compte TikTok sur le site.

### 5. Nom de domaine — réglé le 13 décembre

`content/site.ts` → `url` = `https://alphamarketingstudio.ca`, **sans `www`**. Cette valeur alimente les URL canoniques, le sitemap et les images Open Graph.

Au déploiement, faites de `alphamarketingstudio.ca` le domaine principal et redirigez `www.alphamarketingstudio.ca` vers lui (voir `README.md`).

### 6. Coordonnées — réglé le 13 décembre

`content/site.ts` → `email` et `phone` : **info@alphamarketingstudio.ca** et **514 887-8038**, partout sur le site (pied de page, contact, pages des agents, politique de confidentialité, données structurées). Les demandes du formulaire de contact arrivent à info@ (sauf si `CONTACT_TO_EMAIL` dit autre chose) : boîte confirmée dans Microsoft 365 le 14 décembre.

### 7. Clés d'environnement

Voir `.env.example`. Sans elles, le site fonctionne mais **l'infolettre et le formulaire de contact n'expédient rien**.

| Clé | Où l'obtenir |
|---|---|
| `MS_NEWSLETTER_SENDER`, `NEWSLETTER_SECRET`, `CRON_SECRET` | Infolettre — même pas à pas, `README.md` § Courriels — Microsoft 365 |
| `MS_TENANT_ID`, `MS_CLIENT_ID`, `MS_CLIENT_SECRET`, `MS_SENDER` | Microsoft 365 et Entra — pas à pas dans `README.md` § Courriels — Microsoft 365 |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | dash.cloudflare.com → Turnstile |
| `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID` | **Rappel — à aller chercher :** l'identifiant du pixel Meta (Gestionnaire d'événements Meta) et l'identifiant Google Analytics 4 (`G-…`). Ensuite, les ajouter dans Netlify → Environment variables. Chargés seulement après consentement. |

### 8. Infolettre — premiers envois depuis Outlook

L'infolettre passe par Microsoft 365 depuis le 13 décembre. Le site envoie seul la confirmation et le courriel de bienvenue ; les courriels 2 à 4 de `content/emails/` ne sont plus automatiques et deviennent de la matière pour vos premières infolettres. Mode d'emploi, et **pied de page obligatoire** à coller dans chaque envoi : `content/emails/00-lisez-moi.md`.

---

## Agents IA (ALFA et FLAIR) — ajoutés le 13 décembre

### Liens de paiement Stripe — ALFA — en attente

`content/agents.ts` → champ `checkoutUrl` de chaque forfait (`alfa-essentiel`, `alfa-croissance`), marqué `TODO Stripe`. **Toujours vides au 14 décembre.**

Vides aujourd'hui : les boutons « Commencer » mènent au formulaire de contact, forfait pré-rempli (`/contact?plan=alfa-essentiel`). Collez le lien Stripe Checkout de chaque forfait dans son champ : le bouton y mène aussitôt, sans autre changement. FLAIR n'a pas de paiement en ligne : ses boutons mènent toujours à `/contact?service=flair`.

### FLAIR — nouvelle offre

Les trois forfaits (Essentiel, Professionnel, Premium), le pilote de 30 jours, la remise de l'assistant après paiement complet et la maintenance facultative sont en place. **Tous les prix vivent à un seul endroit** : `content/agents.ts` → `forfaitsFlair`. Les cartes, le tableau comparatif, la section maintenance, les données structurées et le formulaire de contact s'en servent. Les boutons « Démarrer mon pilote » mènent au formulaire de contact, forfait pré-rempli (`/contact?plan=flair-professionnel`, par exemple).

---

## Offre de site web à 500 $ — formulaire 1 (13 décembre)

Le formulaire 1 est en place, tel que décrit dans « Website service ($500) — Client intake forms » : les 13 questions, dans une fenêtre surgissante qui s'ouvre au clic sur « Choisir l'offre à 500 $ ». Mode d'emploi, tableau des clés et tests : `README.md` § Offre de site web à 500 $.

1. **Le workflow n8n.** Créez le nœud Webhook, collez son adresse de production dans Netlify (`FORM1_WEBHOOK_URL`), puis **redéployez**. Tant qu'elle est vide, le formulaire affiche le message d'échec avec votre courriel et votre téléphone : aucune demande n'est perdue en silence, mais aucune n'est reçue non plus.
2. **Le courriel de suivi.** Le message de succès promet un courriel « d'ici quelques minutes avec la prochaine étape ». C'est le workflow n8n qui l'envoie, avec le lien vers le formulaire 2. Ne branchez le webhook qu'une fois ce courriel prêt.
3. **Google Sheets — confirmé le 14 décembre.** Les réponses et les logos sont bien enregistrés dans Google Sheets et Google Drive, et supprimés trente jours après le dernier échange si la personne ne commande pas le site (trois ans sinon). C'est écrit dans la politique de confidentialité depuis le 14 décembre : la suppression est **automatisée** depuis le 14 décembre par le workflow n8n « Site web 500 $ — Nettoyage à 30 jours » : chaque nuit à 3 h, il supprime les lignes des deux onglets et met les logos et photos à la corbeille de Google Drive (vidée par Google après 30 jours), puis envoie un rapport à info@. **Quand un client commande, mettez « Commandé » dans la colonne `statut`** de sa ligne : sa demande est alors gardée. Une ligne dont la date est illisible n'est jamais supprimée ; elle est signalée dans le rapport.
4. **Le délai de cinq jours** court à partir de la réception des réponses aux deux formulaires (ou de l'appel de 15 minutes), comme le dit le document. Les pages du service, l'article de blogue et les conditions d'utilisation ont été alignés.

---

## Juridique — à faire relire

> **Les textes légaux du site sont des gabarits sérieux, pas des avis juridiques.** Ils ont été rédigés pour une entreprise de services québécoise soumise à la Loi 25 et à la LCAP, mais ils doivent être relus par un professionnel du droit avant d'être considérés comme définitifs. Les quatre passages ci-dessous sont ceux où seul vous — ou votre avocat, ou votre comptable — pouvez trancher.

### 9. Adresse postale d'entreprise — réglé

294, chemin de la Plucheraie, Sainte-Marthe-sur-le-Lac (QC) J0N 1P0 : dans `content/site.ts` → `postalAddress`, dans la politique de confidentialité, dans le pied de page des courriels automatiques et dans `content/emails/00-lisez-moi.md`. Si vous préférez ne pas afficher cette adresse sur le site, une case postale convient aussi.

### 10. Durée de conservation des documents de mandat — réglé
Six ans après la fin de l'année d'imposition à laquelle ils se rapportent (exigence de Revenu Québec et de l'Agence du revenu du Canada). Faites-le simplement confirmer par votre comptable au passage.

### 11. TPS et TVQ — réglé
Vous n'êtes pas inscrit (petit fournisseur) : le site n'écrit plus « taxes en sus » nulle part, et les conditions d'utilisation le précisent. **L'inscription devient obligatoire dès que vos ventes taxables dépassent 30 000 $ sur quatre trimestres consécutifs.** Ce jour-là, dans `content/site.ts` → `taxes`, passez `inscrit` à `true` et ajoutez vos deux numéros : toutes les mentions du site suivent d'elles-mêmes.

### 12. Clause de limitation de responsabilité — rédigée
`content/legal.ts` → « Limites de responsabilité ». Rédigée pour une entreprise de services québécoise qui travaille surtout avec des entreprises : plafond égal aux honoraires des trois derniers mois, sauf faute intentionnelle ou lourde ; exclusion des pertes indirectes et du budget publicitaire ; responsabilité du client pour son contenu ; respect de l'article 1474 du Code civil et de la Loi sur la protection du consommateur. Une relecture par un avocat reste recommandée avant votre premier gros mandat, sans être bloquante pour la mise en ligne.

### 12 b. Conditions des agents IA
`content/legal.ts` → « Tarifs affichés ». Les conditions d'ALFA (engagement de 3 mois) et surtout de FLAIR (deux versements de 50 %, premier versement acquis si le client ne poursuit pas, remise de l'assistant et des workflows après paiement complet, frais de tiers distincts) y sont écrites telles que présentées sur la page. **Faites-les relire avec votre modèle de contrat** : la page renvoie « aux modalités du contrat », il faut que ce contrat existe et dise la même chose.

### 13. NEQ
`content/site.ts` → `neq`

Vide, donc non affiché. Si vous êtes immatriculé au registre des entreprises du Québec, ajoutez le numéro : il apparaîtra dans le pied de page et renforce la crédibilité auprès des PME.

---

## Décisions commerciales à trancher

### 14. Prix des services — réglé

Les prix de Publicités Meta, Gestion des réseaux sociaux et Tournage vidéo + marketing sont affichés : `content/tarifs.ts`. Le SEO local reste « sur soumission ».

### 15. Seuil de budget publicitaire

Le site indique à plusieurs endroits un plancher d'environ **750 $ par mois** de budget média, et une fourchette de **750 $ à 1 500 $** dans la FAQ. Ce sont des repères de marché défendables, mais ce sont **vos** repères qui doivent y figurer.

Vérifiez et ajustez dans : `content/faq.ts`, `content/services.ts` (page Publicités Meta), `content/blogue/cout-campagne-meta-ads-pme-quebec.md`.

### 16. Engagement de trois mois

La FAQ mentionne un « engagement moral de trois mois » au début d'un mandat publicitaire. Confirmez que ça correspond à votre pratique — c'est le genre de phrase qu'un client vous citera.

---

## Vérification finale avant la mise en ligne

```bash
npm run todos        # doit afficher : aucun marqueur restant
npm run typecheck    # aucune erreur
npm run lint         # aucune erreur
npm run build        # doit passer
npm run start        # puis, dans un autre terminal :
npm run check:seo    # titres, descriptions, h1, canoniques, JSON-LD
```

Puis, une fois le site déployé (voir `README.md` § Déploiement sur Netlify) :

- [ ] Phase de test : `NEXT_PUBLIC_SITE_URL` = l'adresse netlify.app. **À retirer** dès que le domaine est branché, sinon le site reste en `noindex`.
- [ ] Netlify → Functions : `menage-infolettre` porte le badge *Scheduled*, et **Run now** affiche `HTTP 200`.

- [ ] Testez le formulaire de contact de bout en bout — vous devez **recevoir le courriel** et atterrir sur `/merci`.
- [ ] Testez l'inscription à l'infolettre — vous devez **recevoir le courriel de confirmation**, puis le courriel de bienvenue.
- [ ] Vérifiez que le lien de désabonnement fonctionne en un clic.
- [ ] Passez le site au [validateur de résultats enrichis de Google](https://search.google.com/test/rich-results).
- [ ] Soumettez `sitemap.xml` dans la Google Search Console.
- [ ] Refaites une mesure Lighthouse **sur le domaine réel** : les chiffres seront meilleurs qu'en local.
- [ ] Vérifiez le site sur un vrai téléphone, pas seulement dans le simulateur du navigateur.

---

## Question ouverte sur la nouvelle hiérarchie

### 17. Le SEO local reste-t-il dans l'offre ?

Vous avez nommé la publicité Meta comme produit principal, et le site web et la gestion des réseaux sociaux comme services secondaires. Le **SEO local** n'était pas dans votre liste.

Je l'ai laissé parmi les services en appui plutôt que de le supprimer de mon propre chef — retirer un service est une décision commerciale, pas une décision de mise en page. Deux options :

- **Le garder** : rien à faire, c'est l'état actuel.
- **Le retirer** : supprimez son entrée dans `content/services.ts` et son lien dans `content/nav.ts`. La page enfant, l'entrée du sitemap, l'image Open Graph et les blocs de la page Services disparaissent automatiquement.

Le champ `tier` de chaque service (`principal` ou `appui`) pilote toute la hiérarchie visuelle du site. Changer un service de palier suffit à déplacer son traitement, sur l'accueil comme sur la page Services.
