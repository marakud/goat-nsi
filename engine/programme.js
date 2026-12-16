/* GOAT NSI : les contenus du programme de NSI en 1ère (BO spécial n° 1 du 22 janvier 2019),
   rubrique par rubrique, et où l'appli les traite. Utilisé par l'Espace prof (« Couverture du programme »).
   th : identifiant du thème (engine/themes.js) · c : contenu · k : capacités attendues (texte du BO) · u : étapes du parcours · p : pages animées [titre, chemin] */
window.GOAT_PROGRAMME = [
  { th: "histoire", c: "Événements clés de l'histoire de l'informatique", k: ["Situer dans le temps les principaux événements de l'histoire de l'informatique et leurs protagonistes."], u: ["histoire"], p: [["Frise et jeux", "/histoire/"]] },

  { th: "base", c: "Écriture d'un entier positif dans une base b ⩾ 2", k: ["Passer de la représentation d'une base dans une autre."], u: ["conv"], p: [["Binaire, hexa, décimal", "/conversion/"]] },
  { th: "base", c: "Représentation binaire d'un entier relatif", k: ["Évaluer le nombre de bits nécessaires à l'écriture en base 2 d'un entier, de la somme ou du produit de deux nombres entiers.", "Utiliser le complément à 2."], u: ["repr"], p: [] },
  { th: "base", c: "Représentation approximative des nombres réels : notion de nombre flottant", k: ["Calculer sur quelques exemples la représentation de nombres réels : 0, 1, 0,25 ou 1/3."], u: ["repr"], p: [] },
  { th: "base", c: "Valeurs booléennes : 0, 1. Opérateurs booléens : and, or, not. Expressions booléennes", k: ["Dresser la table d'une expression booléenne."], u: ["repr", "portes"], p: [["Portes logiques", "/archi/#portes"]] },
  { th: "base", c: "Représentation d'un texte en machine. Exemples des encodages ASCII, ISO-8859-1, Unicode", k: ["Identifier l'intérêt des différents systèmes d'encodage.", "Convertir un fichier texte dans différents formats d'encodage."], u: ["repr", "complements"], p: [] },

  { th: "construits", c: "p-uplets. p-uplets nommés", k: ["Écrire une fonction renvoyant un p-uplet de valeurs."], u: ["tuples", "complements", "classiques"], p: [["Les tuples", "/tuples/"]] },
  { th: "construits", c: "Tableau indexé, tableau donné en compréhension", k: ["Lire et modifier les éléments d'un tableau grâce à leurs index.", "Construire un tableau par compréhension.", "Utiliser des tableaux de tableaux pour représenter des matrices : notation a[i][j].", "Itérer sur les éléments d'un tableau."], u: ["listes", "listes2", "classiques"], p: [["Les listes", "/listes/"]] },
  { th: "construits", c: "Dictionnaires par clés et valeurs", k: ["Construire une entrée de dictionnaire.", "Itérer sur les éléments d'un dictionnaire."], u: ["dico", "classiques"], p: [["Les dictionnaires", "/dictionnaires/"]] },

  { th: "tables", c: "Indexation de tables", k: ["Importer une table depuis un fichier texte tabulé ou un fichier CSV."], u: ["tables"], p: [["Du fichier à la table", "/tables/#csv"]] },
  { th: "tables", c: "Recherche dans une table", k: ["Rechercher les lignes d'une table vérifiant des critères exprimés en logique propositionnelle."], u: ["requetes"], p: [["Sélectionner, projeter", "/tables/#selection"]] },
  { th: "tables", c: "Tri d'une table", k: ["Trier une table suivant une colonne."], u: ["trifus"], p: [["Trier une table", "/tables/#tri"]] },
  { th: "tables", c: "Fusion de tables", k: ["Construire une nouvelle table en combinant les données de deux tables."], u: ["trifus"], p: [["Fusionner deux tables", "/tables/#fusion"]] },

  { th: "web", c: "Modalités de l'interaction entre l'homme et la machine. Événements", k: ["Identifier les différents composants graphiques permettant d'interagir avec une application Web.", "Identifier les événements que les fonctions associées aux différents composants graphiques sont capables de traiter."], u: ["evenements"], p: [["Les événements", "/web/#js"]] },
  { th: "web", c: "Interaction avec l'utilisateur dans une page Web", k: ["Analyser et modifier les méthodes exécutées lors d'un clic sur un bouton d'une page Web."], u: ["html", "evenements"], p: [["HTML et CSS en direct", "/web/#html"]] },
  { th: "web", c: "Interaction client-serveur. Requêtes HTTP, réponses du serveur", k: ["Distinguer ce qui est exécuté sur le client ou sur le serveur et dans quel ordre.", "Distinguer ce qui est mémorisé dans le client et retransmis au serveur.", "Reconnaître quand et pourquoi la transmission est chiffrée."], u: ["http"], p: [["Client et serveur", "/web/#http"]] },
  { th: "web", c: "Formulaire d'une page Web", k: ["Analyser le fonctionnement d'un formulaire simple.", "Distinguer les transmissions de paramètres par les requêtes POST ou GET."], u: ["formulaires"], p: [["Formulaires GET et POST", "/web/#formulaire"]] },

  { th: "archi", c: "Modèle d'architecture séquentielle (von Neumann)", k: ["Distinguer les rôles et les caractéristiques des différents constituants d'une machine.", "Dérouler l'exécution d'une séquence d'instructions simples du type langage machine."], u: ["machine", "portes"], p: [["La machine pas à pas", "/archi/#machine"]] },
  { th: "archi", c: "Transmission de données dans un réseau. Protocoles de communication. Architecture d'un réseau", k: ["Mettre en évidence l'intérêt du découpage des données en paquets et de leur encapsulation.", "Dérouler le fonctionnement d'un protocole simple de récupération de perte de paquets (bit alterné).", "Simuler ou mettre en œuvre un réseau."], u: ["reseau"], p: [["Paquets et protocoles", "/archi/#reseau"]] },
  { th: "archi", c: "Systèmes d'exploitation", k: ["Identifier les fonctions d'un système d'exploitation.", "Utiliser les commandes de base en ligne de commande.", "Gérer les droits et permissions d'accès aux fichiers."], u: ["systeme"], p: [["Le terminal Linux", "/archi/#terminal"]] },
  { th: "archi", c: "Périphériques d'entrée et de sortie. Interface Homme-Machine (IHM)", k: ["Identifier le rôle des capteurs et actionneurs.", "Réaliser par programmation une IHM répondant à un cahier des charges donné."], u: ["machine", "evenements"], p: [] },

  { th: "prog", c: "Constructions élémentaires", k: ["Mettre en évidence un corpus de constructions élémentaires."], u: ["var", "if", "for", "while", "fonc", "classiques"], p: [["Les variables", "/variables/"], ["Le bac à sable Python", "/python/"]] },
  { th: "prog", c: "Diversité et unité des langages de programmation", k: ["Repérer, dans un nouveau langage de programmation, les traits communs et les traits particuliers à ce langage."], u: ["complements", "machine", "evenements"], p: [] },
  { th: "prog", c: "Spécification", k: ["Prototyper une fonction.", "Décrire les préconditions sur les arguments.", "Décrire des postconditions sur les résultats."], u: ["fonc2", "classiques"], p: [["Les fonctions", "/fonctions/"]] },
  { th: "prog", c: "Mise au point de programmes", k: ["Utiliser des jeux de tests."], u: ["fonc2", "classiques"], p: [] },
  { th: "prog", c: "Utilisation de bibliothèques", k: ["Utiliser la documentation d'une bibliothèque."], u: ["complements"], p: [] },

  { th: "algo", c: "Parcours séquentiel d'un tableau", k: ["Écrire un algorithme de recherche d'une occurrence sur des valeurs de type quelconque.", "Écrire un algorithme de recherche d'un extremum, de calcul d'une moyenne."], u: ["listes", "listes2", "classiques"], p: [] },
  { th: "algo", c: "Tris par insertion, par sélection", k: ["Écrire un algorithme de tri.", "Décrire un invariant de boucle qui prouve la correction des tris par insertion, par sélection."], u: ["tri"], p: [["Les tris animés", "/algos/#selection"]] },
  { th: "algo", c: "Algorithme des k plus proches voisins", k: ["Écrire un algorithme qui prédit la classe d'un élément en fonction de la classe majoritaire de ses k plus proches voisins."], u: ["kppv"], p: [["k plus proches voisins", "/algos/#knn"]] },
  { th: "algo", c: "Recherche dichotomique dans un tableau trié", k: ["Montrer la terminaison de la recherche dichotomique à l'aide d'un variant de boucle."], u: ["dicho"], p: [["Dichotomie", "/algos/#dicho"]] },
  { th: "algo", c: "Algorithmes gloutons", k: ["Résoudre un problème grâce à un algorithme glouton."], u: ["glouton"], p: [["Gloutons", "/algos/#glouton"]] }
];
