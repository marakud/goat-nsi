# GOAT NSI

Des animations interactives pour comprendre Python en spécialité NSI (1ère).
Les élèves touchent, devinent, et voient ce que fait la machine. Ça marche sur ordinateur et sur téléphone,
s'installe comme une appli et fonctionne hors connexion après la première visite.

| Mission | Dossier |
|---|---|
| Les variables, ce sont des boîtes | `variables/` |
| La boucle for, le tapis roulant | `boucle-for/` |
| Les conditions : if, elif, else | `conditions/` |
| La boucle while : tant que… | `boucle-while/` |
| Les listes : la boîte à cases | `listes/` |
| Les tuples : la boîte scellée | `tuples/` |
| Les dictionnaires : les tiroirs | `dictionnaires/` |
| Les fonctions : recette et atelier | `fonctions/` |
| Binaire, hexa, décimal | `conversion/` |
| Les algorithmes : tris, coût, dichotomie, gloutons, k plus proches voisins (6 chapitres interactifs) | `algos/` |
| Le parcours (16 étapes, 47 leçons, 312 exercices, vies, XP, série, défi du jour, badges, évaluation blanche) | `parcours/` |
| Mon bilan (progression de l'élève, image ou texte à envoyer) | `bilan/` |
| Espace prof, protégé par un code (liens directs vers chaque leçon, QR codes, évaluation blanche) | `prof/` |
| Cartes mentales animées (une par étape + vue d'ensemble, mode « Complète la carte ») | `cartes/` |
| Rejouer le code (animation ouverte par « Voir l'animation ») | `anim/` |

C'est un site statique : du HTML, du CSS et du JavaScript, sans compilation. Seule bibliothèque embarquée : Brython (voir plus bas).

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
   (par exemple `goat-nsi-v6`), sinon les téléphones garderont l'ancienne version.

Ce que le moteur comprend : nombres entiers, textes, booléens, None, `+ - * // %`, comparaisons, `and or not`, `in`,
`if/elif/else`, `for`, `while`, `def/return`, listes, tuples, dictionnaires, `len range str int abs max min sum sorted list tuple bin hex`,
`append pop copy keys values items get upper lower`. Les erreurs sont expliquées en français.

## « Pourquoi apprendre ça ? »

Chaque mission affiche, avant la leçon, l'objectif de la notion, ce que l'élève saura faire et 4 cas concrets.
Le contenu est dans `engine/pourquoi.js` (une entrée par notion). Une page l'affiche avec
`<script src="/engine/pourquoi.js" data-notion="for"></script>` ; `engine/page.py` l'ajoute tout seul.
Dans le parcours, le bouton « 🎯 Pourquoi ? » de chaque étape ouvre le même contenu, qui s'affiche aussi
automatiquement avant la toute première leçon d'une étape.

## L'intro

`intro/` est l'écran d'ouverture animé (signé Harry Kancel). L'accueil y redirige une fois par jour
(clé `intro-day` dans `localStorage`) ; `/?nointro` l'évite. Le lien « Revoir l'intro » est en bas de l'accueil.

## Le parcours

`parcours/` propose des leçons de 2 minutes : 7 exercices, 3 vies, des XP, un objectif de 20 XP par jour,
une série de jours et une révision des exercices ratés. Tout le contenu est dans `parcours/lecons.js`
(une étape = un thème, une leçon = une liste d'exercices). Huit types d'exercices : `qcm`, `trous`, `ordre`,
`bug`, `saisie`, `paires`, `fonction` (écrire une fonction, testée par le vrai Python), `tableau` (tableau de suivi à remplir) ; le format est décrit en haut du fichier. Pour les `qcm`, la première option est la bonne.

Pour ouvrir une étape marquée « bientôt », remplacer `soon: true, lessons: []` par ses leçons.
Après une modification, augmenter `VERSION` dans `sw.js`.

## Données des élèves

Aucune donnée n'est envoyée (sauf si l'élève touche « Publier », voir Suivi en ligne) : la progression (étoiles, chapitre, XP du parcours) reste dans le navigateur de l'élève (`localStorage`).
Les polices viennent de Google Fonts.

## Le parcours

Le contenu est dans `parcours/lecons.js` (le mode d'emploi est en tête du fichier).
Après une correction, vérifier les réponses : chaque exercice marqué `run: 1` doit afficher exactement la première option.

- **Voir l'animation** : après chaque réponse, le code de l'exercice s'ouvre dans `/anim/#code=…` et se joue pas à pas.
  Cette page autorise `print` (option `print: true` de `anim/mission.js`) et montre ce qui s'affiche dans un « Écran ».
  Les autres missions refusent toujours `print`, comme avant.
- **Liens de séance** : `/parcours/?lecon=listes-2` ouvre directement la leçon 2 de l'étape « listes »
  (identifiants : `var`, `for`, `if`, `while`, `listes`, `listes2`, `tuples`, `dico`, `fonc`, `fonc2`, `tri`, `dicho`, `glouton`, `kppv`, `conv`, `repr`). `/parcours/?defi` ouvre le défi du jour.
  La page `/prof/` liste tous ces liens, avec un bouton pour copier et un QR code à projeter.
- **Défi du jour** : 3 exercices tirés (selon la date) parmi les leçons déjà terminées, +10 XP, une fois par jour.
- **Badges** : définis dans `engine/badges.js` (une ligne emoji + titre par étape dans `BADGE` ; le nombre de leçons est lu
  directement dans `parcours/lecons.js`).

## Fichier commun à toutes les pages

`engine/commun.js` est chargé dans le `<head>` de chaque page (et ajouté tout seul par `engine/page.py`). Il gère :

- les **réglages** (bouton ⚙️) : taille du texte, clair/sombre, animations réduites, intro au démarrage ;
- le **service worker** et le bandeau **« Nouvelle version de GOAT NSI »**, qui s'affiche quand un téléphone
  reçoit une mise à jour pendant que l'appli est ouverte. Il faut toujours augmenter `VERSION` dans `sw.js`.
- la **barre de navigation du bas** (Aujourd'hui, Parcours, Réviser, Moi), la même sur toutes les pages
  élèves. Elle est cachée dans l'Espace prof, l'intro, les animations intégrées, pendant une leçon
  (`body.en-lecon`) et quand le clavier est ouvert. Sa hauteur est dans la variable CSS `--goat-nav`.

Une nouvelle page doit charger `<script src="/engine/commun.js"></script>` juste après `<meta charset="utf-8">`,
et être ajoutée à `PAGES` dans `sw.js`.

`engine/qrcode.js` est la bibliothèque qrcode-generator de Kazuhiko Arase (licence MIT).

## Écrire une fonction : le vrai Python dans le navigateur

Les exercices `fonction` sont exécutés par **Brython 3.15.1** (`engine/brython.min.js`, licence BSD-3, texte dans
`engine/BRYTHON-LICENCE.txt`), dans un Web Worker (`engine/python-worker.js`) piloté par `engine/python.js`.
Rien n'est envoyé sur Internet, et ça marche hors connexion. Un programme qui tourne plus de 3 secondes est arrêté
(boucle infinie). Les tests sont des couples `[expression, résultat attendu en repr]`, par exemple `["somme(3)", "6"]` ;
`interdit` liste des expressions régulières refusées (par exemple `\bmax\s*\(` quand on demande d'écrire le maximum soi-même).
Mettre `\b` devant le nom interdit, pour ne pas refuser une fonction de l'élève qui s'appelle `indice_max`.
Un résultat attendu qui commence par `!` (par exemple `"!AssertionError"`) accepte toute erreur de ce type, quel que soit son message :
c'est ce qui vérifie qu'une précondition est bien écrite avec `assert`.

Après une erreur (exercices `fonction` et `modifie`), l'appli réaffiche **le code de l'élève**, lignes numérotées, la ligne en cause
surlignée, au-dessus de la solution. Elle explique l'erreur précisément (`diagSyntaxe` : deux-points, majuscule ajoutée par le
téléphone, guillemet typographique, parenthèse, `=` au lieu de `==`, décalage ; `diagTests` : return dans la boucle, print au lieu
de return, accumulateur remis à 0 dans la boucle, bornes de range). Les espaces invisibles des claviers de téléphone sont retirés
avant l'exécution (`sansInvisibles`). Le bouton **« ✏️ Corriger mon code »** rouvre le code de l'élève : il peut le réparer tout
de suite, mais ça compte comme une erreur (pas de point, pas de vie rendue) et l'exercice revient plus loin dans la leçon, à réécrire.

## Prédis, puis modifie (méthode PRIMM) et « au ralenti »

Chaque étape Python (`var`, `for`, `if`, `while`, `listes`, `dico`, `fonc`) se termine par une leçon « 🔮 Prédis, puis modifie » :
- `predis` : l'élève écrit ce que le programme va afficher, puis le vrai Python l'exécute ; la comparaison se fait ligne par ligne
  (espaces en trop ignorés). `out` est l'affichage attendu, vérifié avec Python.
- `modifie` : l'élève change un programme de départ pour obtenir un affichage donné, en changeant au plus `max` lignes.
  Un `print` d'une valeur écrite à la main (ajouté par l'élève) est refusé, sauf avec `libre: 1`.

`engine/ralenti.js` (« 🐢 Au ralenti ») rejoue n'importe quel programme ligne par ligne : la ligne qui va s'exécuter, la précédente,
les variables de chaque appel de fonction (celles qui changent sont surlignées) et ce qui s'affiche. Les étapes viennent du vrai Python
(`GOAT_PY.trace`, qui utilise `sys.settrace` dans le worker ; 800 étapes au plus). Il est proposé après les exercices `predis`, `modifie`,
`fonction` (avec l'appel testé) et les `qcm`/`saisie` exécutables que l'animation en boîtes ne sait pas jouer, et dans le bac à sable `/python/`.

## Le détecteur d'idées fausses

`engine/idees.js` liste 24 idées fausses fréquentes en Python (ce que l'élève croit, ce qui est vrai, un exemple).
Quand un élève se trompe, la mauvaise réponse est reliée à une idée fausse et l'appli l'explique tout de suite :
- **automatiquement** : `outils/idees_auto.py` rejoue le programme de chaque exercice (qcm et saisie exécutables, predis) avec des
  « mutants » qui suivent une idée fausse (range qui va jusqu'à n, listes qui commencent à 1, `b = a` qui copie la liste, elif qui
  exécute tous les cas vrais…). Si un mutant affiche exactement une mauvaise réponse, elle est reliée à cette idée. Le résultat est
  dans `parcours/idees-auto.js`. **À relancer après chaque modification de `parcours/lecons.js`** : `python3 outils/idees_auto.py`.
- **à la main** : champ `mis` d'un exercice, `{ "mauvaise option": "id" }`, pour les questions de cours.

Suivi : `S.idees[id] = [fois, dernier jour, bonnes réponses depuis]` (corrigée après 2 bonnes réponses sur un exercice lié).
`/parcours/?idee=range-fin` lance un entraînement sur cette idée. Le Bilan les montre (« 🔍 Mes idées fausses ») ; le code de suivi
les transmet (champ `i`) et l'Espace prof les regroupe dans « 🔍 Idées fausses de la classe », avec un lien et un QR code d'entraînement.

## Les classiques du DS

L'étape `classiques` (6 leçons courtes, 27 fonctions à écrire) regroupe les fonctions qui tombent souvent en évaluation :
nombres (pair, bissextile, somme des chiffres, puissance, diviseurs, premier, PGCD, factorielle), listes (minimum, indice du maximum,
appartient, occurrences, moyenne pondérée, min et max en tuple, second maximum), chaînes et dictionnaires (voyelles, inverser,
palindrome, César, compter avec un dictionnaire) et matrices et spécification (somme d'une ligne, maximum, diagonale, `assert`).
Les fonctions toutes faites (`max`, `sum`, `in`, `**`…) sont interdites quand l'exercice demande justement de les écrire.

## Évaluation blanche

Bouton « 📝 Évaluation blanche » du parcours : 16 questions (1 point) + 2 fonctions à écrire (2 points),
25 minutes, sans vies ni correction pendant l'épreuve, puis la note sur 20, le détail par étape et la correction.
Les questions ratées rejoignent la révision ; les notes apparaissent dans le bilan.

Pour donner **le même sujet à toute la classe**, l'Espace prof fabrique un lien (et un QR code) :
`/parcours/?eval=CODE&etapes=while,listes2` — même code et mêmes étapes = mêmes questions pour tout le monde.

## Code de l'Espace prof

`/prof/` demande un code d'accès (retenu ensuite sur l'appareil). Seule l'empreinte SHA-256 du code est écrite dans
`prof/index.html` (`PROF_HASH`). Pour changer de code : `echo -n "nouveaucode" | sha256sum`, coller le résultat dans
`PROF_HASH`, puis augmenter `VERSION` dans `sw.js`. C'est un simple verrou (le site n'a pas de serveur) : il arrête
les curieux, pas quelqu'un de très motivé. La page ne contient de toute façon ni corrigés ni données d'élèves.

## Cartes mentales

`cartes/` affiche une carte mentale animée par étape du parcours (`/cartes/#while`) et une vue d'ensemble des notions
(colorées quand l'élève les a commencées). Toucher une branche ouvre sa fiche, avec « Voir l'animation » quand la branche
a un `code`. « Complète la carte » vide les titres des branches et une bulle par branche : l'élève replace les étiquettes.
Le contenu est dans `cartes/cartes.js` (4 branches de 3 bulles par carte) ; les liens de la vue d'ensemble sont dans
`CARTES_LIENS`. Le code d'une branche doit être compris par le moteur animé.

## Les algorithmes

`algos/` est une page autonome (elle n'utilise pas le moteur des boîtes) avec 6 chapitres, chacun ouvrable par lien :
`#selection` et `#insertion` (barres animées, mode « Regarder » pas à pas ou « À toi », compteurs et invariant),
`#cout` (l'ordinateur compte les comparaisons pour n = 10 à 10 000), `#dicho` (recherche guidée avec g, d, m et le variant,
plus le nombre mystère), `#glouton` (rendu de monnaie, système de pièces où le glouton échoue, sac à dos comparé à la
meilleure solution) et `#knn` (nuage de points : on touche pour placer un fruit, on choisit k).
Les étapes du parcours correspondantes sont `tri`, `dicho`, `glouton` et `kppv`.

## Recherche (accueil)

`engine/recherche.js` ajoute sur l'accueil (loupe 🔎 en haut, ou `/?chercher=1`) une barre « 🔍 Chercher dans GOAT NSI » : les résultats s'affichent pendant la
frappe (sans accents ni majuscules à respecter), regroupés en Missions, Algorithmes, Parcours, Cartes mentales et Pages,
avec les mots trouvés surlignés. L'index est construit au premier usage en lisant les fichiers de l'appli (`mission.js`,
les pages variables / boucle-for / conversion, `parcours/lecons.js`, `cartes/cartes.js`) : un nouveau chapitre ou une
nouvelle leçon est trouvable sans rien faire. Ça marche hors connexion.
Un lien `/<mission>/#chap=N` ouvre directement le chapitre N d'une mission ; `/parcours/?eval` ouvre l'évaluation blanche.

## Thèmes du programme

`engine/themes.js` range le contenu selon les thèmes du programme officiel de 1ère (BO spécial n° 1 du 22 janvier 2019) :
pour chaque thème, les étapes du parcours (`units`) et les missions (`missions`) ; les thèmes pas encore traités ont `soon: true`.
L'accueil regroupe les missions par thème (avec des raccourcis en haut), le parcours affiche un bandeau de thème avant
chaque groupe d'étapes, l'Espace prof range ses liens par thème et permet de cocher un thème entier pour l'évaluation blanche.
Quand on ajoute une étape ou une mission, l'ajouter aussi dans le bon thème de ce fichier (et dans la section du thème sur l'accueil).

## Suivi de la classe (code de suivi)

Sans serveur ni compte. Sur **📊 Mon bilan**, l'élève écrit son prénom et sa classe, puis :
- **Montrer le QR code** : le professeur le scanne avec l'appareil photo de son téléphone. Le QR ouvre `/prof/#suivi=GOAT1:…`, et l'élève est ajouté au tableau (après le code d'accès si besoin) ;
- **Envoyer le code** : partage ou copie du texte `GOAT1:…` (message ENT, mail).

Dans l'**Espace prof**, section « 👥 Suivi de la classe » : on colle un ou plusieurs codes (tout un fil de messages, les codes sont repérés seuls). Le tableau montre, par élève : dernière activité (⚠ au-delà de 7 jours), leçons faites, XP, série, évaluations, notions à retravailler. Filtre par classe, tri, détail d'un élève, export CSV (tableur).

- Encodage : `engine/suivi.js` (JSON en base64url + 2 caractères de contrôle). Le contrôle repère un code mal copié, **pas** un code trafiqué.
- Le tableau est gardé sur l'appareil du professeur (`prof-suivi`). Un code est une photo de la progression le jour où il est créé : le redemander pour mettre à jour (le plus récent remplace l'ancien).

## Suivi en ligne (Supabase)

Bouton **☁️ Publier mon avancement** dans Mon bilan : la progression arrive dans l'Espace prof, sans que l'élève ait de compte.

**Mise en place (une seule fois)**
1. Créer un projet sur supabase.com, **région Europe (Paris : eu-west-3)**.
2. *SQL Editor* → coller tout `supabase/schema.sql` → *Run*.
3. *Authentication → Users → Add user* : l'e-mail et le mot de passe du professeur (cocher « Auto Confirm User »).
4. *Authentication → Sign In / Providers* : **désactiver « Allow new users to sign up »** (personne d'autre ne peut créer de compte).
5. *Project Settings → API Keys* : copier l'URL du projet et la clé **publishable** (ou « anon ») dans `engine/config.js`. Jamais la clé « secret » / « service_role ».

**Utilisation** : Espace prof → « ☁️ Suivi en ligne » → se connecter → créer une classe. Chaque classe a un code de 6 caractères ; son lien `/bilan/?classe=CODE` (ou son QR) remplit le code chez l'élève. L'élève touche « Publier » ; le prof touche « 🔄 Actualiser ».

**Sécurité** (règles dans `supabase/schema.sql`, testées) : un élève peut seulement publier, par la fonction `publier()`, avec un code de classe existant ; il ne peut rien lire. Un professeur ne voit que ses classes. 60 appareils au plus par classe. Chaque appareil d'élève a un identifiant au hasard (`suivi-jeton`) : republier met à jour sa ligne. Les données reçues sont vérifiées avant affichage.

**RGPD** : données de mineurs (prénom, classe, progression). Prévenir l'établissement (chef d'établissement, délégué à la protection des données) et informer les familles. Sans `engine/config.js` rempli, rien n'est envoyé et le bouton n'apparaît pas.

## Les données en tables

Page `/tables/` (thème « Traitement de données en tables ») : 4 chapitres accessibles par `#csv`, `#selection`, `#tri`, `#fusion`.
Lecture d'un CSV ligne par ligne (avec conversion int et lignes incohérentes signalées), requêtes de sélection et de projection
construites en direct (avec 3 défis), tri par colonne avec `key` et `reverse` (et démonstration du tri stable), jointure pas à pas.
Les chapitres vus sont gardés dans `tables-vus`. Étapes du parcours : `tables`, `requetes`, `trifus`.

## Architecture, systèmes et réseaux

La page `/archi/` a 4 chapitres :
- `#portes` : portes ET, OU, NON et XOR à manipuler, table de vérité, équivalent Python, demi-additionneur, énigmes « porte mystère » ;
- `#machine` : machine de von Neumann pas à pas (chercher, décoder, exécuter), avec mémoire, registres R0 à R3, UAL et compteur de programme. Le programme en assembleur se modifie : MOV, LDR, STR, ADD, SUB, CMP, B, BEQ, BNE, BGT, BLT, HALT ;
- `#terminal` : un faux terminal Linux avec arborescence, droits rwx, chmod et 8 missions. Rien n'est réellement modifié ;
- `#reseau` : paquets animés entre routeurs (liaison coupée, paquet perdu puis renvoyé par TCP), encapsulation dans les couches TCP/IP, protocole du bit alterné avec pertes de trames et d'accusés.

Les chapitres vus sont gardés dans `archi-vus`. Étapes du parcours : `portes`, `machine`, `systeme`, `reseau`.

## Le Web

La page `/web/` a 4 chapitres :
- `#html` : éditeur HTML et CSS avec aperçu en direct, arbre du DOM et 5 défis. L'aperçu est isolé (iframe sandbox, sans scripts) ;
- `#js` : composants graphiques et journal des événements (click, input, change, pointerenter, keydown), avec le code JavaScript surligné et un défi où l'on change la fonction exécutée au clic ;
- `#http` : requête, travail du serveur (fichier ou programme Python), réponse et affichage, étape par étape. Codes 200, 403, 404 et 500, et vue de l'espion avec ou sans HTTPS ;
- `#formulaire` : formulaire de connexion en GET ou en POST, avec ou sans HTTPS, en montrant la barre d'adresse, la requête brute, l'espion, le code serveur et l'historique.

Les chapitres vus sont gardés dans `web-vus`. Étapes du parcours : `html`, `evenements`, `http`, `formulaires`.

## Histoire de l'informatique et compléments

La page `/histoire/` a 4 chapitres : `#frise` (36 événements filtrables par période), `#ordre` (remettre 5 événements dans l'ordre),
`#qui` (retrouver l'apport d'une personne) et `#roles` (évolution des rôles du matériel et du logiciel). Les chapitres vus sont gardés dans `histoire-vus`.
Étapes du parcours : `histoire`, et `complements` (p-uplets nommés, bibliothèques et diversité des langages, encodages ISO-8859-1 et UTF-8).

## Couverture du programme (Espace prof)

`engine/programme.js` liste les contenus du programme de 1ère (BO spécial n° 1 du 22 janvier 2019) et, pour chacun, les étapes et les pages de l'appli.
L'Espace prof l'affiche dans « 📋 Couverture du programme officiel », avec la part des leçons faites par les élèves du tableau de suivi. La section s'imprime seule.

## Mon avancement (Espace prof)

La section « 📅 Mon avancement dans le programme » donne à chaque étape du parcours une date prévue (répartie par défaut de septembre
à mi-juin selon le nombre de leçons, modifiable) ; la prof coche les chapitres faits. La part faite est comparée à la courbe prévue :
l'écart est donné en semaines (en avance, dans les temps, en retard). Stockage : `localStorage["prof-avancement"]` = `{deb, fin, plan:{id:date}, fait:{id:date}}`.

## Codes du cours (`/codes/`)

- Page élève (Réviser → 💾 Codes du cours) : les programmes écrits en classe, par séance (les plus récents d'abord), colorés, avec
  **▶ Tester dans Python** (ouvre le bac à sable avec le code) et **📋 Copier** ; recherche par mot (« moyenne », « tri »…).
- Deux sources : `codes/codes.js` (codes permanents, dans le dépôt : `d`, `t`, `u`, `p: [[titre, code]]`) et les **liens de séance**.
- Lien de séance, sans serveur : dans l'éditeur de séance, partie « 4. Codes faits en classe ». Le cahier de textes ajoute
  `…/codes/#s=<séance compressée>` (deflate-raw + base64url, `codes/lien.js`), et le bouton **💾 Lien des codes** le copie.
  L'élève qui ouvre le lien garde les codes sur son appareil (`localStorage["codes-recus"]`) ; il peut les retirer.
- Accueil (Aujourd'hui) : carte **💾 Nouveaux codes du cours** pendant 7 jours après la dernière séance de codes, jusqu'à ce que l'élève ouvre la page (`codes-vu`).

## Espace prof : onglets, séances, dossier d'inspection, sauvegarde (`prof/seances.js`)

- **4 onglets** : 👥 Ma classe (suivi, idées fausses) · 🗓️ Séances · 📈 Avancement (dossier d'inspection, avancement, couverture du programme) · 🔗 Ressources (sauvegarde, évaluation blanche, liens et QR). L'onglet ouvert est retenu (`prof-onglet`).
- **Séances** (`localStorage["prof-seances"]`) : date, heure, durée, étape, contenus du programme officiel, déroulé en phases minutées
  (accroche, cours, exercices, projet, évaluation, bilan) avec des ressources de l'appli, travail à faire, « fin du chapitre ».
  **✨ Préparer la séance suivante** propose un déroulé : la prochaine étape (d'après l'avancement et les séances passées), les leçons pas encore
  données, l'idée fausse la plus fréquente de la classe en accroche, 30 min de projet pour une séance de 2 h, une évaluation blanche quand l'étape est finie.
  Chaque séance : **▶ Projeter** (plein écran, phases, minuteur, QR codes des ressources ; flèches et Échap), **🖨️ Fiche**, **📋 Cahier de textes** (texte à coller dans Pronote),
  **✅ Faite** (si « fin du chapitre », l'étape est cochée dans l'avancement), dupliquer.
- **Éditeur de séance** : 4 parties numérotées (Quand ? · Quoi ? · Déroulé · Après la séance). Durée en un toucher (55 min, 1 h, 1 h 30, 2 h, 3 h ;
  si le déroulé tombait juste, il est remis à l'échelle). Programme : choisir l'étape remplit toute seule les compétences du programme (contenus et capacités de l'étape), affichées en liste ;
  « Modifier la liste (facultatif) » ouvre les cases à cocher (contenus de l'étape, « + Autres contenus » pour le reste).
  Déroulé : modèles (cours + exos, sur l'appli, évaluation, projet), phases repliées (type, minutes avec − / +, aperçu de la consigne) qu'on déplie pour la consigne,
  les ressources et l'ordre ; ajout d'une phase par type, avec le temps qui reste. En bas, toujours visible : frise colorée du déroulé, total, **Ajuster** (remet les minutes
  à la durée de la séance), Annuler, Enregistrer (aussi Ctrl+Entrée). Fermer sans enregistrer demande confirmation.
- **Dossier d'inspection** (onglet Avancement) : nom, établissement, classes (`prof-ident`), puis un document imprimable : synthèse (avancement, part du programme faite et prévue,
  contenus traités, heures, part de projet face à l'objectif d'un quart du temps), progression par trimestre et par chapitre, couverture du programme contenu par contenu
  (traité, commencé, séance prévue, à venir), séances réalisées, projets, évaluations (séances et évaluations blanches des codes de suivi), suivi des élèves et différenciation.
  La couverture du programme affiche aussi la colonne « En classe ».
- **Capacités attendues** : `engine/programme.js` donne pour chaque contenu ses capacités attendues (champ `k`, recopiées du BO : 51 au total).
- **Notions travaillées** : `engine/notions.js` donne pour chaque étape du parcours ses notions précises, dites simplement (ex. pour « La boucle for » : range(n), parcourir une chaîne, l'accumulateur…). Une séance peut travailler jusqu'à 6 étapes ; leurs notions se cochent toutes seules dans l'éditeur, le prof décoche ce qui n'a pas été fait. Elles apparaissent dans le cahier de textes et la fiche imprimée. Les séances retiennent les notions par leur numéro (`for.3`) : ajouter les nouvelles à la fin des listes.
  Dans une séance, on coche les contenus puis les capacités travaillées (champ `k` de la séance, `"contenu.capacité"`) ; la fiche et le cahier de textes les listent.
  État de chaque capacité : travaillée (séance faite), chapitre fait (avancement), séance prévue ou à venir ; affiché dans la couverture du programme et le dossier.
- **Sauvegarde** : export d'un fichier JSON (`prof-avancement`, `prof-seances`, `prof-ident`, `prof-suivi`) et import sur un autre appareil. Rappel dans l'onglet Séances après un mois.

## Navigation : 4 onglets, un rôle chacun

- **🏠 Aujourd'hui** (`/`) : un seul gros bouton « Continuer ma leçon », puis seulement ce qui est utile aujourd'hui (Défi du jour s'il
  n'est pas fait, Révision s'il y a des erreurs, une idée fausse à corriger). La semaine, la chèvre, la loupe pour chercher.
- **🗺️ Parcours** (`/parcours/`) : le chemin des leçons et rien d'autre. Chaque étape a un bouton « ⋯ Plus » (Pourquoi, Carte, Animation).
  Les anciens boutons (sprint, duel, badges…) restent dans la page, cachés, et s'ouvrent par lien : `?go=sprint`, `?go=duel`,
  `?go=badges`, `?revision`, `?defi`, `?veille`, `?eval`, `?idee=…`, `?chevre`.
- **🎯 Réviser** (`/reviser/`) : tous les outils rangés en 3 groupes (Avant un DS, Comprendre, Jouer), puis les animations par thème.
  Les pages des outils (cartes, fiches, Python, missions…) allument cet onglet.
- **👤 Moi** (`/bilan/`) : bilan, idées fausses, erreurs, badges, chèvre, réglages, avis et envoi du suivi ; les sections se plient.

## Ergonomie sur téléphone

- **Reprendre** : le parcours et l'accueil ont un gros bouton qui ouvre directement la prochaine leçon
  (`/parcours/?reprendre`). Le parcours enregistre cette leçon dans `localStorage["parcours-next"]` pour l'accueil.
- **Le chemin, façon Duolingo** : une seule route qui ondule, des boutons en relief avec des icônes dessinées
  (doré et coché = fait, gris et cadenas = verrouillé). La prochaine leçon a un anneau (avancée de l'étape) et une bulle
  « Commencer ». Une bannière collante prend la couleur et le nom de l'étape qu'on regarde, avec un bouton **Guide**
  (pourquoi apprendre ça, carte mentale, animation, fiche). Toucher un arrêt ouvre sa fiche (titre, nombre d'exercices,
  bouton Commencer). Un coffre au milieu de chaque étape (+5 XP une fois, `S.cofm`), le boss au bout, la chèvre au bord
  du chemin. À l'ouverture, la page se place sur la prochaine leçon ; un bouton flèche y ramène. `#u-<étape>` ouvre une étape.
- **Zones de toucher** : tous les boutons et liens font au moins 44 px de haut (taille conseillée pour un doigt).
- Sur téléphone, les cartes des missions de l'accueil sont compactes (image à gauche, sans description).

## Le côté fun

- **Ma chèvre** (`engine/chevre.js`) : la mascotte est dessinée en SVG, avec 3 expressions (normale, joie, oups) et
  des accessoires sur 5 emplacements (tête, yeux, cou, oreilles, fond). Ils se débloquent avec les XP, les badges
  ou les coffres surprises. Choix gardés dans `localStorage["chevre"]`. `/parcours/?chevre` ouvre la garde-robe.
- **Réactions** : la chèvre saute de joie ou fait « oups » dans le bandeau de correction, et danse en fin de leçon.
- **Combo** : dès 3 bonnes réponses du premier coup à la suite, « Combo ×3 🔥 », un son qui monte et +1 XP par
  réponse (10 au plus par leçon).
- **Coffre surprise** : la première fois qu'une étape est entièrement terminée. Il donne un accessoire rare,
  un joker de série ou des XP.
- **Sprint 60 s** : questions rapides (QCM, saisie, trous, bug) des leçons déjà faites ; record dans `S.sprintBest`.
- **Défie un copain** : 8 questions tirées d'un code. Le lien
  `/parcours/?duel=CODE&u=var-3.for-1&sc=6&t=72&de=Prénom` redonne exactement les mêmes questions à l'autre
  élève, qui voit le score à battre. Partage par lien ou QR code, sans serveur.
- **Ta semaine** : 7 ronds sous la chèvre, 🔥 jour avec une leçon, ❄️ jour sauvé par un joker (`S.jours`, `S.gelJours`).
- **Vibrations** (Android) avec les sons ; coupées avec le son ou les animations réduites.
- **Continuer** : on peut toucher n'importe où sur le bandeau de correction.
- Après une leçon, la chèvre « arrive » sur la prochaine leçon du chemin.

## Le parcours en jeu : boss, rangs, quêtes

Tout est dans `engine/jeu.js` (partagé par Parcours, Aujourd'hui et Moi) ; l'état reste dans la progression de l'appareil.

- **Boss de fin d'étape** : au bout de chaque étape, un monstre du thème (🐛 le Bug pour la programmation, 🐉 le Dragon des tiroirs, 🤖 le Robot binaire, 🐙 la Pieuvre du tri…). Il s'ouvre quand toutes les leçons de l'étape sont faites. Il a 8 points de vie : chaque bonne réponse lui en retire un, chaque erreur le soigne d'un point. 3 vies, questions tirées de toute l'étape. +25 XP la première victoire, +10 ensuite ; badges « Chasseur de boss » et « Terreur des monstres ».
- **Rangs** : de 🍼 Chevreau (0 XP) à 👑 GOAT (2 600 XP), 9 rangs. Une fête à chaque nouveau rang ; la barre vers le rang suivant est sur le chemin, l'écran de fin et l'onglet Moi.
- **Quêtes du jour** : 3 petites missions par jour (2 leçons, 30 XP, une leçon sans faute, un combo ×5, un sprint, un boss…), les mêmes pour tous les élèves un même jour. +10 XP par quête, un coffre surprise pour les 3. Visibles sur Aujourd'hui et en haut du chemin.

## Pour donner envie de revenir

- **Joker de série ❄️** (parcours) : un joker gagné tous les 7 jours d'affilée (2 au plus). Un jour raté est couvert par un joker et la série continue (`S.gel`). `S.act` garde le vrai dernier jour d'activité (utilisé par le suivi).
- **Invitation à installer l'appli** (`engine/commun.js`) : sur l'accueil et le parcours, après une première leçon, pas plus d'une fois tous les 10 jours. Bouton « Installer » sur Android ; geste expliqué sur iPhone.
- **🐍 Bac à sable Python** (`/python/`) : écrire et lancer du Python (Brython, hors connexion), réponses aux `input()`, exemples, programmes gardés sur l'appareil (`bac-sable`), lien de partage `#code=`, bouton « En boîtes » vers l'animation.
- **📄 Fiches de révision** (`/fiches/`, `/fiches/#tri` pour une seule étape) : l'essentiel (cartes mentales), un mini-quiz corrigé et les erreurs de l'élève ; impression ou PDF.
- **🎯 Veille de DS** (parcours, ou lien `/parcours/?veille=tri,dicho` donné par l'Espace prof) : 15 questions sur les étapes choisies, les erreurs d'abord, 5 vies ; à la fin, les étapes à revoir.
- **💬 Sondage** (Mon bilan, `#avis`) : une note, ce qui ferait revenir, ce qui agace, ce qui manque. Gardé dans `avis`, envoyé avec le code de suivi ; l'Espace prof affiche les avis de la classe sous le tableau.
