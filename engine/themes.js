/* GOAT NSI : les thèmes du programme officiel de NSI en 1ère (BO spécial n° 1 du 22 janvier 2019),
   et ce que l'appli propose pour chacun. Utilisé par l'accueil, le parcours et l'Espace prof.
   units : identifiants des étapes du parcours (parcours/lecons.js) ; missions : pages animées. */
window.GOAT_THEMES = [
  { id: "prog", e: "🐍", t: "Langages et programmation", d: "Variables, conditions, boucles for et while, fonctions, spécification et tests, bibliothèques ; compléments : p-uplets nommés, encodages.",
    units: ["var", "for", "if", "while", "fonc", "fonc2", "classiques", "complements"], missions: ["/variables/", "/boucle-for/", "/conditions/", "/boucle-while/", "/fonctions/", "/python/"] },
  { id: "construits", e: "📦", t: "Types construits", o: "Représentation des données : types construits", d: "Listes (tableaux), compréhension, tableaux 2D, tuples, dictionnaires.",
    units: ["listes", "listes2", "tuples", "dico"], missions: ["/listes/", "/tuples/", "/dictionnaires/"] },
  { id: "base", e: "🔢", t: "Types et valeurs de base", o: "Représentation des données : types et valeurs de base", d: "Binaire, hexadécimal, entiers relatifs, flottants, booléens, texte.",
    units: ["conv", "repr"], missions: ["/conversion/"] },
  { id: "algo", e: "⚙️", t: "Algorithmique", d: "Tris par sélection et par insertion, dichotomie, gloutons, k plus proches voisins.",
    units: ["tri", "dicho", "glouton", "kppv"], missions: ["/algos/"] },
  { id: "tables", e: "📊", t: "Données en tables", o: "Traitement de données en tables", d: "Fichiers CSV, tables de dictionnaires, sélection, tri, fusion.",
    units: ["tables", "requetes", "trifus"], missions: ["/tables/"] },
  { id: "web", e: "🌐", t: "Le Web", o: "Interactions entre l'homme et la machine sur le Web", d: "HTML et CSS, composants et événements JavaScript, client et serveur, HTTP et HTTPS, formulaires GET et POST.",
    units: ["html", "evenements", "http", "formulaires"], missions: ["/web/"] },
  { id: "archi", e: "🖥️", t: "Architecture, systèmes et réseaux", o: "Architectures matérielles et systèmes d'exploitation", d: "Portes logiques, machine de von Neumann, assembleur, terminal Linux, droits, réseaux et protocoles.",
    units: ["portes", "machine", "systeme", "reseau"], missions: ["/archi/"] },
  { id: "histoire", e: "📜", t: "Histoire de l'informatique", d: "Les événements clés et leurs protagonistes, de la Pascaline à l'IA ; l'évolution des rôles du matériel et du logiciel.",
    units: ["histoire"], missions: ["/histoire/"] }
];
window.GOAT_THEME_OF = id => window.GOAT_THEMES.find(t => (t.units || []).includes(id));
