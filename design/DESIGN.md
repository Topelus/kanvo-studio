# DESIGN.md : Kanvo Studio (portfolio)

Statut :
- **v1 « L'atelier »** (rail latéral, héros « nuancier ») validée le 2026-12-11, maquette construite (`captures/v1-*`), puis **abandonnée** : l'utilisateur trouvait que tous les sites se ressemblaient.
- **v2 « L'étoffe »**, proposée le 2026-12-11 d'après l'épingle Pinterest fournie par l'utilisateur ([Professional Landing Page](https://fr.pinterest.com/pin/983895849855843590/), voir `moodboard.md`, référence 0). **Validée par l'utilisateur le 2026-12-11** ; maquette validée, puis site complet (11 pages) validé le même jour.

Point de départ technique : `ui-ux-pro-max` (« Motion-Driven », noir et blanc, écarté). La charte Kanvo est conservée telle quelle.

## Direction (5 lignes)

- **Produit :** le site d'un studio web de Cotonou. Un directeur d'école ou d'incubateur, ou un promoteur, y voit en 10 secondes ce que Kanvo fabrique, ce que ça coûte, et écrit sur WhatsApp pour un audit gratuit.
- **Caractère :** généreux, tactile, sûr de lui.
- **Monde :** l'**étoffe tissée** : le métier à tisser à bandes étroites d'Afrique de l'Ouest, les fils, la matière. Comme les feuillages de l'épingle, la photo de tissage habille les grandes cartes.
- **Moments :**
  1. **Le héros-carte** : une grande carte arrondie remplie par la photo d'un tisserand à son métier, le mot « tissés » en très grand, une carte « Nos réalisations » avec les vignettes des sites, et une **encoche** en bas à droite qui accueille le bouton « Demander mon audit gratuit ».
  2. **Les cartes-photos des secteurs** : une large et deux étroites, photo voilée d'indigo, titre blanc, flèche ronde, pastille « Démo : … ».
- **Signature :** **la pastille tissée**, une petite pastille arrondie remplie d'un gros plan de fils, glissée au milieu des grandes phrases (« Chaque site est tissé [pastille] à Cotonou… »). Un seul détail, réservé aux phrases d'introduction.

## Palette (charte Kanvo, sans changement)

| Rôle | Nom | Code | Usage |
|---|---|---|---|
| Fond du cadre | Indigo nuit | `#1F2A44` | Fond derrière la page (le « cadre »), pastilles actives, boutons sombres |
| Page | Crème | `#FBF8F3` | Feuille arrondie qui porte tout le contenu |
| Surface | Blanc | `#FFFFFF` | Cartes de démo, fiche d'audit, questions fréquentes |
| Voile des photos | Indigo à 55–75 % | `rgb(31 42 68 / .55–.75)` | Lisibilité du texte blanc sur les photos |
| Accent | Ocre kanvô | `#D9822B` | Bouton principal (texte indigo), pastille « fondateur » |
| Accent texte | Ocre foncé | `#A85A17` | Liens sur crème |
| Texte | Encre | `#1C1C1C` | Texte courant |
| Texte doux | Ardoise | `#5B6170` | Légendes |
| Bordure | Sable | `#E5DFD5` | Contours des pastilles claires et des cartes |
| WhatsApp | | `#25D366` | Pastille WhatsApp uniquement (texte encre) |

Contrastes : identiques à la v1 (encre sur crème 16,1 : 1, indigo sur ocre 4,9 : 1, ardoise sur crème 5,9 : 1, ocre foncé sur crème 4,8 : 1, encre sur vert WhatsApp 8,6 : 1). **Texte blanc sur photo** : toujours sur un voile indigo d'au moins 55 %, vérifié sur la zone la plus claire de chaque photo (objectif ≥ 4,5 : 1). Pas de verre dépoli (`backdrop-filter`) : un aplat indigo translucide suffit et reste léger sur téléphone.

## Polices

- **Titres d'affichage : Outfit 700** (graisse prévue par la charte), très serrée (−0,04 em) : le mot géant du héros et les grands titres de section (« Nos réalisations »). **Outfit 600** pour les titres de cartes et les pastilles.
- **Texte : Inter 400 et 600.**
- Auto-hébergées (`@fontsource`, latin, `swap`), Outfit 700 préchargée.
- Le mot du héros : de 72 px (mobile) à 200 px (ordinateur). Titres de section : de 40 à 72 px.

## Structure « L'étoffe » (8 axes)

| Axe | **Kanvo v2, « L'étoffe »** | SAE (L'affiche) | École (Le journal) | Immo (L'immersion) |
|---|---|---|---|---|
| **Menu** | **Rangée de pastilles** posée en haut du héros-carte : logo rond à gauche, pastilles (Accueil active en blanc, Réalisations, Secteurs, Offre, Méthode), à droite « Contact » et « Audit gratuit » en pastille sombre. Sur mobile, la rangée défile horizontalement, toujours visible | Menu plein écran | En-tête de journal | Menu caché derrière un bouton |
| **Héros** | **Carte-photo arrondie encadrée** (pas bord à bord) : mot géant « tissés » au centre, sur-titre et phrase autour, carte « Nos réalisations » en bas à gauche, flèche ronde, **encoche** avec le bouton d'audit | Typographie seule | Une de journal | Vidéo plein écran bord à bord |
| **Grille** | **Page encadrée** : toute la page est une feuille crème aux grands coins arrondis posée sur l'indigo. Dedans, des **mosaïques de cartes** (une large + deux étroites, puis 2 + 1) | Pleine largeur + bento | Colonnes de magazine | Pleine largeur + galerie horizontale |
| **Clair / sombre** | **Clair** (crème) avec des **cartes-photos sombres** et le cadre indigo autour | Alternance d'aplats | Clair | Sombre |
| **Images** | **Photos dans des cartes arrondies**, voilées d'indigo, texte blanc dessus ; captures des démos dans des cartes blanches ; la pastille tissée | Duotone | Tirages légendés | Bord à bord |
| **Formes** | **Très arrondies** : 28 px pour les grandes cartes, 20 px pour les cartes, **pastilles** partout | Angles vifs | Coins doux 6 px, filets | Aucun arrondi |
| **Boutons** | **Pastilles** (ocre pleine, sombre pleine, contour sable) et **flèches rondes** | Gros blocs | Liens surlignés | Liens soulignés |
| **WhatsApp** | Bouton dans l'**encoche du héros** (audit), **carte de contact** finale avec une rangée de pastilles (WhatsApp, e-mail, appel), et pastille flottante étiquetée après le héros | Intégré à la barre | Barre fixe en bas | Icône discrète |

**Écarts :** 8 axes sur 8 avec SAE et Immo. Avec l'École : 7 sur 8 (seul « clair » est commun). La différence avec le héros vidéo d'Ayi Habitat : ici la photo est **encadrée dans une carte arrondie** avec une encoche et un mot géant, et non une vidéo bord à bord avec un petit titre en bas.

### Accueil, de haut en bas (calqué sur le rythme de l'épingle)

1. **Héros-carte** (photo : tisserand de kente à Accra, Pexels) : pastilles du menu en haut ; sur-titre « Des sites web » ; mot géant « tissés » ; phrase « sur mesure pour les écoles, les incubateurs et les promoteurs du Bénin. Rapides sur téléphone, joignables sur WhatsApp, trouvables sur Google. » ; carte « Nos réalisations » avec les vignettes des sites ; flèche ronde vers le bas ; encoche avec « Demander mon audit gratuit ».
2. **Bande d'introduction** : à gauche « Pour les entreprises qui comptent » ; au centre une vignette de démo avec flèche ronde ; à droite la grande phrase avec la **pastille tissée** : « Chaque site est tissé [pastille] à Cotonou, pour s'ouvrir vite même en 3G. »
3. **Pastilles de filtre** (Tous, Écoles, Incubateurs, Immobilier) + « Voir tout », puis la **mosaïque des secteurs** : une carte large (Écoles) et deux étroites (Incubateurs, Immobilier), chacune avec sa photo, son titre, une phrase, la flèche ronde et la pastille « Démo : Les Rôniers ».
4. **« Nos réalisations »** en très grand à gauche, un paragraphe à droite ; 3 cartes blanches de démo (capture, nom, secteur, « Lighthouse 99 », flèche ronde vers le site en ligne). Mention « entreprises fictives ».
5. **« L'offre »** en très grand à droite, un paragraphe à gauche ; **mosaïque de tuiles** : Pack Présence 350 000 FCFA (large, photo), client fondateur 227 500 FCFA (ocre), maintenance dès 15 000 FCFA (blanche), SEO local 100 000 FCFA (indigo).
6. **Titre centré** « Un audit gratuit avant toute proposition », puis la **fiche d'audit d'exemple** dans une carte arrondie (à la place de la vidéo de l'épingle).
7. **Questions fréquentes** en pastilles arrondies avec un « + » rond.
8. **Carte de contact finale** (photo de fils voilée d'indigo) : « Parlons de votre site », rangée de pastilles blanches (WhatsApp, e-mail, appel), « Cotonou, Bénin ».
9. Pied de page dans la feuille crème : logo, origine du nom, liens, mentions.

### Pages intérieures

Même cadre. En haut, un **héros-carte réduit** (photo voilée, pastilles du menu, titre de page, une phrase) ; puis des sections en cartes arrondies. Réalisations : une grande carte par démo (captures ordinateur et téléphone, ce qu'elle démontre, lien). Secteurs, Offre, Méthode, Contact, Confidentialité : comme décrit dans l'arborescence validée.

### Mouvement

Survol des pastilles et des flèches rondes (150 ms), pastille WhatsApp qui apparaît après le héros. Rien si `prefers-reduced-motion`.

### Poids visé

Accueil < 400 Ko : photo du héros en WebP < 150 Ko (version portrait sur mobile), 3 photos de secteurs chargées en différé, 0 Ko de JS externe. Lighthouse mobile ≥ 90.
