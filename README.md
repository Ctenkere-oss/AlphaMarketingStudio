# Alpha Marketing Studio — site web

Site vitrine d'Alpha Marketing Studio, studio d'acquisition numérique à Montréal, spécialisé en **publicités Meta pour PME**. La création de sites web, la gestion des réseaux sociaux et le SEO local y sont présentés comme des services en appui.

Le site ne contient qu'**une seule image** : le portrait du fondateur, sur la page À propos et sur l'accueil. Tout le reste est typographique, y compris le héros et l'étude de cas. Les cartes de partage Open Graph et le favicon sont générés par le code.
Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · déploiement Vercel.

- **Conception et raisons des choix** → [`DESIGN.md`](./DESIGN.md)
- **Ce qu'il reste à compléter avant la mise en ligne** → [`A-COMPLETER.md`](./A-COMPLETER.md)

---

## Démarrage

```bash
npm install
cp .env.example .env.local     # puis remplir les clés, voir plus bas
npm run dev                    # http://localhost:3000
```

Le site fonctionne **sans aucune clé** en développement : les inscriptions à l'infolettre sont écrites dans les journaux du serveur, le formulaire de contact signale qu'il n'a pas pu expédier, et le widget anti-robot ne s'affiche pas.

### Commandes

| Commande | Ce qu'elle fait |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production (vérifie aussi les types) |
| `npm run start` | Sert le build de production |
| `npm run typecheck` | TypeScript seul |
| `npm run lint` | ESLint |
| `npm run todos` | **Liste tous les `[[À COMPLÉTER]]` restants** — à faire avant chaque mise en ligne |
| `npm run check:seo` | Vérifie titres, descriptions, `h1`, canoniques et JSON-LD sur le serveur local |

---

## Variables d'environnement

Toutes documentées dans [`.env.example`](./.env.example). En production, saisissez-les dans **Vercel → Project → Settings → Environment Variables**.

| Variable | Obligatoire | Pour quoi |
|---|---|---|
| `MS_TENANT_ID` | Contact, infolettre | Identifiant du locataire Microsoft 365 |
| `MS_CLIENT_ID` | Contact, infolettre | Identifiant de l'application inscrite dans Entra |
| `MS_CLIENT_SECRET` | Contact, infolettre | Secret client de cette application |
| `MS_SENDER` | Contact | Boîte qui expédie les demandes du formulaire |
| `CONTACT_TO_EMAIL` | Facultatif | Où arrivent les demandes (par défaut : l'adresse publique du site) |
| `MS_NEWSLETTER_SENDER` | Infolettre | Boîte de l'infolettre : elle expédie et garde la liste |
| `NEWSLETTER_SECRET` | Infolettre | Clé qui signe les liens de confirmation et de désabonnement |
| `CRON_SECRET` | Infolettre | Protège le ménage quotidien de la liste |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Recommandé | Clé publique Cloudflare Turnstile |
| `TURNSTILE_SECRET_KEY` | Recommandé | Clé secrète Turnstile |
| `NEXT_PUBLIC_GA_ID` | Facultatif | Google Analytics 4 |
| `NEXT_PUBLIC_META_PIXEL_ID` | Facultatif | Pixel Meta |

> Les scripts de mesure ne sont chargés **qu'après** acceptation de la bannière de consentement. Avant ça, aucun témoin non essentiel n'est déposé (Loi 25).

### Courriels — Microsoft 365

Le formulaire de contact et l'infolettre passent par **Microsoft Graph**, l'API officielle de Microsoft 365. Le site s'authentifie comme une application de votre locataire : aucun mot de passe de boîte n'est stocké. Le code est dans `lib/microsoft-graph.ts` et `lib/infolettre.ts`.

> Étapes vérifiées le 13 décembre 2026 contre la documentation de Microsoft : *Role Based Access Control for Applications in Exchange Online*, *Inscrire une application dans Microsoft Entra ID*, *Ajouter des informations d'identification*, *Exchange Online limits* et *About shared mailboxes*.

**Ce qu'il vous faut :** un compte administrateur général de Microsoft 365 (il comprend les rôles *Administrateur Exchange* et *Organization Management* qu'exigent les étapes 3 et 4), et un ordinateur avec PowerShell.

1. **Le domaine.** `alphamarketingstudio.ca` doit être ajouté et vérifié dans le centre d'administration Microsoft 365 (**Paramètres → Domaines**). C'est indispensable : Microsoft plafonne à **100 destinataires externes par jour, pour tout le compte**, les envois faits depuis l'adresse par défaut en `…onmicrosoft.com`.

2. **Deux boîtes partagées.** Centre d'administration → **Équipes et groupes → Boîtes aux lettres partagées**. Une boîte partagée est gratuite jusqu'à 50 Go et ne sert pas à se connecter. Donnez-leur une adresse en **`@alphamarketingstudio.ca`**, pas en `@…onmicrosoft.com` :
   - `site@alphamarketingstudio.ca` → `MS_SENDER`, pour le formulaire de contact ;
   - `infolettre@alphamarketingstudio.ca` → `MS_NEWSLETTER_SENDER`, pour l'infolettre : elle expédie et garde la liste dans ses contacts. Une boîte à part, pour que si l'infolettre était un jour signalée comme indésirable, le formulaire de contact continue d'envoyer.
   - Dans la boîte `infolettre@`, donnez-vous **Accès total** et **Envoyer en tant que** : c'est ce qui vous permet d'ouvrir sa liste dans Outlook et d'envoyer l'infolettre en son nom.

3. **L'application, dans Entra.** [entra.microsoft.com](https://entra.microsoft.com) → **Entra ID → Inscriptions d'application → Nouvelle inscription**.
   - Nom : « Site web Alpha Marketing Studio ». Types de comptes pris en charge : **Locataire unique uniquement**. Pas d'URI de redirection. → **Inscrire**.
   - Page **Vue d'ensemble** : *ID d'application (client)* → `MS_CLIENT_ID`, *ID de l'annuaire (locataire)* → `MS_TENANT_ID`.
   - **Certificats et secrets → Secrets client → Nouveau secret client**. Expiration : **12 mois** (Microsoft recommande moins de 12 mois ; 24 au plus). Copiez la colonne **Valeur**, pas *ID de secret* : elle ne s'affichera plus jamais → `MS_CLIENT_SECRET`. **Mettez l'expiration à votre agenda** : ce jour-là, le formulaire et l'infolettre cessent d'envoyer, et le journal du serveur affiche `AADSTS7000222`. Il suffira de créer un nouveau secret et de le recopier dans Vercel.
   - **Autorisations d'API : n'ajoutez rien.** Microsoft y met d'office `User.Read`, de type *Délégué* : elle ne sert qu'à un utilisateur connecté, l'application ne s'en sert pas, vous pouvez la laisser ou la retirer. Mais il ne doit y avoir **aucune** permission de type *Application* — surtout pas `Mail.Send` ni `Contacts.ReadWrite`. Accordées ici, elles vaudraient pour **toutes** les boîtes de votre compte, la vôtre comprise, et Microsoft précise qu'elles s'**additionnent** à la restriction de l'étape 4 : elles l'annuleraient.

4. **Restreindre l'application aux deux boîtes du site** (Exchange Online PowerShell).
   - Il vous faut l'*ID d'objet* de l'application tel qu'affiché dans **Entra ID → Applications d'entreprise** → votre application. **Pas** celui de la page *Inscriptions d'application* : Microsoft prévient que les deux pages montrent des valeurs différentes.
   - Une seule fois, pour installer l'outil : `Install-Module -Name ExchangeOnlineManagement`. Sur Mac, installez d'abord PowerShell 7.

   ```powershell
   Connect-ExchangeOnline
   New-ServicePrincipal -AppId <MS_CLIENT_ID> -ObjectId <ID d'objet> -DisplayName "Site web Alpha Marketing Studio"

   # Envoyer : depuis les deux boîtes du site, et aucune autre.
   New-ManagementScope -Name "Boites du site" -RecipientRestrictionFilter "PrimarySmtpAddress -eq 'site@alphamarketingstudio.ca' -or PrimarySmtpAddress -eq 'infolettre@alphamarketingstudio.ca'"
   New-ManagementRoleAssignment -App <MS_CLIENT_ID> -Role "Application Mail.Send" -CustomResourceScope "Boites du site"

   # Gérer la liste : les contacts de la boîte de l'infolettre, et aucune autre.
   New-ManagementScope -Name "Boite infolettre" -RecipientRestrictionFilter "PrimarySmtpAddress -eq 'infolettre@alphamarketingstudio.ca'"
   New-ManagementRoleAssignment -App <MS_CLIENT_ID> -Role "Application Contacts.ReadWrite" -CustomResourceScope "Boite infolettre"
   ```

5. **Vérifier que c'est seulement aux bonnes boîtes.** Deux contrôles, parce que le test de Microsoft ne voit que la restriction de l'étape 4, pas les permissions d'Entra :

   ```powershell
   # Colonne InScope : True attendu pour les deux boîtes du site…
   Test-ServicePrincipalAuthorization -Identity <MS_CLIENT_ID> -Resource site@alphamarketingstudio.ca | Format-Table
   Test-ServicePrincipalAuthorization -Identity <MS_CLIENT_ID> -Resource infolettre@alphamarketingstudio.ca | Format-Table
   # … et False pour votre propre boîte, sur chaque ligne.
   Test-ServicePrincipalAuthorization -Identity <MS_CLIENT_ID> -Resource <votre adresse> | Format-Table
   ```

   Sur `site@`, `Mail.Send` doit être à *True* et `Contacts.ReadWrite` à *False* : le formulaire n'a rien à faire dans les contacts. Puis revérifiez dans Entra que **Autorisations d'API** ne contient aucune permission de type *Application*. Les deux contrôles réunis garantissent que l'application ne peut écrire qu'au nom des deux boîtes du site.

   Un changement de permissions peut mettre **de 30 minutes à 2 heures** à s'appliquer : si le premier envoi est refusé (`ErrorAccessDenied` dans le journal), attendez avant de chercher plus loin.

6. **Les deux clés aléatoires.** Générez-les, chacune une fois, par exemple avec `openssl rand -base64 48`, puis gardez-les secrètes. → `NEWSLETTER_SECRET` (32 caractères au moins) et `CRON_SECRET`.

7. Saisissez toutes ces variables dans Vercel, plus `CONTACT_TO_EMAIL` si les demandes doivent arriver ailleurs qu'à l'adresse publique du site.

---

## Déploiement sur Vercel

1. Poussez le dépôt sur GitHub.
2. Sur [vercel.com](https://vercel.com) → **Add New → Project** → importez le dépôt.
   Vercel détecte Next.js tout seul : ne changez ni la commande de build, ni le dossier de sortie.
3. **Settings → Environment Variables** : collez les clés du tableau ci-dessus, pour *Production* et *Preview*.
4. **Deploy.**

### Brancher le nom de domaine

1. Achetez le domaine (Namecheap, OVH, Google Domains — peu importe).
2. Vercel → **Settings → Domains → Add** → saisissez `alphamarketingstudio.ca`.
3. Chez votre registraire, créez les enregistrements que Vercel affiche :

   | Type | Nom | Valeur |
   |---|---|---|
   | `A` | `@` | `76.76.21.21` |
   | `CNAME` | `www` | `cname.vercel-dns.com` |

   *(Vercel affiche les valeurs exactes à jour dans l'écran Domains — utilisez celles-là.)*
4. La propagation DNS prend de quelques minutes à 48 h. Le certificat HTTPS est émis automatiquement ensuite.
5. Le site est déjà configuré pour `https://alphamarketingstudio.ca` (champ `url` de [`content/site.ts`](./content/site.ts)), **sans `www`** : c'est l'adresse qui sert aux URL canoniques, au sitemap et aux images Open Graph.
6. Dans Vercel, faites donc de `alphamarketingstudio.ca` le domaine principal et laissez `www.alphamarketingstudio.ca` rediriger vers lui. Si vous préférez l'inverse, changez aussi `url` dans `content/site.ts` : les deux doivent toujours concorder.

---

## Où modifier chaque texte

Aucun texte visible n'est codé en dur dans un composant.

| Ce que vous voulez changer | Fichier |
|---|---|
| Courriel, téléphone, ville, liens sociaux, **prix** | `content/site.ts` |
| **Palier d'un service** (produit principal ou service en appui) | `content/services.ts`, champ `tier` |
| Menu de navigation, pied de page | `content/nav.ts` |
| Accueil : accroche, problème, méthode, étude de cas, guide | `content/home.ts` |
| Services : promesses, livrables, exclusions, pages complètes | `content/services.ts` |
| Agents IA ALFA et FLAIR : pages, forfaits, prix, FAQ, liens Stripe | `content/agents.ts` |
| Sujets pré-remplis du formulaire de contact (`?plan=`, `?service=`) | `content/sujets.ts` |
| Questions de la FAQ | `content/faq.ts` |
| Page À propos | `content/about.ts` |
| Biographie, formation, certifications | `content/about.ts` et `content/site.ts` → `founder` |
| Champs du formulaire de contact | `lib/validation.ts` → `contactSchema` |
| Page de réservation (textes) | `content/booking.ts` |
| Script du calendrier Square | `content/site.ts`, champ `booking` |
| Politique de confidentialité, conditions d'utilisation | `content/legal.ts` |
| Articles de blogue | `content/blogue/*.md` |
| Couleurs, tailles, espacements | `app/tokens.css` |

### Ajouter un article de blogue

Créez `content/blogue/mon-article.md` :

```markdown
---
title: "Le titre complet de l'article"
metaTitle: "Titre pour l'onglet — 50 à 60 caractères"
description: "Description pour Google — 140 à 160 caractères."
published: "2026-05-12"
tags: ["Publicité Meta"]
lead: "La phrase d'accroche affichée sous le titre et dans l'index."
---

Le contenu en Markdown. Les `##` deviennent la table des matières.
```

Le sommaire, la page, l'entrée dans l'index, le sitemap et l'image Open Graph sont générés automatiquement. Le nom du fichier devient l'URL — en minuscules, sans accents, avec des traits d'union.

---

## Infolettre — Microsoft 365

**Comment ça marche.** Une inscription crée un contact dans la boîte `infolettre@`, dossier **Infolettre**, avec la catégorie *Infolettre — en attente*, et envoie un courriel de confirmation. Le clic sur « Confirmer » le fait passer à *Infolettre — confirmé* et envoie le guide. Les notes de chaque contact gardent l'historique daté (inscription, source, confirmation, désabonnement) : c'est votre preuve de consentement au sens de la LCAP.

Les liens des courriels ouvrent une page avec un bouton ; c'est le bouton qui agit. Les filtres de sécurité des messageries ouvrent souvent les liens tout seuls : un lien qui confirmerait directement inscrirait des gens qui n'ont rien demandé.

**Envoyer une infolettre.** Depuis Outlook, au nom de `infolettre@` :

1. Ouvrez les contacts de la boîte `infolettre@`, dossier **Infolettre**, et ne prenez que ceux de la catégorie *Infolettre — confirmé*.
2. Mettez-les en **Cci**, jamais en *À* ni en *Cc* : chacun verrait l'adresse de tous les autres.
3. Terminez **chaque** infolettre par le pied de page de [`content/emails/00-lisez-moi.md`](./content/emails/00-lisez-moi.md) : nom de l'entreprise, adresse postale, lien de désabonnement. La LCAP l'exige.

**Les limites de Microsoft**, selon sa documentation : 10 000 destinataires par jour et par boîte, 1 000 par message, plus une limite propre à votre compte qui dépend de votre nombre de licences (centre d'administration Exchange → **Rapports → Flux de courrier**, rapport *Tenant Outbound External Recipients*). Microsoft écrit aussi que les infolettres commerciales devraient passer par un service spécialisé, et recommande pour cela Azure Communication Services. Pour une liste de quelques centaines de personnes, le fonctionnement actuel convient. Au-delà, il sera temps de passer à un service d'envoi dédié : seul `lib/newsletter.ts` change.

**Désabonnement.** Par le lien des courriels automatiques, ou en saisissant son adresse sur `/infolettre/desabonnement` (c'est le lien du pied de page de vos infolettres). Le contact passe à *Infolettre — désabonné*. Une demande reçue par courriel se traite à la main : changez la catégorie du contact.

**Ménage automatique.** Chaque jour (`vercel.json`), le site supprime les contacts désabonnés depuis onze mois et les inscriptions jamais confirmées depuis trente jours, comme le promet la politique de confidentialité. Les contacts sans catégorie d'infolettre, ceux que vous ajoutez à la main par exemple, ne sont jamais touchés.

**Changer d'outil.** Tout le site appelle `subscribe(email, source)` dans [`lib/newsletter.ts`](./lib/newsletter.ts). Un autre fournisseur s'y branche sans toucher aux composants ni aux formulaires.

---

## Le guide en PDF (aimant principal)

Le tunnel est complet et fonctionnel — il ne manque que le fichier.

1. Rédigez le PDF « Les 7 erreurs qui font brûler un budget Meta Ads ».
2. Déposez-le dans `public/`, par exemple `public/guide-meta-ads.pdf`, ou dans OneDrive avec un lien de partage public.
3. Mettez ce chemin (`/guide-meta-ads.pdf`) ou ce lien dans `content/site.ts` → `newsletter.guideUrl`. Tant que le marqueur y est, les inscriptions fonctionnent mais le guide ne part pas.

---

## Structure du projet

```
app/                    Routes (App Router)
  api/contact/          Envoi du formulaire — Microsoft 365, Turnstile, limitation de débit
  api/subscribe/        Inscription à l'infolettre
  api/infolettre/       Confirmation, désabonnement, ménage quotidien
  infolettre/           Pages de confirmation et de désabonnement
  reservation/          Calendrier Square, chargé après consentement
  services/[slug]/      Quatre pages enfants, générées depuis content/services.ts
  blogue/[slug]/        Articles, générés depuis content/blogue/*.md
  fonts/                Polices auto-hébergées (woff2 variable)
  tokens.css            Jetons de design — source unique de vérité
  globals.css           Base, motifs récurrents, animations
components/
  ui/                   Bouton, Conteneur, Section, Champ, Accordéon, Logo…
  sections/             Sections de page
  layout/               En-tête, pied de page, lien d'évitement
content/                Tout le texte du site
lib/                    SEO, JSON-LD, infolettre, courriel, validation, blogue
scripts/                todos.mjs, check-seo.mjs
```

---

## Sécurité et conformité — ce qui est déjà en place

- Aucune clé d'API dans le navigateur : tout passe par des Route Handlers.
- Formulaires protégés par un champ pot-de-miel, une limitation de débit par adresse IP et Cloudflare Turnstile.
- Validation Zod côté serveur **et** côté client, avec le même schéma.
- Bannière de consentement Loi 25 : refuser est aussi simple qu'accepter, et rien n'est déposé avant le choix.
- Calendrier Square chargé seulement après un clic explicite du visiteur : le service tiers ne dépose rien tant que personne ne l'a demandé, et il ne pèse pas sur le temps de chargement de la page.
- Double opt-in obligatoire pour l'infolettre (LCAP).
- Case d'inscription à l'infolettre jamais cochée d'avance.
- En-têtes de sécurité HTTP configurés dans `next.config.ts`.
- `/merci` et `/api/` exclus de l'indexation.

> Les textes légaux sont des **gabarits sérieux, pas des avis juridiques**. Faites-les relire par un professionnel du droit avant la mise en ligne, en particulier les passages surlignés en jaune sur les pages.

---

## Performance

Mesuré avec Lighthouse en mode mobile sur le build de production :

| Page | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|
| Accueil | 96 | 100 | 100 | 100 |
| Services | 97 | 100 | 100 | 100 |
| Publicités Meta | 97 | 100 | 100 | 100 |
| À propos | 98 | 100 | 100 | 100 |
| Contact | 98 | 100 | 100 | 100 |
| Blogue | 99 | 100 | 100 | 100 |
| Article de blogue | 98 | 100 | 100 | 100 |

`CLS = 0` sur les sept pages. Le LCP réellement observé en local est d'environ 110 ms ; la valeur *simulée* par Lighthouse (2,3 à 2,8 s) vient de son modèle de 4G lente appliqué à un serveur local sans HTTP/2, sans Brotli et sans CDN. **Refaites la mesure sur le domaine réel après le déploiement** : ces trois éléments changent significativement le chiffre.

### Autres vérifications passées

- **Clavier** : lien d'évitement en premier arrêt, contour de focus visible partout, 60 arrêts de tabulation parcourus sans blocage, menu mobile avec piège à focus et fermeture à `Échap` qui rend le focus au bouton.
- **Zones tactiles** : toutes ≥ 44 px sur six pages vérifiées à 390 px.
- **Débordement horizontal** : aucun, sur dix pages à 390 px.
- **`prefers-reduced-motion`** : la composition finale du héros est en place dès le premier rendu, aucun contenu n'est masqué.
- **Formulaires** : validation en français y compris sur valeur trafiquée, pot-de-miel silencieux (le robot reçoit « merci », pas une erreur qui nomme le champ), limitation de débit fonctionnelle.
- **JSON-LD** : valide sur toutes les pages, entités liées par `@id`.
