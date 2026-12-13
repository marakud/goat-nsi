# GOAT NSI

Des animations interactives pour comprendre Python en spécialité NSI (1ère).
Les élèves touchent, devinent, et voient ce que fait la machine. Ça marche sur ordinateur et sur téléphone,
s'installe comme une appli et fonctionne hors connexion après la première visite.

| Mission | Dossier |
|---|---|
| Les variables, ce sont des boîtes | `variables/` |
| La boucle for, pas à pas | `boucle-for/` |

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

## Ajouter une mission

1. Créer un dossier, par exemple `listes/`, avec son `index.html`.
2. Copier dans son `<head>` les lignes `manifest`, `icon` et `theme-color` d'une autre mission,
   et en haut de la page le lien `<a class="goatback" href="/">`.
3. Ajouter une carte dans `index.html` (accueil).
4. Ajouter `"/listes/"` dans la liste `PAGES` de `sw.js` et **augmenter `VERSION`**
   (par exemple `goat-nsi-v2`), sinon les téléphones garderont l'ancienne version.

## Données des élèves

Aucune donnée n'est envoyée : la progression (étoiles, chapitre) reste dans le navigateur de l'élève (`localStorage`).
Les polices viennent de Google Fonts.
