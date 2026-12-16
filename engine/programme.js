/* GOAT NSI : les contenus du programme de NSI en 1ère (BO spécial n° 1 du 22 janvier 2019),
   rubrique par rubrique, et où l'appli les traite. Utilisé par l'Espace prof (« Couverture du programme »).
   th : identifiant du thème (engine/themes.js) · c : contenu · u : étapes du parcours · p : pages animées [titre, chemin] */
window.GOAT_PROGRAMME = [
  { th: "histoire", c: "Événements clés de l'histoire de l'informatique", u: ["histoire"], p: [["Frise et jeux", "/histoire/"]] },

  { th: "base", c: "Écriture d'un entier positif dans une base b ⩾ 2", u: ["conv"], p: [["Binaire, hexa, décimal", "/conversion/"]] },
  { th: "base", c: "Représentation binaire d'un entier relatif", u: ["repr"], p: [] },
  { th: "base", c: "Représentation approximative des nombres réels : notion de nombre flottant", u: ["repr"], p: [] },
  { th: "base", c: "Valeurs booléennes : 0, 1. Opérateurs booléens : and, or, not. Expressions booléennes", u: ["repr", "portes"], p: [["Portes logiques", "/archi/#portes"]] },
  { th: "base", c: "Représentation d'un texte en machine. Exemples des encodages ASCII, ISO-8859-1, Unicode", u: ["repr", "complements"], p: [] },

  { th: "construits", c: "p-uplets. p-uplets nommés", u: ["tuples", "complements", "classiques"], p: [["Les tuples", "/tuples/"]] },
  { th: "construits", c: "Tableau indexé, tableau donné en compréhension", u: ["listes", "listes2", "classiques"], p: [["Les listes", "/listes/"]] },
  { th: "construits", c: "Dictionnaires par clés et valeurs", u: ["dico", "classiques"], p: [["Les dictionnaires", "/dictionnaires/"]] },

  { th: "tables", c: "Indexation de tables", u: ["tables"], p: [["Du fichier à la table", "/tables/#csv"]] },
  { th: "tables", c: "Recherche dans une table", u: ["requetes"], p: [["Sélectionner, projeter", "/tables/#selection"]] },
  { th: "tables", c: "Tri d'une table", u: ["trifus"], p: [["Trier une table", "/tables/#tri"]] },
  { th: "tables", c: "Fusion de tables", u: ["trifus"], p: [["Fusionner deux tables", "/tables/#fusion"]] },

  { th: "web", c: "Modalités de l'interaction entre l'homme et la machine. Événements", u: ["evenements"], p: [["Les événements", "/web/#js"]] },
  { th: "web", c: "Interaction avec l'utilisateur dans une page Web", u: ["html", "evenements"], p: [["HTML et CSS en direct", "/web/#html"]] },
  { th: "web", c: "Interaction client-serveur. Requêtes HTTP, réponses du serveur", u: ["http"], p: [["Client et serveur", "/web/#http"]] },
  { th: "web", c: "Formulaire d'une page Web", u: ["formulaires"], p: [["Formulaires GET et POST", "/web/#formulaire"]] },

  { th: "archi", c: "Modèle d'architecture séquentielle (von Neumann)", u: ["machine", "portes"], p: [["La machine pas à pas", "/archi/#machine"]] },
  { th: "archi", c: "Transmission de données dans un réseau. Protocoles de communication. Architecture d'un réseau", u: ["reseau"], p: [["Paquets et protocoles", "/archi/#reseau"]] },
  { th: "archi", c: "Systèmes d'exploitation", u: ["systeme"], p: [["Le terminal Linux", "/archi/#terminal"]] },
  { th: "archi", c: "Périphériques d'entrée et de sortie. Interface Homme-Machine (IHM)", u: ["machine", "evenements"], p: [] },

  { th: "prog", c: "Constructions élémentaires", u: ["var", "if", "for", "while", "fonc", "classiques"], p: [["Les variables", "/variables/"], ["Le bac à sable Python", "/python/"]] },
  { th: "prog", c: "Diversité et unité des langages de programmation", u: ["complements", "machine", "evenements"], p: [] },
  { th: "prog", c: "Spécification", u: ["fonc2", "classiques"], p: [["Les fonctions", "/fonctions/"]] },
  { th: "prog", c: "Mise au point de programmes", u: ["fonc2", "classiques"], p: [] },
  { th: "prog", c: "Utilisation de bibliothèques", u: ["complements"], p: [] },

  { th: "algo", c: "Parcours séquentiel d'un tableau", u: ["listes", "listes2", "classiques"], p: [] },
  { th: "algo", c: "Tris par insertion, par sélection", u: ["tri"], p: [["Les tris animés", "/algos/#selection"]] },
  { th: "algo", c: "Algorithme des k plus proches voisins", u: ["kppv"], p: [["k plus proches voisins", "/algos/#knn"]] },
  { th: "algo", c: "Recherche dichotomique dans un tableau trié", u: ["dicho"], p: [["Dichotomie", "/algos/#dicho"]] },
  { th: "algo", c: "Algorithmes gloutons", u: ["glouton"], p: [["Gloutons", "/algos/#glouton"]] }
];
