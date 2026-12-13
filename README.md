# GOAT NSI

Des animations interactives pour comprendre Python en spécialité NSI (1ère).
Les élèves touchent, devinent, et voient ce que fait la machine. Ça marche sur ordinateur et sur téléphone,
s'installe comme une appli et fonctionne hors connexion après la première visite.

| Mission | Dossier |
|---|---|
| Les variables, ce sont des boîtes | `variables/` |
| La boucle for, le tapis roulant | `boucle-for/` |
| Les conditions : if, elif, else | `conditions/` |
| Les listes : la boîte à cases | `listes/` |
| Les tuples : la boîte scellée | `tuples/` |
| Les dictionnaires : les tiroirs | `dictionnaires/` |
| Les fonctions : recette et atelier | `fonctions/` |
| Binaire, hexa, décimal | `conversion/` |

C'est un site statique : du HTML, du CSS et du JavaScript, sans compilation ni dépendance.

## Essayer sur son ordinateur

Dans ce dossier :

```powershell
npx serve .
```

Puis ouvrir l'adresse affichée (souvent http://localhost:3000).
Ouvrir `index.html` directement fonctionne aussi, mais sans installation ni mode hors connexion.

## Publier sur GitHub

1. Créer un dépôt vide sur github.com, par exemple `goat-nsi` (sans README).
2. Dans ce dossier :

```powershell
git init
git add .
git commit -m "GOAT NSI : première version"
git branch -M main
git remote add origin https://github.com/TON-COMPTE/goat-nsi.git
git push -u origin main
```

## Publier sur Vercel

1. Sur vercel.com, se connecter avec GitHub.
2. **Add New → Project**, choisir le dépôt `goat-nsi`, puis **Import**.
3. Laisser *Framework Preset* sur **Other**, ne rien changer, cliquer **Deploy**.
4. Vercel donne une adresse du type `goat-nsi.vercel.app` à partager aux élèves (ou en QR code).

Ensuite, chaque `git push` met le site à jour automatiquement.

## Ajouter ou modifier une mission

Les missions « boîtes » (for, conditions, listes, tuples, dictionnaires, fonctions) partagent le même moteur :
`engine/boites.js` (un petit Python animé) et `engine/boites.css`.
Chaque mission n'est qu'un fichier de contenu, `mission.js` : chapitres, programmes, questions, défis,
exercices de glisser-déposer et exemples de l'atelier.

1. Créer un dossier, par exemple `boucle-while/`, et y écrire `mission.js` en copiant celui d'une autre mission.
2. Fabriquer la page : `python engine/page.py boucle-while` (crée `boucle-while/index.html`).
   Après chaque modification de `mission.js`, relancer cette commande.
3. Ajouter une carte dans `index.html` (accueil), avec `data-key` = la clé `key` de la mission pour afficher les étoiles.
4. Ajouter `"/boucle-while/"` dans la liste `PAGES` de `sw.js` et **augmenter `VERSION`**
   (par exemple `goat-nsi-v3`), sinon les téléphones garderont l'ancienne version.

Ce que le moteur comprend : nombres entiers, textes, booléens, None, `+ - * // %`, comparaisons, `and or not`, `in`,
`if/elif/else`, `for`, `while`, `def/return`, listes, tuples, dictionnaires, `len range str int abs max min sum sorted list tuple bin hex`,
`append pop copy keys values items get upper lower`. Les erreurs sont expliquées en français.

## Données des élèves

Aucune donnée n'est envoyée : la progression (étoiles, chapitre) reste dans le navigateur de l'élève (`localStorage`).
Les polices viennent de Google Fonts.
