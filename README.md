# Site de Kanvo Studio (portfolio)

Le site de Kanvo Studio : la page d'arrivée de tous les messages de prospection. Un directeur d'école ou d'incubateur, ou un promoteur, doit comprendre en 10 secondes ce que fait Kanvo, voir les démos et écrire sur WhatsApp.

- **En ligne (provisoire) :** https://topelus.github.io/kanvo-studio/ (GitHub Pages, dépôt `Topelus/kanvo-studio`, publié le 2026-12-11).
- **Adresse prévue :** https://kanvostudio.com (`site.url` dans `src/site.config.ts`), domaine pas encore acheté. C'est une vraie entreprise : les pages sont **indexées** (pas de `noindex`, sauf `/merci/` et 404).
- **Direction artistique :** « L'étoffe », voir `design/DESIGN.md` (v2, d'après l'épingle Pinterest fournie par le porteur du projet) et `design/moodboard.md`.
- **Technique :** Astro 7, site statique, aucun JS externe. Polices Outfit et Inter auto-hébergées.

## Pages

| Chemin | Contenu |
|---|---|
| `/` | Héros-carte « tissés », secteurs, réalisations, offre, audit, questions, contact |
| `/realisations/` | Les 3 démos (captures, ce qu'elles démontrent, lien en ligne) |
| `/ecoles/`, `/structures-accompagnement/`, `/immobilier/` | Une page par secteur (contenu dans `src/data/sectors.ts`), lien ciblé pour les messages de prospection. La page SAE ajoute le partenariat (principe seulement, sans chiffres) |
| `/offre/` | Pack Présence, client fondateur, options, maintenance, SEO local, paiement |
| `/methode/` | Les 4 étapes, ce qu'il faut fournir, questions fréquentes |
| `/contact/` | WhatsApp, e-mail, téléphone, formulaire |
| `/confidentialite/` | Mentions légales et confidentialité |
| `/merci/`, 404 | Non indexées |

## Commandes

```powershell
npm install
npm run dev        # http://localhost:4334
npm run build      # site statique dans dist/
npm run preview
npm run og         # régénère public/og-default.jpg (aperçu de partage)
node scripts/prepare-photos.mjs   # recadre la photo du tisserand (après un nouveau téléchargement)
```

## À compléter par le porteur du projet

1. **Formulaire :** actif depuis le 2026-12-11 (clé Web3Forms liée à contact.kanvostudio@gmail.com, dans `form.web3formsKey` de `src/site.config.ts`). Cette clé est publique par conception. Si le domaine change, mettre à jour l'adresse du site dans le compte Web3Forms.
2. **Mentions légales :** statut juridique, numéros d'immatriculation et hébergeur dans `src/pages/confidentialite.astro` (aucun numéro n'est inventé).
3. **Places client fondateur :** `founder.places` dans `src/data/offer.ts`, à mettre à jour à chaque signature (comme dans `01_marque/offre.md`).
4. **Délais de réponse :** aucun délai n'est promis sur le site. S'il y en a un à annoncer (par exemple « réponse sous 24 h »), le valider puis l'ajouter à la page Contact.

## Contenus et sources

- Prix et conditions : `01_marque/offre.md` (validée le 2026-12-09), repris dans `src/data/offer.ts`.
- Démos : `src/data/demos.ts` (chiffres tirés des README des démos), captures dans `src/assets/demos/`.
- Photos : Pexels, voir `CREDITS.md`.

## Publication (GitHub Pages)

Le code est écrit pour `https://kanvostudio.com`. L'action `.github/workflows/deploy.yml` construit le site puis lance `scripts/deploy-gh-pages.mjs`, qui préfixe les liens par `/kanvo-studio` et remplace l'origine par `https://topelus.github.io/kanvo-studio`.

Republier, depuis la racine du dépôt principal, après un commit :

```powershell
git subtree split --prefix=05_portfolio -b publish-portfolio
```

```powershell
git push https://github.com/Topelus/kanvo-studio.git publish-portfolio:main
```

**Le jour où le domaine est acheté :** ajouter `public/CNAME` (`kanvostudio.com`), retirer l'étape « Adapter au sous-chemin » du workflow, configurer le domaine dans les réglages Pages du dépôt, puis mettre à jour le lien Web3Forms.
