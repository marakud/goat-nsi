/* GOAT NSI : les notions précises de chaque étape du parcours, dites simplement.
   Utilisé par l'Espace prof : quand une séance travaille une étape, ses notions se cochent toutes seules
   (le prof décoche ce qui n'a pas été fait). Plus fin que le programme officiel (engine/programme.js).
   Clé : identifiant de l'étape (parcours/lecons.js). Ne pas réordonner une liste déjà utilisée :
   les séances enregistrées retiennent les notions par leur numéro (« for.2 »). Ajouter à la fin. */
window.GOAT_NOTIONS = {
  var: ["Créer une variable et lui donner une valeur (=)", "Réaffecter une variable", "Les types : int, float, str, bool", "Opérations : + - * / // % **", "Coller et répéter des textes (+ et *)", "Convertir : int(), float(), str()", "Afficher avec print()", "Échanger deux variables", "Lire la valeur d'une variable pas à pas"],
  for: ["Répéter un bloc avec for", "Parcourir une liste", "Parcourir une chaîne de caractères", "range(n) : de 0 à n−1", "range(début, fin) et range(début, fin, pas)", "Parcourir par indice avec range(len(...))", "L'accumulateur : somme, compteur", "L'indentation du bloc", "Le tableau de suivi des variables"],
  if: ["Les comparaisons : == != < > <= >=", "Les booléens True et False", "if et else", "elif : plusieurs cas", "and, or, not", "Conditions imbriquées", "L'indentation des blocs"],
  while: ["Répéter tant qu'une condition est vraie", "Initialiser et faire évoluer la variable de la condition", "Éviter la boucle infinie", "Choisir entre for et while", "Compter le nombre de tours", "Algorithmes avec while (seuil, saisie contrôlée…)"],
  listes: ["Créer une liste", "Accéder à un élément par son indice (à partir de 0)", "Indices négatifs", "len() : la longueur d'une liste", "Modifier un élément", "append() et pop() : ajouter, enlever", "Parcourir une liste avec for", "Parcourir par indice", "Le piège : liste et copie (alias)", "Chercher, compter, sommer dans une liste"],
  listes2: ["Listes en compréhension", "Compréhension avec condition (if)", "Tableaux à deux dimensions", "Accéder à t[i][j]", "Parcourir une matrice avec deux boucles"],
  tuples: ["Créer un tuple", "Un tuple ne se modifie pas", "Déballer un tuple (a, b = t)", "Une fonction qui renvoie plusieurs valeurs", "Parcourir une liste de tuples"],
  dico: ["Créer un dictionnaire : clés et valeurs", "Lire une valeur avec sa clé", "Ajouter ou modifier une entrée", "Tester si une clé existe (in)", "Parcourir les clés, les valeurs, les items", "Compter des occurrences avec un dictionnaire"],
  fonc: ["Définir une fonction avec def", "Paramètres et arguments", "return : renvoyer un résultat", "return ou print ?", "Appeler une fonction et utiliser son résultat", "Variables locales", "Une fonction qui en appelle une autre"],
  fonc2: ["Prototyper une fonction (nom, paramètres, types)", "Écrire la docstring", "Préconditions sur les arguments", "Postconditions sur le résultat", "assert pour vérifier", "Écrire un jeu de tests"],
  classiques: ["Parité, divisibilité avec %", "Diviseurs et nombres premiers", "Rechercher un élément dans une liste", "Maximum, minimum d'une liste", "Somme et moyenne d'une liste", "Compter les occurrences", "Parcourir et construire une chaîne", "Utiliser un dictionnaire pour compter", "Parcourir une matrice", "Spécifier et tester sa fonction"],
  tri: ["Le tri par sélection", "Le tri par insertion", "Échanger deux éléments d'un tableau", "L'invariant de boucle", "Le coût quadratique d'un tri"],
  dicho: ["Pourquoi le tableau doit être trié", "Couper l'intervalle en deux", "Écrire la recherche dichotomique", "Le variant de boucle : la terminaison", "Comparer avec la recherche séquentielle (coût)"],
  glouton: ["Le principe glouton : le meilleur choix à chaque étape", "Le rendu de monnaie", "Le problème du sac à dos", "Un glouton ne donne pas toujours la meilleure solution"],
  kppv: ["Le principe : voter avec ses voisins", "Calculer une distance", "Trier par distance", "Choisir la classe majoritaire", "L'influence de k"],
  tables: ["Table, enregistrement, descripteur", "Le format CSV", "Une table : liste de dictionnaires", "Lire un fichier CSV en Python", "Convertir les types des valeurs lues"],
  requetes: ["Sélectionner des lignes selon un critère", "Combiner les critères (and, or, not)", "Projeter : garder certaines colonnes", "Calculer sur une colonne (somme, moyenne…)", "Vérifier que les données sont valides"],
  trifus: ["Trier une table selon une colonne (sorted, key)", "Trier en ordre décroissant", "Fusionner deux tables", "Jointure sur un descripteur commun"],
  conv: ["Le binaire : écrire un entier en base 2", "Passer du binaire au décimal", "Passer du décimal au binaire (divisions successives)", "L'hexadécimal", "Binaire ↔ hexadécimal", "bin(), hex(), int(…, base) en Python", "Nombre de bits nécessaires"],
  repr: ["Les entiers relatifs : complément à 2", "Les nombres flottants et leurs approximations", "Pourquoi 0.1 + 0.2 ≠ 0.3", "Les booléens", "Encoder du texte : ASCII, Unicode, UTF-8"],
  portes: ["Les portes ET, OU, NON", "Dresser une table de vérité", "La porte XOR", "Un circuit additionneur"],
  machine: ["Les composants : processeur, mémoire, entrées-sorties", "Le modèle de von Neumann", "Le cycle d'une instruction", "Exécuter un programme en assembleur pas à pas", "Capteurs et actionneurs"],
  systeme: ["Le rôle du système d'exploitation", "L'arborescence des fichiers", "Les commandes de base (ls, cd, mkdir, cp, mv, rm)", "Chemins absolus et relatifs", "Droits et permissions (chmod)"],
  reseau: ["Découper les données en paquets", "Adresses IP et adresses MAC", "Les protocoles et les couches (encapsulation)", "Le routage des paquets", "Le protocole du bit alterné"],
  html: ["Les balises HTML", "La structure d'une page", "Mettre en forme avec CSS", "Sélecteurs et propriétés CSS", "La page vue comme un arbre (DOM)"],
  evenements: ["Les composants graphiques (bouton, champ…)", "Les événements (clic, saisie…)", "Associer une fonction à un événement", "Modifier la page avec JavaScript"],
  http: ["Le client et le serveur", "Ce qui s'exécute côté client, côté serveur", "Requêtes et réponses HTTP", "Les codes de réponse (200, 404…)", "HTTPS : le chiffrement", "Les cookies : ce que garde le client"],
  formulaires: ["Les éléments d'un formulaire", "Envoyer avec GET", "Envoyer avec POST", "GET ou POST : lequel choisir ?", "Lire les paramètres reçus"],
  complements: ["Les p-uplets nommés", "Utiliser une bibliothèque (import)", "Lire la documentation d'une bibliothèque", "Points communs et différences entre langages", "Encodages : convertir un texte"],
  histoire: ["Avant les ordinateurs : calcul et machines", "Les premiers ordinateurs", "La micro-informatique", "Internet et le Web", "Les grandes figures de l'informatique"]
};
