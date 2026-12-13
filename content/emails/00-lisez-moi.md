# Courriels de l'infolettre — mode d'emploi

L'infolettre passe par Microsoft 365 (voir `README.md` § Infolettre). Il n'y a pas d'automatisation de type scénario : le site envoie lui-même deux courriels, et vous envoyez le reste depuis Outlook.

| Fichier | Qui l'envoie | Quand |
|---|---|---|
| *(confirmation)* | Le site, automatiquement | À l'inscription. Le texte est dans `lib/infolettre.ts`. |
| `01-livraison-guide.md` | Le site, automatiquement | Dès que l'inscription est confirmée. Modifiez ce fichier : le site le lit à chaque envoi. |
| `02-erreur-la-plus-couteuse.md` | Vous, depuis Outlook | Au choix : en première infolettre, ou à chaque nouvelle personne confirmée. |
| `03-etude-de-cas.md` | Vous, depuis Outlook | Idem. |
| `04-consultation-gratuite.md` | Vous, depuis Outlook | Idem. |

Les courriels 2 à 4 formaient une séquence automatique de bienvenue (J+2, J+5, J+8). Sans outil d'automatisation, ils deviennent de la matière prête pour vos premières infolettres.

## Règles pour chaque infolettre envoyée depuis Outlook

1. **Expéditeur : `infolettre@alphamarketingstudio.ca`**, jamais votre boîte personnelle.
2. **Destinataires : seulement les contacts « Infolettre — confirmé »**, et **en Cci**. En *À* ou en *Cc*, chacun verrait l'adresse de tous les autres : c'est une fuite de renseignements personnels.
3. **Le pied de page ci-dessous, à la fin de chaque envoi.** La LCAP exige le nom de l'entreprise, une adresse postale valide et un moyen de se désabonner. Complétez la ville et le code postal, ici et dans `content/site.ts` → `postalAddress`.

```
—
Alpha Marketing Studio · 294, chemin de la Plucheraie, [VILLE] (QC) [CODE POSTAL]
Vous recevez ce courriel parce que votre adresse est inscrite à l'infolettre sur alphamarketingstudio.ca.
Pour ne plus la recevoir : https://alphamarketingstudio.ca/infolettre/desabonnement
```

4. **Une demande de désabonnement reçue par courriel** se traite à la main, dans les dix jours ouvrables (LCAP) : passez le contact en catégorie « Infolettre — désabonné ».
5. **Le guide en PDF** : voir `README.md` § Le guide en PDF. Ne l'envoyez pas en pièce jointe : les pièces jointes nuisent à la délivrabilité.
6. **Personnalisation** : la séquence est écrite pour fonctionner **sans** prénom, parce que le formulaire ne le demande pas.
7. **La source de chaque inscription** (`hero`, `footer`, `guide-accueil`, `blogue:slug`, `formulaire-contact`) est notée dans les notes du contact. Quelqu'un venu d'un article de blogue n'a pas la même maturité qu'une personne venue du formulaire de contact.

## Ton

Court. Utile avant d'être promotionnel. Trois courriels sur quatre n'ont rien à vendre. C'est ce qui fait que le quatrième est lu.
