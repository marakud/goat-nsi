// GOAT NSI · Parcours : le contenu des leçons.
//
// Une étape (unité) = un thème, plusieurs leçons. Une leçon = une liste d'exercices.
// Types d'exercices :
//   qcm    : q, code?, o (la PREMIÈRE option est la bonne, elles sont mélangées à l'affichage)
//   trous  : q, code avec des ___, bank (étiquettes proposées), a (liste des réponses acceptées)
//   ordre  : q, pre? (lignes fixes avant), lines (dans le BON ordre, mélangées à l'affichage), post? (lignes fixes après)
//   bug    : q, lines, a (numéro de la ligne fausse, à partir de 0)
//   saisie : q, code, a (réponses acceptées, sans tenir compte des majuscules ni des guillemets)
//   paires : q, pairs [[gauche, droite], ...]
// why : l'explication montrée après la réponse.
// run : "sortie" → l'outil de test exécute le code avec Python et vérifie l'affichage attendu.
window.PARCOURS = {
units: [
{
  id: "var", title: "Les variables", color: "#5a2ee0", mission: "/variables/",
  lessons: [
  { title: "Ranger dans une boîte", ex: [
    { t: "qcm", q: "Que fait cette ligne ?", code: "pv = 50",
      o: ["Elle range 50 dans la boîte pv", "Elle vérifie si pv vaut 50", "Elle affiche 50", "Elle affiche pv"],
      why: "Le signe = range la valeur de droite dans la boîte (la variable) de gauche." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "pv = 50\nprint(pv)", run: 1,
      o: ["50", "pv", "\"pv\"", "pv = 50"],
      why: "print affiche le contenu de la boîte pv, pas son nom." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "pv = 50\npv = 20\nprint(pv)", run: 1,
      o: ["20", "50", "70", "50 20"],
      why: "Une boîte ne garde qu'une valeur : 20 remplace 50." },
    { t: "trous", q: "Range 12 dans la boîte piece, puis affiche-la.", code: "___ = 12\nprint(___)",
      bank: ["piece", "piece", "12", "print"], a: [["piece", "piece"]], expect: "12",
      why: "On range avec piece = 12, puis on affiche le contenu avec print(piece)." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["nom = \"Lina\"", "pv = 50", "print(Nom)"], a: 2,
      why: "Python distingue majuscules et minuscules : Nom n'est pas nom. Erreur NameError." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "a = 3\nb = a\na = 10\nprint(b)", a: ["3"], run: 1,
      why: "b = a copie la valeur 3 dans b. Changer a ensuite ne touche pas b." },
    { t: "paires", q: "Associe chaque valeur à son type.",
      pairs: [["50", "int"], ["\"Lina\"", "str"], ["2.5", "float"], ["True", "bool"]],
      why: "int : nombre entier, float : nombre à virgule, str : texte, bool : vrai ou faux." }
  ]},
  { title: "Calculer", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "pv = 50\npv = pv - 15\nprint(pv)", run: 1,
      o: ["35", "50", "-15", "65"],
      why: "Python calcule d'abord la droite (50 - 15 = 35), puis range le résultat dans pv." },
    { t: "qcm", q: "Que vaut 7 // 2 ?", code: "print(7 // 2)", run: 1,
      o: ["3", "3.5", "4", "1"],
      why: "// est la division entière : on garde le quotient, sans la virgule." },
    { t: "qcm", q: "Que vaut 7 % 2 ?", code: "print(7 % 2)", run: 1,
      o: ["1", "3", "3.5", "0"],
      why: "% donne le reste de la division : 7 = 2 × 3 + 1." },
    { t: "trous", q: "Ajoute 10 aux pv.", code: "pv = 40\npv = ___ + ___\nprint(pv)",
      bank: ["pv", "10", "40", "print"], a: [["pv", "10"], ["10", "pv"]], expect: "50",
      why: "pv = pv + 10 : on reprend l'ancienne valeur et on lui ajoute 10." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "x = 2\nx = x * 3\nx = x + 1\nprint(x)", a: ["7"], run: 1,
      why: "x vaut 2, puis 2 × 3 = 6, puis 6 + 1 = 7." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "a = 5\nb = 2\nprint(a + b * 3)", run: 1,
      o: ["11", "21", "15", "10"],
      why: "Comme en maths, la multiplication passe avant l'addition : 5 + 6 = 11." },
    { t: "ordre", q: "Remets les lignes dans l'ordre pour afficher 8.", lines: ["a = 3", "b = a + 5", "print(b)"], expect: "8",
      why: "Une boîte doit exister avant d'être utilisée : a d'abord, puis b, puis l'affichage." }
  ]},
  { title: "Textes et échanges", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "nom = \"Lina\"\nprint(\"Bonjour \" + nom)", run: 1,
      o: ["Bonjour Lina", "Bonjour nom", "BonjourLina", "Erreur"],
      why: "+ colle deux textes. L'espace est déjà dans \"Bonjour \"." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print(\"5\" + \"3\")", run: 1,
      o: ["53", "8", "\"8\"", "Erreur"],
      why: "\"5\" et \"3\" sont des textes : + les colle, il ne calcule pas." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["pv = 50", "print(\"PV : \" + pv)"], a: 1,
      why: "On ne peut pas coller un texte et un nombre. Il faut écrire str(pv)." },
    { t: "ordre", q: "Échange les valeurs de a et b avec une boîte t.", pre: ["a = 1", "b = 2"], lines: ["t = a", "a = b", "b = t"], post: ["print(a, b)"], expect: "2 1",
      why: "On met a à l'abri dans t, on écrase a avec b, puis on récupère l'ancien a dans b." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "a, b = 1, 2\na, b = b, a\nprint(a, b)", run: 1,
      o: ["2 1", "1 2", "2 2", "1 1"],
      why: "En Python, a, b = b, a échange les deux valeurs d'un coup." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "mot = \"ab\"\nprint(mot * 3)", a: ["ababab"], run: 1,
      why: "Texte × nombre : le texte est répété 3 fois." },
    { t: "paires", q: "Associe chaque expression à sa valeur.",
      pairs: [["str(5)", "\"5\""], ["int(\"7\")", "7"], ["len(\"NSI\")", "3"], ["\"a\" + \"b\"", "\"ab\""]],
      why: "str transforme en texte, int en entier, len compte les caractères, + colle les textes." }
  ]}
  ]
},
{
  id: "for", title: "La boucle for", color: "#0d7a6b", mission: "/boucle-for/",
  lessons: [
  { title: "Le tapis roulant", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "for p in [5, 8, 2]:\n    print(p)", run: 1,
      o: ["5\n8\n2", "15", "[5, 8, 2]", "2"],
      why: "p prend chaque valeur de la liste, une par une, et le bloc s'exécute à chaque fois." },
    { t: "qcm", q: "Quelles valeurs donne range(4) ?",
      o: ["0, 1, 2, 3", "1, 2, 3, 4", "0, 1, 2, 3, 4", "4"],
      why: "range(4) commence à 0 et s'arrête juste avant 4 : 4 valeurs." },
    { t: "saisie", q: "Combien de fois « Hop » est-il affiché ?", code: "for i in range(3):\n    print(\"Hop\")", a: ["3", "trois"],
      why: "range(3) donne 0, 1, 2 : trois tours de boucle." },
    { t: "trous", q: "Complète pour afficher les nombres de 0 à 4.", code: "for i in ___(___):\n    print(i)",
      bank: ["range", "5", "4", "len", "i"], a: [["range", "5"]], expect: "0\n1\n2\n3\n4",
      why: "range(5) donne 0, 1, 2, 3, 4 : on s'arrête juste avant 5." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["for i in range(3)", "    print(i)"], a: 0,
      why: "Il manque les deux-points : à la fin de la ligne for." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "for i in range(1, 4):\n    print(i)", run: 1,
      o: ["1\n2\n3", "1\n2\n3\n4", "0\n1\n2\n3", "1\n4"],
      why: "range(1, 4) commence à 1 et s'arrête juste avant 4." },
    { t: "ordre", q: "Remets dans l'ordre : afficher 0, 1, 2 puis « Fini ».", lines: ["for i in range(3):", "    print(i)", "print(\"Fini\")"], expect: "0\n1\n2\nFini",
      why: "La ligne décalée est dans la boucle. « Fini » n'est pas décalé : il s'affiche une seule fois, après." }
  ]},
  { title: "L'accumulateur", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "total = 0\nfor n in [3, 4, 5]:\n    total = total + n\nprint(total)", run: 1,
      o: ["12", "5", "0", "345"],
      why: "total vaut 0, puis 3, puis 7, puis 12." },
    { t: "qcm", q: "Pourquoi écrire total = 0 avant la boucle ?",
      o: ["Pour que la boîte existe avant d'y ajouter", "Pour arrêter la boucle", "Pour afficher 0", "Ça ne sert à rien"],
      why: "total = total + n a besoin d'une ancienne valeur de total : on part de 0." },
    { t: "trous", q: "Complète pour calculer 1 + 2 + 3 + 4.", code: "s = ___\nfor i in range(1, 5):\n    s = s + ___\nprint(s)",
      bank: ["0", "1", "i", "s", "5"], a: [["0", "i"]], expect: "10",
      why: "On part de 0 et on ajoute i à chaque tour : 1, 2, 3 puis 4." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "c = 0\nfor x in [2, 7, 1, 9]:\n    c = c + 1\nprint(c)", a: ["4"], run: 1,
      why: "On ajoute 1 à chaque tour, sans regarder x : c compte les éléments." },
    { t: "bug", q: "Le programme devrait afficher 6 mais affiche 3. Touche la ligne fautive.",
      lines: ["total = 0", "for n in [1, 2, 3]:", "    total = 0", "    total = total + n", "print(total)"], a: 2,
      why: "total = 0 dans la boucle remet le compteur à zéro à chaque tour." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "p = 1\nfor i in range(3):\n    p = p * 2\nprint(p)", run: 1,
      o: ["8", "6", "2", "1"],
      why: "p double à chaque tour : 2, 4, puis 8." },
    { t: "ordre", q: "Remets dans l'ordre pour afficher la somme de la liste.", lines: ["s = 0", "for n in [4, 6]:", "    s = s + n", "print(s)"], expect: "10",
      why: "On crée l'accumulateur, on boucle, on ajoute dans le bloc, puis on affiche après la boucle." }
  ]},
  { title: "Les pièges du bloc", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "for i in range(3):\n    print(\"A\")\nprint(\"B\")", run: 1,
      o: ["A\nA\nA\nB", "A\nB\nA\nB\nA\nB", "A\nB", "B"],
      why: "Seule la ligne décalée est répétée. print(\"B\") vient après la boucle." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "for i in range(3):\n    print(\"A\")\n    print(\"B\")", run: 1,
      o: ["A\nB\nA\nB\nA\nB", "A\nA\nA\nB", "A\nB", "A\nA\nA\nB\nB\nB"],
      why: "Les deux lignes sont décalées : elles sont répétées ensemble, à chaque tour." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["s = 0", "for i in range(3):", "s = s + i", "print(s)"], a: 2,
      why: "Après for ...: il faut une ligne décalée de 4 espaces. Erreur IndentationError." },
    { t: "saisie", q: "Combien de lignes sont affichées ?", code: "for lettre in \"NSI\":\n    print(lettre)", a: ["3", "trois"],
      why: "Une boucle for parcourt aussi un texte, lettre par lettre : N, S, I." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "n = 0\nfor i in range(5):\n    n = i\nprint(n)", run: 1,
      o: ["4", "5", "10", "0"],
      why: "n reçoit i à chaque tour. Au dernier tour, i vaut 4." },
    { t: "paires", q: "Associe chaque range aux valeurs qu'il donne.",
      pairs: [["range(3)", "0 1 2"], ["range(1, 3)", "1 2"], ["range(0, 6, 2)", "0 2 4"], ["range(3, 0, -1)", "3 2 1"]],
      why: "range(début, fin, pas) : on s'arrête toujours juste avant la fin." },
    { t: "trous", q: "Complète pour afficher 10, 8, 6, 4, 2.", code: "for i in range(10, ___, ___):\n    print(i)",
      bank: ["0", "-2", "2", "-1", "10"], a: [["0", "-2"]], expect: "10\n8\n6\n4\n2",
      why: "On descend de 2 en 2 (pas de -2) et on s'arrête juste avant 0." }
  ]}
  ]
},
{
  id: "if", title: "Les conditions", color: "#d9661f", mission: "/conditions/",
  lessons: [
  { title: "Vrai ou faux", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print(5 > 3)", run: 1,
      o: ["True", "False", "5", "Erreur"],
      why: "Une comparaison donne un booléen : True (vrai) ou False (faux)." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "pv = 20\nif pv < 30:\n    print(\"Soigne-toi\")\nprint(\"Fin\")", run: 1,
      o: ["Soigne-toi\nFin", "Fin", "Soigne-toi", "Rien"],
      why: "20 < 30 est vrai : on entre dans le bloc. « Fin » n'est pas décalé, il s'affiche toujours." },
    { t: "qcm", q: "Et maintenant ?", code: "pv = 50\nif pv < 30:\n    print(\"Soigne-toi\")\nprint(\"Fin\")", run: 1,
      o: ["Fin", "Soigne-toi\nFin", "Soigne-toi", "Rien"],
      why: "50 < 30 est faux : Python saute le bloc décalé." },
    { t: "qcm", q: "Quel signe teste si deux valeurs sont égales ?",
      o: ["==", "=", "===", "!="],
      why: "= range une valeur, == compare. != veut dire « différent de »." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["x = 4", "if x = 4:", "    print(\"quatre\")"], a: 1,
      why: "Dans un if, on compare avec ==. Un seul = provoque une SyntaxError." },
    { t: "paires", q: "Associe chaque opérateur à son sens.",
      pairs: [["==", "égal à"], ["!=", "différent de"], ["<=", "inférieur ou égal"], [">", "strictement supérieur"]],
      why: "Ces opérateurs donnent tous True ou False." },
    { t: "trous", q: "Complète pour afficher « Pair » si n est pair.", code: "n = 6\nif n ___ 2 == ___:\n    print(\"Pair\")",
      bank: ["%", "//", "0", "1", "="], a: [["%", "0"]], expect: "Pair",
      why: "Un nombre est pair si le reste de sa division par 2 vaut 0 : n % 2 == 0." }
  ]},
  { title: "if, elif, else", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "note = 14\nif note >= 16:\n    print(\"TB\")\nelif note >= 12:\n    print(\"B\")\nelse:\n    print(\"Courage\")", run: 1,
      o: ["B", "TB", "Courage", "B\nCourage"],
      why: "14 >= 16 est faux, 14 >= 12 est vrai : on fait ce bloc et on saute le reste." },
    { t: "qcm", q: "Et avec note = 8 ?", code: "note = 8\nif note >= 16:\n    print(\"TB\")\nelif note >= 12:\n    print(\"B\")\nelse:\n    print(\"Courage\")", run: 1,
      o: ["Courage", "B", "TB", "Rien"],
      why: "Aucune condition n'est vraie : c'est le bloc else qui s'exécute." },
    { t: "qcm", q: "Avec if / elif / else, combien de blocs s'exécutent au maximum ?",
      o: ["Un seul", "Tous ceux dont la condition est vraie", "Deux", "Aucun"],
      why: "Dès qu'une condition est vraie, Python fait son bloc et saute tous les suivants." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "x = 20\nif x > 5:\n    print(\"A\")\nif x > 10:\n    print(\"B\")", run: 1,
      o: ["A\nB", "A", "B", "Rien"],
      why: "Ce sont deux if séparés (pas de elif) : chacun est testé, et les deux sont vrais." },
    { t: "ordre", q: "Remets dans l'ordre pour afficher le signe de n.", pre: ["n = -3"],
      lines: ["if n < 0:", "    print(\"Négatif\")", "elif n == 0:", "    print(\"Nul\")", "else:", "    print(\"Positif\")"], expect: "Négatif",
      why: "On commence par if, puis elif, et else en dernier. Chaque print est sous sa condition." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "t = 25\nif t > 30:\n    print(\"chaud\")\nelif t > 20:\n    print(\"doux\")\nelse:\n    print(\"froid\")", a: ["doux"], run: 1,
      why: "25 > 30 est faux, 25 > 20 est vrai : « doux »." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["age = 15", "if age >= 18:", "    print(\"majeur\")", "elif:", "    print(\"mineur\")"], a: 3,
      why: "elif a besoin d'une condition. Pour « tous les autres cas », on écrit else:." }
  ]},
  { title: "and, or, not", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print(True and False)", run: 1,
      o: ["False", "True", "TrueFalse", "Erreur"],
      why: "and n'est vrai que si les deux côtés sont vrais." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print(True or False)", run: 1,
      o: ["True", "False", "TrueFalse", "Erreur"],
      why: "or est vrai dès qu'un des deux côtés est vrai." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "pv = 40\ncle = True\nif pv > 30 and cle:\n    print(\"Tu entres\")\nelse:\n    print(\"Reste dehors\")", run: 1,
      o: ["Tu entres", "Reste dehors", "Tu entres\nReste dehors", "Erreur"],
      why: "40 > 30 est vrai et cle vaut True : les deux sont vrais." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "x = 7\nprint(not x > 5)", run: 1,
      o: ["False", "True", "7", "Erreur"],
      why: "x > 5 est vrai, et not inverse : on obtient False." },
    { t: "trous", q: "Complète pour afficher OK si x est entre 1 et 10 (inclus).", code: "x = 4\nif x >= 1 ___ x <= ___:\n    print(\"OK\")",
      bank: ["and", "or", "10", "9", "not"], a: [["and", "10"]], expect: "OK",
      why: "Il faut les deux conditions à la fois : and. Et <= 10 inclut 10." },
    { t: "paires", q: "Associe chaque expression à son sens.",
      pairs: [["a and b", "les deux sont vrais"], ["a or b", "au moins un est vrai"], ["not a", "l'inverse de a"], ["a == b", "a et b sont égaux"]],
      why: "and : les deux ; or : au moins un ; not : l'inverse." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "a = 3\nb = 8\nif a > 5 or b > 5:\n    print(\"oui\")\nelse:\n    print(\"non\")", a: ["oui"], run: 1,
      why: "a > 5 est faux mais b > 5 est vrai : avec or, ça suffit." }
  ]}
  ]
},
{ id: "listes", title: "Les listes", color: "#2364d2", mission: "/listes/", soon: true, lessons: [] },
{ id: "tuples", title: "Les tuples", color: "#4a5a78", mission: "/tuples/", soon: true, lessons: [] },
{ id: "dico", title: "Les dictionnaires", color: "#b0287a", mission: "/dictionnaires/", soon: true, lessons: [] },
{ id: "fonc", title: "Les fonctions", color: "#2a8a3e", mission: "/fonctions/", soon: true, lessons: [] },
{ id: "conv", title: "Binaire et hexa", color: "#7a3fc8", mission: "/conversion/", soon: true, lessons: [] }
]
};
