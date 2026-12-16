// GOAT NSI · « Pourquoi apprendre ça ? » : l'objectif de chaque notion et des cas concrets.
// Utilisation dans une page : <script src="/engine/pourquoi.js" data-notion="for"></script>
// (le bloc s'insère tout seul juste avant la leçon, id="lesson").
// Le parcours utilise window.GOAT_POURQUOI.html(clé) pour l'afficher dans une fenêtre.
(function () {
"use strict";
const N = {
  variables: {
    titre: "Les variables",
    objectif: "Garder une information en mémoire pour s'en resservir plus tard : un score, un nom, un prix. Sans variable, un programme oublie tout d'une ligne à l'autre.",
    savoir: ["ranger une valeur dans une variable et la modifier", "calculer à partir des valeurs rangées", "reconnaître les types int, float, str et bool"],
    cas: [
      { e: "🎮", t: "Jeu vidéo", d: "Les points de vie et le score du joueur changent à chaque instant.", code: "pv = 100\npv = pv - 15   # touché !" },
      { e: "🛒", t: "Panier en ligne", d: "Le total à payer est recalculé à chaque article ajouté.", code: "total = 0\ntotal = total + 12.5" },
      { e: "📱", t: "Profil d'une appli", d: "Un pseudo (texte), un âge (entier), abonné ou pas (booléen).", code: "pseudo = \"lina_06\"\nabonne = True" },
      { e: "🌡️", t: "Conversion", d: "Passer des degrés Celsius aux degrés Fahrenheit.", code: "c = 20\nf = c * 9 / 5 + 32   # 68.0" }
    ]
  },
  for: {
    titre: "La boucle for",
    objectif: "Répéter une action sans recopier le code : pour chaque élément d'une liste, ou un nombre de fois précis. Le même programme traite alors 3 ou 3 millions de données.",
    savoir: ["parcourir une liste ou un texte élément par élément", "répéter n fois avec range", "calculer un total ou compter avec un accumulateur"],
    cas: [
      { e: "📊", t: "Moyenne de la classe", d: "On additionne toutes les notes, une par une.", code: "total = 0\nfor note in notes:\n    total = total + note" },
      { e: "🔐", t: "Mot de passe", d: "On vérifie chaque caractère : y a-t-il au moins un chiffre ?", code: "chiffres = 0\nfor c in mdp:\n    if c in \"0123456789\":\n        chiffres = chiffres + 1" },
      { e: "🖼️", t: "Filtre photo", d: "Une photo contient des millions de pixels : une boucle les modifie un par un.", code: "for pixel in image:\n    assombrir(pixel)" },
      { e: "⏱️", t: "Compte à rebours", d: "Décompter de 10 à 1 avant un départ.", code: "for i in range(10, 0, -1):\n    print(i)" }
    ]
  },
  if: {
    titre: "Les conditions",
    objectif: "Faire prendre des décisions au programme : il agit différemment selon la situation. Sans condition, un programme ferait toujours exactement la même chose.",
    savoir: ["tester une situation avec ==, !=, <, >=…", "choisir entre plusieurs cas avec elif et else", "combiner des tests avec and, or et not"],
    cas: [
      { e: "🔑", t: "Connexion", d: "Le mot de passe est-il correct ?", code: "if mdp == \"secret\":\n    print(\"Bienvenue\")\nelse:\n    print(\"Accès refusé\")" },
      { e: "🎮", t: "Fin de partie", d: "Quand les points de vie tombent à zéro, c'est perdu.", code: "if pv <= 0:\n    print(\"Game over\")" },
      { e: "🎫", t: "Tarif de cinéma", d: "Le prix dépend de l'âge.", code: "if age < 14:\n    prix = 5\nelif age < 26:\n    prix = 7\nelse:\n    prix = 10" },
      { e: "🌧️", t: "Appli météo", d: "Un conseil seulement s'il pleut et qu'il fait froid.", code: "if pluie and temp < 10:\n    print(\"Prends un manteau\")" }
    ]
  },
  listes: {
    titre: "Les listes",
    objectif: "Ranger plusieurs valeurs dans une seule variable, dans un ordre précis, et pouvoir en ajouter ou en retirer. Indispensable dès qu'on manipule une collection : playlist, notes, messages.",
    savoir: ["lire un élément grâce à son indice (on compte à partir de 0)", "ajouter avec append et retirer avec pop", "parcourir avec for et compter avec len"],
    cas: [
      { e: "🎵", t: "Playlist", d: "Les morceaux sont joués dans l'ordre ; on peut en ajouter.", code: "playlist = [\"Intro\", \"Hymne\", \"Final\"]\nplaylist.append(\"Bonus\")" },
      { e: "💬", t: "Conversation", d: "Les messages sont rangés du plus ancien au plus récent.", code: "dernier = messages[len(messages) - 1]" },
      { e: "📈", t: "Capteur", d: "Une température relevée chaque heure : quelle est la plus haute ?", code: "temp = [12, 15, 19, 17]\nprint(max(temp))   # 19" },
      { e: "🛒", t: "Liste de courses", d: "On ajoute des articles, on retire le dernier acheté.", code: "courses = [\"pain\", \"lait\"]\ncourses.pop()" }
    ]
  },
  tuples: {
    titre: "Les tuples",
    objectif: "Regrouper quelques valeurs qui vont ensemble et ne doivent pas changer : une position, une date, une couleur. Le tuple protège ces données d'une modification par erreur.",
    savoir: ["créer un tuple et lire ses éléments", "déballer un tuple : x, y = pos", "renvoyer plusieurs valeurs et échanger a, b = b, a"],
    cas: [
      { e: "📍", t: "GPS", d: "Une position, c'est toujours une latitude et une longitude.", code: "paris = (48.85, 2.35)\nlat, lon = paris" },
      { e: "🎨", t: "Couleur", d: "Une couleur d'écran : rouge, vert, bleu (de 0 à 255).", code: "violet = (90, 46, 224)" },
      { e: "📅", t: "Date", d: "Jour, mois, année : un bloc qui ne bouge pas.", code: "naissance = (14, 12, 2008)" },
      { e: "🕹️", t: "Position dans un jeu", d: "On récupère les deux coordonnées d'un coup.", code: "x, y = joueur" }
    ]
  },
  dico: {
    titre: "Les dictionnaires",
    objectif: "Retrouver une valeur grâce à un nom (une clé) plutôt qu'à un numéro, comme dans un répertoire. C'est la façon la plus courante de décrire un objet avec ses caractéristiques.",
    savoir: ["créer un dictionnaire et lire une valeur avec sa clé", "ajouter ou modifier une entrée", "tester une clé avec in et tout parcourir avec items()"],
    cas: [
      { e: "📇", t: "Répertoire", d: "On cherche un numéro grâce au prénom.", code: "tel = {\"Lina\": \"06 12 34 56 78\"}\nprint(tel[\"Lina\"])" },
      { e: "🎒", t: "Inventaire de jeu", d: "Chaque objet du sac avec sa quantité.", code: "sac = {\"potion\": 3, \"clé\": 1}\nsac[\"potion\"] = sac[\"potion\"] - 1" },
      { e: "🌐", t: "Données d'une appli", d: "Les applis s'échangent des fiches clé : valeur (le format JSON).", code: "profil = {\"pseudo\": \"lina\", \"abonnes\": 120}" },
      { e: "🔤", t: "Compter les lettres", d: "Combien de fois chaque lettre apparaît dans un texte ?", code: "compte = {}\nfor l in texte:\n    if l in compte:\n        compte[l] = compte[l] + 1\n    else:\n        compte[l] = 1" }
    ]
  },
  fonctions: {
    titre: "Les fonctions",
    objectif: "Donner un nom à un morceau de code pour le réutiliser autant de fois qu'on veut, avec des valeurs différentes. On découpe ainsi un gros problème en petites tâches faciles à tester.",
    savoir: ["définir une fonction avec def et des paramètres", "renvoyer un résultat avec return", "comprendre que les variables d'une fonction sont locales"],
    cas: [
      { e: "🧮", t: "Prix TTC", d: "Un même calcul, appelé pour chaque article.", code: "def prix_ttc(ht):\n    return ht * 1.2" },
      { e: "🎮", t: "Soigner un personnage", d: "Les points de vie remontent, sans dépasser 100.", code: "def soigner(pv, bonus):\n    return min(pv + bonus, 100)" },
      { e: "✅", t: "Formulaire", d: "Vérifier qu'une adresse e-mail contient un @.", code: "def email_valide(e):\n    return \"@\" in e" },
      { e: "🛠️", t: "Corriger une seule fois", d: "Une fonction appelée 1 000 fois : en cas de bug, on la corrige à un seul endroit.", code: "for article in panier:\n    print(prix_ttc(article))" }
    ]
  },
  while: {
    titre: "La boucle while",
    objectif: "Répéter tant qu'une condition est vraie, quand on ne sait pas à l'avance combien de tours il faudra : attendre une bonne réponse, chercher jusqu'à trouver, simuler jusqu'à un seuil.",
    savoir: ["écrire une boucle while qui s'arrête", "repérer et corriger une boucle infinie", "choisir entre for et while"],
    cas: [
      { e: "🔑", t: "Code PIN", d: "On redemande le code tant qu'il est faux, avec 3 essais au plus.", code: "essais = 0\nwhile essais < 3 and code != bon:\n    essais = essais + 1" },
      { e: "💰", t: "Épargne", d: "Combien d'années pour doubler son argent ?", code: "while capital < 2 * depart:\n    capital = capital * 1.05\n    annees = annees + 1" },
      { e: "🎮", t: "Boucle de jeu", d: "Le jeu tourne tant que le joueur a des vies.", code: "while vies > 0:\n    jouer_un_tour()" },
      { e: "🔍", t: "Recherche", d: "Avancer dans une liste jusqu'à trouver ce qu'on cherche.", code: "i = 0\nwhile i < len(l) and l[i] != x:\n    i = i + 1" }
    ]
  },
  listes2: {
    titre: "Compréhension et tableaux",
    objectif: "Fabriquer une liste en une ligne (en transformant ou en filtrant une autre), et ranger des données en lignes et colonnes : une grille, une image, un tableau de notes.",
    savoir: ["écrire une liste en compréhension, avec ou sans filtre", "lire et modifier une case t[ligne][colonne]", "parcourir un tableau avec deux boucles"],
    cas: [
      { e: "🧹", t: "Nettoyer des données", d: "Garder seulement les mesures valides d'un capteur.", code: "ok = [m for m in mesures if m >= 0]" },
      { e: "♟️", t: "Plateau de jeu", d: "Un morpion ou des échecs : une grille de cases.", code: "plateau = [[\" \"] * 3 for i in range(3)]\nplateau[1][1] = \"X\"" },
      { e: "🖼️", t: "Image", d: "Une image est un tableau de pixels : lignes et colonnes.", code: "pixel = image[y][x]" },
      { e: "📊", t: "Tableur", d: "Un tableau de notes : une ligne par élève.", code: "moyennes = [sum(l) / len(l) for l in notes]" }
    ]
  },
  fonc2: {
    titre: "Spécifier et tester",
    objectif: "Écrire le contrat d'une fonction (ce qu'elle attend, ce qu'elle renvoie) et vérifier qu'elle marche avec des tests. C'est ce que font tous les développeurs pour éviter les bugs.",
    savoir: ["écrire une docstring avec les préconditions", "tester une fonction avec assert", "choisir des tests qui couvrent tous les cas"],
    cas: [
      { e: "🧪", t: "Tests automatiques", d: "Chaque modification du code relance les tests : un bug est repéré tout de suite.", code: "assert moyenne([10, 20]) == 15" },
      { e: "📖", t: "Documentation", d: "Une autre personne peut utiliser ta fonction sans lire son code.", code: "def tva(prix):\n    \"\"\"prix : nombre positif. Renvoie le prix TTC.\"\"\"" },
      { e: "🚀", t: "Fusée Ariane 5", d: "En 1996, un nombre trop grand pour sa variable a fait exploser la fusée : une précondition non vérifiée.", code: "assert vitesse < 32768" },
      { e: "🏦", t: "Banque", d: "On vérifie qu'un virement est possible avant de le faire.", code: "assert montant > 0 and montant <= solde" }
    ]
  },
  tri: {
    titre: "Trier un tableau",
    objectif: "Ranger des données dans l'ordre, et comprendre ce que coûte un tri : deux méthodes à savoir écrire (sélection, insertion) et la preuve qu'elles marchent (l'invariant).",
    savoir: ["dérouler et écrire le tri par sélection et le tri par insertion", "énoncer l'invariant qui prouve qu'un tri est correct", "expliquer pourquoi le coût est quadratique (n²)"],
    cas: [
      { e: "🏆", t: "Classement", d: "Afficher les meilleurs scores d'un jeu, du plus grand au plus petit.", code: "scores.sort(reverse=True)\nprint(scores[:3])" },
      { e: "🛒", t: "Site marchand", d: "Trier les articles du moins cher au plus cher.", code: "articles.sort(key=lambda a: a[\"prix\"])" },
      { e: "📇", t: "Annuaire", d: "Ranger les noms par ordre alphabétique pour retrouver quelqu'un vite.", code: "noms = sorted(noms)" },
      { e: "🔎", t: "Avant de chercher", d: "Un tableau trié permet la recherche dichotomique, beaucoup plus rapide.", code: "t.sort()\ni = dicho(t, x)" }
    ]
  },
  dicho: {
    titre: "Recherche dichotomique",
    objectif: "Chercher dans un tableau trié en coupant la zone en deux à chaque étape : 20 étapes suffisent pour un million de valeurs. Et prouver que la boucle s'arrête (le variant).",
    savoir: ["dérouler une recherche dichotomique (g, d, m)", "écrire la fonction de recherche dichotomique", "utiliser un variant pour prouver la terminaison"],
    cas: [
      { e: "🎲", t: "Nombre mystère", d: "Deviner un nombre entre 1 et 100 en 7 questions au plus (« plus grand ? »).", code: "m = (g + d) // 2\nif m < secret:\n    g = m + 1" },
      { e: "📖", t: "Dictionnaire papier", d: "On ouvre au milieu, puis on garde la bonne moitié.", code: "if mot < page_milieu:\n    d = m - 1" },
      { e: "🐞", t: "Trouver un bug", d: "git bisect cherche par dichotomie la version qui a cassé un programme.", code: "git bisect start" },
      { e: "🗄️", t: "Bases de données", d: "Les index triés permettent de retrouver une ligne parmi des millions.", code: "SELECT * FROM eleves WHERE nom = 'Lina'" }
    ]
  },
  glouton: {
    titre: "Algorithmes gloutons",
    objectif: "Résoudre vite un problème d'optimisation en faisant, à chaque étape, le choix qui paraît le meilleur. Rapide, souvent bon… mais pas toujours optimal.",
    savoir: ["rendre la monnaie avec un algorithme glouton", "résoudre le sac à dos avec le rapport valeur / masse", "trouver un exemple où le glouton n'est pas optimal"],
    cas: [
      { e: "🪙", t: "Caisse automatique", d: "Rendre la monnaie avec le moins de pièces possible.", code: "for p in [200, 100, 50, 20, 10, 5, 2, 1]:\n    while reste >= p:\n        reste = reste - p" },
      { e: "🎒", t: "Sac de randonnée", d: "Emporter le plus utile sans dépasser 10 kg.", code: "objets.sort(key=rapport, reverse=True)" },
      { e: "📅", t: "Planning", d: "Placer le plus de rendez-vous possible dans une journée.", code: "rdv.sort(key=heure_de_fin)" },
      { e: "🗺️", t: "GPS", d: "L'algorithme de Dijkstra choisit à chaque étape la ville la plus proche.", code: "ville = la_plus_proche(a_visiter)" }
    ]
  },
  kppv: {
    titre: "Les k plus proches voisins",
    objectif: "Prédire la catégorie d'une nouvelle donnée en regardant les exemples connus qui lui ressemblent le plus : une première idée de l'apprentissage automatique (l'intelligence artificielle).",
    savoir: ["calculer une distance entre deux points", "trouver les k plus proches voisins et faire voter leur classe", "expliquer l'effet du choix de k"],
    cas: [
      { e: "🎬", t: "Recommandations", d: "Te proposer les films aimés par les spectateurs qui ont les mêmes goûts que toi.", code: "voisins = k_plus_proches(moi, spectateurs, 5)" },
      { e: "🌸", t: "Reconnaître une fleur", d: "Deviner l'espèce d'un iris d'après la longueur et la largeur de ses pétales.", code: "espece = kppv(iris, (4.5, 1.5), 3)" },
      { e: "✉️", t: "Anti-spam", d: "Un message qui ressemble aux spams connus est classé comme spam.", code: "if majoritaire(voisins) == \"spam\":" },
      { e: "🩺", t: "Aide au diagnostic", d: "Comparer un cas à des cas déjà connus et proches.", code: "classe = majoritaire([v[2] for v in voisins])" }
    ]
  },
  tables: {
    titre: "Lire une table de données",
    objectif: "Charger les données d'un fichier (un tableur, un export de l'ENT, des données ouvertes) dans un programme, pour les exploiter ensuite avec Python.",
    savoir: ["reconnaître enregistrements et descripteurs", "lire un fichier CSV et découper ses lignes", "construire une liste de dictionnaires, en convertissant les nombres"],
    cas: [
      { e: "📒", t: "Export de Pronote ou de l'ENT", d: "Les notes d'une classe s'exportent en CSV : un programme peut les lire.", code: "table = list(csv.DictReader(f, delimiter=\";\"))" },
      { e: "🏛️", t: "Données ouvertes", d: "data.gouv.fr publie des milliers de tables CSV : villes, transports, météo…", code: "villes = charger(\"communes.csv\")" },
      { e: "⚽", t: "Statistiques sportives", d: "Les résultats d'un championnat, ligne par ligne.", code: "match = {\"dom\": \"PSG\", \"buts\": 3}" },
      { e: "🎮", t: "Sauvegarde de jeu", d: "Les scores des joueurs gardés dans un fichier texte.", code: "nom, score = ligne.split(\";\")" }
    ]
  },
  requetes: {
    titre: "Rechercher dans une table",
    objectif: "Répondre à des questions sur des données : qui ? combien ? quelle moyenne ? C'est ce que font les moteurs de recherche, les sites marchands et les bases de données.",
    savoir: ["sélectionner les lignes qui vérifient une condition", "projeter une colonne et calculer (total, moyenne, maximum)", "contrôler que les données sont valides"],
    cas: [
      { e: "🛒", t: "Filtrer un site marchand", d: "Les produits à moins de 30 € en taille M.", code: "[p for p in produits if p[\"prix\"] < 30]" },
      { e: "🏫", t: "Conseil de classe", d: "La moyenne de la classe et les élèves en difficulté.", code: "moyenne([e[\"note\"] for e in table])" },
      { e: "🌦️", t: "Météo", d: "Les jours de plus de 30 °C de l'été.", code: "[j for j in releves if j[\"temp\"] > 30]" },
      { e: "🧹", t: "Nettoyer des données", d: "Repérer une température de 500 °C : une erreur de saisie.", code: "if not -50 <= t <= 60:" }
    ]
  },
  trifus: {
    titre: "Trier et fusionner des tables",
    objectif: "Classer des données selon un critère et rassembler les informations de plusieurs tables : la base des classements, des tableaux de bord et des bases de données.",
    savoir: ["trier une table selon une colonne avec sorted et key", "fusionner deux tables bout à bout", "faire une jointure sur une colonne commune"],
    cas: [
      { e: "🏆", t: "Classement", d: "Du meilleur au moins bon score.", code: "sorted(joueurs, key=score, reverse=True)" },
      { e: "🛍️", t: "Trier par prix", d: "Le bouton « prix croissant » d'un site marchand.", code: "sorted(produits, key=lambda p: p[\"prix\"])" },
      { e: "🔗", t: "Croiser deux fichiers", d: "La liste des élèves d'un côté, les notes de l'autre.", code: "jointure(eleves, notes)" },
      { e: "🗄️", t: "Bases de données", d: "En Terminale, SQL fait des jointures sur des millions de lignes.", code: "SELECT … FROM eleves JOIN notes …" }
    ]
  },
  repr: {
    titre: "Représenter les données",
    objectif: "Comprendre comment l'ordinateur range les nombres négatifs, les nombres à virgule, les booléens et le texte avec seulement des 0 et des 1, et pourquoi cela crée des surprises.",
    savoir: ["écrire un entier négatif en complément à 2", "expliquer pourquoi 0.1 + 0.2 != 0.3", "utiliser ord et chr, et connaître ASCII et Unicode"],
    cas: [
      { e: "🌡️", t: "Températures négatives", d: "Un capteur stocke -12 °C sur un octet, en complément à 2.", code: "# -12 → 11110100" },
      { e: "💶", t: "Calculs d'argent", d: "Les banques comptent en centimes (entiers) pour éviter les erreurs des flottants.", code: "prix = 1999   # 19,99 €" },
      { e: "😀", t: "Emojis", d: "Chaque emoji a un numéro Unicode, enregistré sur plusieurs octets.", code: "ord(\"😀\")   # 128512" },
      { e: "🔐", t: "Chiffre de César", d: "Décaler les lettres avec leurs codes pour coder un message.", code: "chr(ord(\"a\") + 3)   # 'd'" }
    ]
  },
  portes: {
    titre: "Portes logiques",
    objectif: "Comprendre comment, avec seulement des 0 et des 1 et quelques portes ET, OU, NON, on fabrique des circuits qui calculent : c'est la brique de base de tous les processeurs.",
    savoir: ["dresser la table de vérité d'une expression booléenne", "reconnaître les portes ET, OU, NON, XOR", "expliquer comment un circuit additionne deux bits"],
    cas: [
      { e: "🧮", t: "Le processeur", d: "Des milliards de transistors forment des portes, qui forment des additionneurs.", code: "s = a ^ b ; r = a & b" },
      { e: "🚨", t: "Une alarme", d: "Elle sonne si la porte est ouverte ET que l'alarme est activée.", code: "sonne = ouverte and active" },
      { e: "🎮", t: "Un jeu vidéo", d: "Le joueur saute si on appuie sur A OU sur Espace.", code: "saut = touche_a or espace" },
      { e: "💡", t: "Va-et-vient", d: "Deux interrupteurs pour une lampe : c'est un XOR.", code: "lampe = inter1 ^ inter2" }
    ]
  },
  machine: {
    titre: "La machine de von Neumann",
    objectif: "Savoir ce qui se passe vraiment dans l'ordinateur quand un programme s'exécute : la mémoire, le processeur et le cycle chercher-décoder-exécuter, répété des milliards de fois par seconde.",
    savoir: ["distinguer le rôle de l'UAL, de l'unité de commande, de la mémoire et des entrées-sorties", "dérouler un petit programme en assembleur", "expliquer pourquoi les processeurs ont plusieurs cœurs"],
    cas: [
      { e: "📱", t: "Ton téléphone", d: "Un processeur ARM à 8 cœurs, des milliards d'instructions par seconde.", code: "ADD R0, R0, #1" },
      { e: "🛒", t: "Choisir un ordinateur", d: "Fréquence en GHz, nombre de cœurs, mémoire vive : tu sauras lire la fiche.", code: "# 3,2 GHz · 8 cœurs · 16 Go" },
      { e: "🎮", t: "Consoles", d: "Un jeu est compilé en langage machine pour le processeur de la console.", code: "# Python → instructions machine" },
      { e: "🕹️", t: "Émulateurs", d: "Un programme qui imite un vieux processeur, instruction par instruction.", code: "while True: chercher(); decoder(); executer()" }
    ]
  },
  systeme: {
    titre: "Système et terminal",
    objectif: "Utiliser un ordinateur comme les informaticiens : se déplacer dans les fichiers, les créer, les déplacer, et protéger ses données avec les droits.",
    savoir: ["expliquer le rôle d'un système d'exploitation", "utiliser pwd, ls, cd, mkdir, cp, mv, rm, cat", "lire et modifier des droits avec ls -l et chmod"],
    cas: [
      { e: "🌐", t: "Les serveurs du Web", d: "Presque tous tournent sous Linux, administrés au terminal.", code: "ssh admin@serveur" },
      { e: "🔒", t: "Protéger ses fichiers", d: "Que personne d'autre ne puisse lire tes notes.", code: "chmod o-r notes.txt" },
      { e: "🤖", t: "Automatiser", d: "Un script range 500 photos en une seconde.", code: "mv *.jpg photos/" },
      { e: "🍓", t: "Raspberry Pi", d: "Un petit ordinateur Linux pour des projets de robotique.", code: "python3 robot.py" }
    ]
  },
  reseau: {
    titre: "Les réseaux",
    objectif: "Comprendre comment un message traverse Internet : découpé en paquets, guidé par des adresses IP, transporté par des protocoles qui réparent les pertes.",
    savoir: ["expliquer le rôle des paquets, des routeurs, des adresses IP et du DNS", "décrire l'encapsulation dans les couches TCP/IP", "dérouler le protocole du bit alterné avec des pertes"],
    cas: [
      { e: "📺", t: "Streaming", d: "Une vidéo arrive en milliers de paquets, remis dans l'ordre.", code: "# paquets n°1, n°2, n°3…" },
      { e: "🎮", t: "Jeu en ligne", d: "Le ping mesure le temps d'aller-retour vers le serveur.", code: "ping serveur.jeu.fr" },
      { e: "🏠", t: "Ta box", d: "Elle donne une adresse 192.168.1.x à chaque appareil de la maison.", code: "192.168.1.0/24" },
      { e: "🔎", t: "Taper une adresse", d: "Le DNS traduit le nom du site en adresse IP.", code: "goat-nsi.vercel.app → 76.76.21.21" }
    ]
  },
  html: {
    titre: "HTML et CSS",
    objectif: "Savoir comment est faite une page web : le contenu et la structure en HTML, la présentation en CSS. De quoi créer ton propre site.",
    savoir: ["écrire une page avec titres, paragraphes, liens, images et listes", "mettre en forme avec des sélecteurs et des propriétés CSS", "voir la page comme un arbre d'éléments"],
    cas: [
      { e: "🎨", t: "Ton site perso", d: "Un portfolio ou la page de ton club, publiée gratuitement.", code: "<h1>Club NSI</h1>" },
      { e: "🌙", t: "Le mode sombre", d: "Un autre fichier CSS, et tout le site change d'apparence.", code: "body { background: #111; }" },
      { e: "📧", t: "Les e-mails", d: "Les newsletters sont écrites en HTML.", code: "<a href=\"…\">Se désabonner</a>" },
      { e: "♿", t: "Accessibilité", d: "Un texte alt bien écrit permet aux aveugles de « voir » l'image.", code: "<img alt=\"Un chat roux\">" }
    ]
  },
  evenements: {
    titre: "Interagir : les événements",
    objectif: "Rendre une page vivante : réagir aux clics, aux saisies, aux mouvements, sans attendre le serveur. C'est ainsi que fonctionnent les applis web, comme GOAT NSI.",
    savoir: ["reconnaître les composants graphiques d'une page", "associer une fonction à un événement avec addEventListener", "modifier le texte et le style d'un élément"],
    cas: [
      { e: "🐐", t: "Cette appli", d: "Chaque bouton de GOAT NSI déclenche une fonction JavaScript.", code: "bouton.addEventListener(\"click\", valider)" },
      { e: "🎮", t: "Jeux dans le navigateur", d: "Les touches du clavier font bouger le personnage.", code: "addEventListener(\"keydown\", bouger)" },
      { e: "🔎", t: "Recherche instantanée", d: "Les résultats changent à chaque lettre tapée.", code: "champ.addEventListener(\"input\", chercher)" },
      { e: "🌙", t: "Bouton mode sombre", d: "Un clic ajoute une classe, le CSS fait le reste.", code: "body.classList.toggle(\"sombre\")" }
    ]
  },
  http: {
    titre: "Client, serveur, HTTP",
    objectif: "Comprendre ce qui se passe entre le moment où tu tapes une adresse et celui où la page s'affiche, et pourquoi le cadenas HTTPS protège tes données.",
    savoir: ["distinguer ce qui s'exécute sur le client et sur le serveur", "lire une requête et une réponse HTTP, et ses codes (200, 404…)", "expliquer quand et pourquoi la transmission est chiffrée"],
    cas: [
      { e: "🚫", t: "Erreur 404", d: "Tu sais maintenant ce que veut dire cette page !", code: "HTTP/1.1 404 Not Found" },
      { e: "☕", t: "Wi-Fi du café", d: "Grâce à HTTPS, les autres clients ne lisent pas tes messages.", code: "https://" },
      { e: "🍪", t: "Les cookies", d: "Ce qui te garde connecté d'une page à l'autre.", code: "Set-Cookie: session=…" },
      { e: "🛠️", t: "Outils de développement", d: "F12 dans le navigateur montre toutes les requêtes d'une page.", code: "GET /style.css 200" }
    ]
  },
  formulaires: {
    titre: "Formulaires : GET et POST",
    objectif: "Envoyer des données à un serveur : connexion, inscription, recherche. Et savoir les envoyer sans les exposer.",
    savoir: ["analyser le code d'un formulaire (action, method, name)", "distinguer l'envoi de paramètres par GET et par POST", "lire des paramètres et les convertir en Python côté serveur"],
    cas: [
      { e: "🔍", t: "Moteur de recherche", d: "Ta recherche est un paramètre GET dans l'URL.", code: "/search?q=goat+nsi" },
      { e: "🔐", t: "Se connecter", d: "Mot de passe envoyé en POST, et en HTTPS.", code: "<form method=\"post\">" },
      { e: "🛒", t: "Filtres d'un site marchand", d: "Taille, prix, couleur : des paramètres partageables.", code: "?taille=M&prix_max=30" },
      { e: "🛡️", t: "Sécurité", d: "Un serveur vérifie toujours ce qu'il reçoit.", code: "age = int(params[\"age\"])" }
    ]
  },
  classiques: {
    titre: "Les classiques du DS",
    objectif: "Les fonctions qu'on te demande d'écrire encore et encore : chercher un minimum, compter, faire une moyenne, renvoyer un p-uplet, parcourir un tableau à deux dimensions, vérifier une précondition. Une fois les réflexes pris, chaque nouvel exercice ressemble à un ancien.",
    savoir: ["chercher un extremum, une occurrence, calculer une moyenne (pondérée)", "renvoyer un p-uplet et parcourir un tableau t[i][j]", "vérifier une précondition avec assert et choisir de bons tests"],
    cas: [
      { e: "📊", t: "Pronote", d: "Ta moyenne pondérée, calculée à chaque nouvelle note.", code: "moyenne_ponderee(notes, coefs)" },
      { e: "🔐", t: "Messages codés", d: "Le chiffrement de César, l'ancêtre des codes secrets.", code: "cesar(\"salut\", 3)" },
      { e: "📅", t: "Calendrier", d: "Ton téléphone sait si février a 28 ou 29 jours.", code: "est_bissextile(2028)" },
      { e: "🎮", t: "Jeux de plateau", d: "Une grille de morpion ou de démineur, c'est un tableau t[i][j].", code: "t[1][1] == \"X\"" }
    ]
  },
  complements: {
    titre: "Compléments du programme",
    objectif: "Trois outils qui servent partout : nommer les valeurs d'un p-uplet, réutiliser le code des autres grâce aux bibliothèques, et comprendre pourquoi un texte s'affiche parfois avec des « Ã© ».",
    savoir: ["représenter un p-uplet nommé par un dictionnaire", "importer un module et lire sa documentation", "distinguer ASCII, ISO-8859-1 et UTF-8"],
    cas: [
      { e: "🗺️", t: "Coordonnées GPS", d: "Un point avec une latitude et une longitude nommées.", code: "{\"lat\": 48.85, \"lon\": 2.35}" },
      { e: "🎲", t: "Un jeu de dés", d: "Le hasard en une ligne grâce au module random.", code: "randint(1, 6)" },
      { e: "📧", t: "E-mail illisible", d: "« FÃ©licitations » : un problème d'encodage.", code: "texte.decode(\"utf-8\")" },
      { e: "📚", t: "Projets", d: "Des milliers de bibliothèques : images, son, IA, jeux…", code: "import pygame" }
    ]
  },
  histoire: {
    titre: "Histoire de l'informatique",
    objectif: "Situer dans le temps les grandes inventions et les personnes qui les ont faites, et comprendre comment le logiciel a pris le pas sur le matériel.",
    savoir: ["situer les principaux événements et leurs protagonistes", "expliquer l'apport de Turing, de von Neumann, de Berners-Lee", "décrire l'évolution des rôles du matériel et du logiciel"],
    cas: [
      { e: "🎬", t: "Culture", d: "Imitation Game (Turing), Les Figures de l'ombre (les calculatrices de la NASA).", code: "# 1936 · 1945 · 1969" },
      { e: "👩‍💻", t: "Des pionnières", d: "Ada Lovelace, Grace Hopper, Margaret Hamilton : l'informatique s'est aussi faite avec des femmes.", code: "# 1843 · 1952 · 1969" },
      { e: "🇫🇷", t: "Des Français", d: "Pascal, Jacquard, Pouzin, Gernelle, Dreyfus : des inventions françaises.", code: "# 1642 · 1801 · 1972 · 1973" },
      { e: "🔮", t: "Comprendre l'avenir", d: "La loi de Moore ralentit : comment les machines vont-elles encore progresser ?", code: "# 1965 → aujourd'hui" }
    ]
  },
  conversion: {
    titre: "Binaire, hexa, décimal",
    objectif: "Comprendre comment l'ordinateur représente les nombres : tout est stocké en binaire, avec des 0 et des 1. L'hexadécimal sert à écrire ces nombres de façon plus courte et lisible.",
    savoir: ["passer du binaire au décimal et inversement", "lire et écrire un octet en hexadécimal", "utiliser bin, hex et int en Python"],
    cas: [
      { e: "🎨", t: "Couleurs du web", d: "En CSS, #5A2EE0 veut dire rouge 90, vert 46, bleu 224 : trois octets en hexa.", code: "5A → 90   2E → 46   E0 → 224" },
      { e: "🌐", t: "Adresse IP", d: "192.168.1.1 est faite de 4 octets, chacun entre 0 et 255.", code: "192 = 11000000" },
      { e: "💾", t: "Textes et fichiers", d: "La lettre A est stockée comme le nombre 65, sur un octet.", code: "A → 65 → 01000001" },
      { e: "🐍", t: "En Python", d: "Python sait convertir dans les deux sens.", code: "bin(13)         # '0b1101'\nhex(255)        # '0xff'\nint(\"1101\", 2)  # 13" }
    ]
  }
};

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function css() {
  if (document.getElementById("pq-css")) return;
  const s = document.createElement("style"); s.id = "pq-css";
  s.textContent = `
.pq{background:light-dark(#fff,#2a1a63);color:light-dark(#22124f,#f3eeff);border-radius:22px;padding:16px 18px;margin:0 0 14px;border:3px solid light-dark(#e4dbff,#45358a)}
.pq-head{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:start}
.pq-ico{width:46px;height:46px;border-radius:14px;background:#ffd23f;display:grid;place-items:center;font-size:24px;box-shadow:0 4px 0 #c9a20f}
.pq small{display:block;font:800 12px Nunito,system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:light-dark(#5a2ee0,#c8f53a)}
.pq-obj{margin:2px 0 0;font-weight:700;line-height:1.45}
.pq details{margin-top:10px}
.pq summary{cursor:pointer;font-weight:800;list-style:none;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border-radius:999px;background:light-dark(#efe8ff,#3a2a7a)}
.pq summary::-webkit-details-marker{display:none}
.pq summary::after{content:"▾";transition:transform .2s}
.pq details[open] summary::after{transform:rotate(180deg)}
.pq-skills{margin:12px 0 4px;padding:0;list-style:none;display:grid;gap:4px}
.pq-skills li{font-weight:700}
.pq-skills li::before{content:"✓ ";color:#1f9d55;font-weight:800}
.pq-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));gap:12px;margin-top:12px}
.pq-case{background:light-dark(#f6f2ff,#221552);border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:6px}
.pq-case b{font:800 17px "Baloo 2",Nunito,sans-serif;display:flex;align-items:center;gap:8px}
.pq-case b span{font-size:22px}
.pq-case p{margin:0;font-size:15px;font-weight:600;color:light-dark(#5e5287,#c4b8ef)}
.pq-case pre{margin:auto 0 0;background:#1b1240;color:#efe9ff;border-radius:10px;padding:8px 10px;font:700 13px/1.5 "JetBrains Mono",ui-monospace,monospace;white-space:pre;overflow-x:auto;font-variant-ligatures:none}`;
  document.head.append(s);
}

function html(key, open) {
  const n = N[key]; if (!n) return "";
  return `<section class="pq" aria-label="Pourquoi apprendre ${esc(n.titre.toLowerCase())}">
 <div class="pq-head"><span class="pq-ico" aria-hidden="true">🎯</span><div><small>Pourquoi apprendre ça ?</small><p class="pq-obj">${esc(n.objectif)}</p></div></div>
 <details${open ? " open" : ""}><summary>À quoi ça sert en vrai ? ${n.cas.length} exemples</summary>
  <ul class="pq-skills" aria-label="À la fin, tu sauras">${n.savoir.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
  <div class="pq-grid">${n.cas.map(c => `<div class="pq-case"><b><span aria-hidden="true">${c.e}</span>${esc(c.t)}</b><p>${esc(c.d)}</p><pre>${esc(c.code)}</pre></div>`).join("")}</div>
 </details>
</section>`;
}

window.GOAT_POURQUOI = { data: N, html: (k, open) => { css(); return html(k, open); } };

// insertion automatique dans une page de mission
const me = document.currentScript, key = me && me.dataset.notion;
if (key && N[key]) {
  css();
  const put = () => {
    const l = document.getElementById("lesson");
    if (!l) return false;
    if (!document.querySelector(".pq")) l.insertAdjacentHTML("beforebegin", html(key, false));
    return true;
  };
  if (!put()) { const ob = new MutationObserver(() => { if (put()) ob.disconnect(); }); ob.observe(document.documentElement, { childList: true, subtree: true }); }
}
})();
