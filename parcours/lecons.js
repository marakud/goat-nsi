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
//   tableau : q, code?, cols [titres], rows [[cases]] : une case "?x" est à remplir (réponse x ; "?x|y" accepte x ou y)
//   fonction : q, enonce, start (début du code), tests [["appel(…)", "repr attendu"]], interdit? [[regex, message]], sol
//              (le code de l'élève est exécuté par du vrai Python : engine/python.js)
// why : l'explication montrée après la réponse.
// run : "sortie" → l'outil de test exécute le code avec Python et vérifie l'affichage attendu.
// noanim : 1 → pas de bouton « Voir l'animation » (code que le moteur des boîtes ne sait pas jouer, par exemple **).
// Le bouton « Voir l'animation » rejoue le code de l'exercice dans /anim/ (moteur engine/boites.js, avec print).
window.PARCOURS = {
units: [
{
  id: "var", title: "Les variables", color: "#5a2ee0", mission: "/variables/",
  lessons: [
  { title: "Ranger dans une boîte", ex: [
    { t: "qcm", q: "Que fait cette ligne ?", code: "pv = 50", o: ["Elle range 50 dans la boîte pv","Elle vérifie si pv vaut 50","Elle affiche 50","Elle affiche pv"], why: "Le signe = range la valeur de droite dans la boîte (la variable) de gauche." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "pv = 50\nprint(pv)", run: 1, o: ["50","pv","\"pv\"","pv = 50"], why: "print affiche le contenu de la boîte pv, pas son nom." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "pv = 50\npv = 20\nprint(pv)", run: 1, o: ["20","50","70","50 20"], why: "Une boîte ne garde qu'une valeur : 20 remplace 50." },
    { t: "trous", q: "Range 12 dans la boîte piece, puis affiche-la.", code: "___ = 12\nprint(___)", bank: ["piece","piece","12","print"], a: [["piece","piece"]], expect: "12", why: "On range avec piece = 12, puis on affiche le contenu avec print(piece)." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["nom = \"Lina\"","pv = 50","print(Nom)"], a: 2, why: "Python distingue majuscules et minuscules : Nom n'est pas nom. Erreur NameError." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "a = 3\nb = a\na = 10\nprint(b)", a: ["3"], run: 1, why: "b = a copie la valeur 3 dans b. Changer a ensuite ne touche pas b." },
    { t: "paires", q: "Associe chaque valeur à son type.", pairs: [["50","int"],["\"Lina\"","str"],["2.5","float"],["True","bool"]], why: "int : nombre entier, float : nombre à virgule, str : texte, bool : vrai ou faux." }
  ]},
  { title: "Calculer", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "pv = 50\npv = pv - 15\nprint(pv)", run: 1, o: ["35","50","-15","65"], why: "Python calcule d'abord la droite (50 - 15 = 35), puis range le résultat dans pv." },
    { t: "qcm", q: "Que vaut 7 // 2 ?", code: "print(7 // 2)", run: 1, o: ["3","3.5","4","1"], why: "// est la division entière : on garde le quotient, sans la virgule." },
    { t: "qcm", q: "Que vaut 7 % 2 ?", code: "print(7 % 2)", run: 1, o: ["1","3","3.5","0"], why: "% donne le reste de la division : 7 = 2 × 3 + 1." },
    { t: "trous", q: "Ajoute 10 aux pv.", code: "pv = 40\npv = ___ + ___\nprint(pv)", bank: ["pv","10","40","print"], a: [["pv","10"],["10","pv"]], expect: "50", why: "pv = pv + 10 : on reprend l'ancienne valeur et on lui ajoute 10." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "x = 2\nx = x * 3\nx = x + 1\nprint(x)", a: ["7"], run: 1, why: "x vaut 2, puis 2 × 3 = 6, puis 6 + 1 = 7." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "a = 5\nb = 2\nprint(a + b * 3)", run: 1, o: ["11","21","15","10"], why: "Comme en maths, la multiplication passe avant l'addition : 5 + 6 = 11." },
    { t: "ordre", q: "Remets les lignes dans l'ordre pour afficher 8.", lines: ["a = 3","b = a + 5","print(b)"], expect: "8", why: "Une boîte doit exister avant d'être utilisée : a d'abord, puis b, puis l'affichage." }
  ]},
  { title: "Textes et échanges", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "nom = \"Lina\"\nprint(\"Bonjour \" + nom)", run: 1, o: ["Bonjour Lina","Bonjour nom","BonjourLina","Erreur"], why: "+ colle deux textes. L'espace est déjà dans \"Bonjour \"." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print(\"5\" + \"3\")", run: 1, o: ["53","8","\"8\"","Erreur"], why: "\"5\" et \"3\" sont des textes : + les colle, il ne calcule pas." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["pv = 50","print(\"PV : \" + pv)"], a: 1, why: "On ne peut pas coller un texte et un nombre. Il faut écrire str(pv)." },
    { t: "ordre", q: "Échange les valeurs de a et b avec une boîte t.", pre: ["a = 1","b = 2"], lines: ["t = a","a = b","b = t"], post: ["print(a, b)"], expect: "2 1", why: "On met a à l'abri dans t, on écrase a avec b, puis on récupère l'ancien a dans b." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "a, b = 1, 2\na, b = b, a\nprint(a, b)", run: 1, o: ["2 1","1 2","2 2","1 1"], why: "En Python, a, b = b, a échange les deux valeurs d'un coup." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "mot = \"ab\"\nprint(mot * 3)", a: ["ababab"], run: 1, why: "Texte × nombre : le texte est répété 3 fois." },
    { t: "paires", q: "Associe chaque expression à sa valeur.", pairs: [["str(5)","\"5\""],["int(\"7\")","7"],["len(\"NSI\")","3"],["\"a\" + \"b\"","\"ab\""]], why: "str transforme en texte, int en entier, len compte les caractères, + colle les textes." }
  ]}
  ]
},
{
  id: "for", title: "La boucle for", color: "#0d7a6b", mission: "/boucle-for/",
  lessons: [
  { title: "Le tapis roulant", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "for p in [5, 8, 2]:\n    print(p)", run: 1, o: ["5\n8\n2","15","[5, 8, 2]","2"], why: "p prend chaque valeur de la liste, une par une, et le bloc s'exécute à chaque fois." },
    { t: "qcm", q: "Quelles valeurs donne range(4) ?", o: ["0, 1, 2, 3","1, 2, 3, 4","0, 1, 2, 3, 4","4"], why: "range(4) commence à 0 et s'arrête juste avant 4 : 4 valeurs." },
    { t: "saisie", q: "Combien de fois « Hop » est-il affiché ?", code: "for i in range(3):\n    print(\"Hop\")", a: ["3","trois"], why: "range(3) donne 0, 1, 2 : trois tours de boucle." },
    { t: "trous", q: "Complète pour afficher les nombres de 0 à 4.", code: "for i in ___(___):\n    print(i)", bank: ["range","5","4","len","i"], a: [["range","5"]], expect: "0\n1\n2\n3\n4", why: "range(5) donne 0, 1, 2, 3, 4 : on s'arrête juste avant 5." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["for i in range(3)","    print(i)"], a: 0, why: "Il manque les deux-points : à la fin de la ligne for." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "for i in range(1, 4):\n    print(i)", run: 1, o: ["1\n2\n3","1\n2\n3\n4","0\n1\n2\n3","1\n4"], why: "range(1, 4) commence à 1 et s'arrête juste avant 4." },
    { t: "ordre", q: "Remets dans l'ordre : afficher 0, 1, 2 puis « Fini ».", lines: ["for i in range(3):","    print(i)","print(\"Fini\")"], expect: "0\n1\n2\nFini", why: "La ligne décalée est dans la boucle. « Fini » n'est pas décalé : il s'affiche une seule fois, après." }
  ]},
  { title: "L'accumulateur", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "total = 0\nfor n in [3, 4, 5]:\n    total = total + n\nprint(total)", run: 1, o: ["12","5","0","345"], why: "total vaut 0, puis 3, puis 7, puis 12." },
    { t: "qcm", q: "Pourquoi écrire total = 0 avant la boucle ?", o: ["Pour que la boîte existe avant d'y ajouter","Pour arrêter la boucle","Pour afficher 0","Ça ne sert à rien"], why: "total = total + n a besoin d'une ancienne valeur de total : on part de 0." },
    { t: "trous", q: "Complète pour calculer 1 + 2 + 3 + 4.", code: "s = ___\nfor i in range(1, 5):\n    s = s + ___\nprint(s)", bank: ["0","1","i","s","5"], a: [["0","i"]], expect: "10", why: "On part de 0 et on ajoute i à chaque tour : 1, 2, 3 puis 4." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "c = 0\nfor x in [2, 7, 1, 9]:\n    c = c + 1\nprint(c)", a: ["4"], run: 1, why: "On ajoute 1 à chaque tour, sans regarder x : c compte les éléments." },
    { t: "bug", q: "Le programme devrait afficher 6 mais affiche 3. Touche la ligne fautive.", lines: ["total = 0","for n in [1, 2, 3]:","    total = 0","    total = total + n","print(total)"], a: 2, why: "total = 0 dans la boucle remet le compteur à zéro à chaque tour." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "p = 1\nfor i in range(3):\n    p = p * 2\nprint(p)", run: 1, o: ["8","6","2","1"], why: "p double à chaque tour : 2, 4, puis 8." },
    { t: "ordre", q: "Remets dans l'ordre pour afficher la somme de la liste.", lines: ["s = 0","for n in [4, 6]:","    s = s + n","print(s)"], expect: "10", why: "On crée l'accumulateur, on boucle, on ajoute dans le bloc, puis on affiche après la boucle." }
  ]},
  { title: "Les pièges du bloc", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "for i in range(3):\n    print(\"A\")\nprint(\"B\")", run: 1, o: ["A\nA\nA\nB","A\nB\nA\nB\nA\nB","A\nB","B"], why: "Seule la ligne décalée est répétée. print(\"B\") vient après la boucle." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "for i in range(3):\n    print(\"A\")\n    print(\"B\")", run: 1, o: ["A\nB\nA\nB\nA\nB","A\nA\nA\nB","A\nB","A\nA\nA\nB\nB\nB"], why: "Les deux lignes sont décalées : elles sont répétées ensemble, à chaque tour." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["s = 0","for i in range(3):","s = s + i","print(s)"], a: 2, why: "Après for ...: il faut une ligne décalée de 4 espaces. Erreur IndentationError." },
    { t: "saisie", q: "Combien de lignes sont affichées ?", code: "for lettre in \"NSI\":\n    print(lettre)", a: ["3","trois"], why: "Une boucle for parcourt aussi un texte, lettre par lettre : N, S, I." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "n = 0\nfor i in range(5):\n    n = i\nprint(n)", run: 1, o: ["4","5","10","0"], why: "n reçoit i à chaque tour. Au dernier tour, i vaut 4." },
    { t: "paires", q: "Associe chaque range aux valeurs qu'il donne.", pairs: [["range(3)","0 1 2"],["range(1, 3)","1 2"],["range(0, 6, 2)","0 2 4"],["range(3, 0, -1)","3 2 1"]], why: "range(début, fin, pas) : on s'arrête toujours juste avant la fin." },
    { t: "trous", q: "Complète pour afficher 10, 8, 6, 4, 2.", code: "for i in range(10, ___, ___):\n    print(i)", bank: ["0","-2","2","-1","10"], a: [["0","-2"]], expect: "10\n8\n6\n4\n2", why: "On descend de 2 en 2 (pas de -2) et on s'arrête juste avant 0." }
  ]},
  { title: "Méthode : le tableau de suivi", ex: [
    { t: "tableau", q: "Remplis le tableau de suivi des variables.", code: "s = 0\nfor i in range(1, 4):\n    s = s + i", cols: ["tour","i","s"], rows: [["avant","—","0"],["1","?1","?1"],["2","?2","?3"],["3","?3","?6"]], why: "À chaque tour, i prend la valeur suivante, puis s reçoit s + i : 0+1 = 1, 1+2 = 3, 3+3 = 6." },
    { t: "tableau", q: "Remplis le tableau de suivi des variables.", code: "p = 1\nfor i in range(3):\n    p = p * 2", cols: ["tour","i","p"], rows: [["avant","—","1"],["1","?0","?2"],["2","?1","?4"],["3","?2","?8"]], why: "range(3) donne 0, 1, 2 ; p double à chaque tour." },
    { t: "tableau", q: "Remplis le tableau : que valent la condition et c à chaque tour ?", code: "c = 0\nfor x in [4, 7, 1, 9]:\n    if x > 5:\n        c = c + 1", cols: ["tour","x","x > 5","c"], rows: [["1","4","?False","?0"],["2","7","?True","?1"],["3","1","?False","?1"],["4","9","?True","?2"]], why: "c n'augmente que quand x > 5 est vrai (True) : pour 7 et pour 9." },
    { t: "fonction", q: "Écris la fonction somme.", enonce: "somme(n) renvoie 1 + 2 + … + n (n est un entier positif ou nul).", start: "def somme(n):\n    ", tests: [["somme(3)","6"],["somme(1)","1"],["somme(10)","55"],["somme(0)","0"]], sol: "def somme(n):\n    s = 0\n    for i in range(1, n + 1):\n        s = s + i\n    return s", why: "Un accumulateur s qui part de 0, une boucle de 1 à n (range(1, n + 1)), et return après la boucle." },
    { t: "fonction", q: "Écris la fonction nb_pairs.", enonce: "nb_pairs(l) renvoie le nombre de valeurs paires de la liste d'entiers l.", start: "def nb_pairs(l):\n    ", tests: [["nb_pairs([1, 2, 4, 7])","2"],["nb_pairs([])","0"],["nb_pairs([3, 5])","0"],["nb_pairs([0, 8, 6])","3"]], sol: "def nb_pairs(l):\n    c = 0\n    for x in l:\n        if x % 2 == 0:\n            c = c + 1\n    return c", why: "Un compteur, un parcours de la liste, et le test x % 2 == 0 pour savoir si x est pair." }
  ]}
  ]
},
{
  id: "if", title: "Les conditions", color: "#b4501a", mission: "/conditions/",
  lessons: [
  { title: "Vrai ou faux", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print(5 > 3)", run: 1, o: ["True","False","5","Erreur"], why: "Une comparaison donne un booléen : True (vrai) ou False (faux)." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "pv = 20\nif pv < 30:\n    print(\"Soigne-toi\")\nprint(\"Fin\")", run: 1, o: ["Soigne-toi\nFin","Fin","Soigne-toi","Rien"], why: "20 < 30 est vrai : on entre dans le bloc. « Fin » n'est pas décalé, il s'affiche toujours." },
    { t: "qcm", q: "Et maintenant ?", code: "pv = 50\nif pv < 30:\n    print(\"Soigne-toi\")\nprint(\"Fin\")", run: 1, o: ["Fin","Soigne-toi\nFin","Soigne-toi","Rien"], why: "50 < 30 est faux : Python saute le bloc décalé." },
    { t: "qcm", q: "Quel signe teste si deux valeurs sont égales ?", o: ["==","=","===","!="], why: "= range une valeur, == compare. != veut dire « différent de »." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["x = 4","if x = 4:","    print(\"quatre\")"], a: 1, why: "Dans un if, on compare avec ==. Un seul = provoque une SyntaxError." },
    { t: "paires", q: "Associe chaque opérateur à son sens.", pairs: [["==","égal à"],["!=","différent de"],["<=","inférieur ou égal"],[">","strictement supérieur"]], why: "Ces opérateurs donnent tous True ou False." },
    { t: "trous", q: "Complète pour afficher « Pair » si n est pair.", code: "n = 6\nif n ___ 2 == ___:\n    print(\"Pair\")", bank: ["%","//","0","1","="], a: [["%","0"]], expect: "Pair", why: "Un nombre est pair si le reste de sa division par 2 vaut 0 : n % 2 == 0." }
  ]},
  { title: "if, elif, else", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "note = 14\nif note >= 16:\n    print(\"TB\")\nelif note >= 12:\n    print(\"B\")\nelse:\n    print(\"Courage\")", run: 1, o: ["B","TB","Courage","B\nCourage"], why: "14 >= 16 est faux, 14 >= 12 est vrai : on fait ce bloc et on saute le reste." },
    { t: "qcm", q: "Et avec note = 8 ?", code: "note = 8\nif note >= 16:\n    print(\"TB\")\nelif note >= 12:\n    print(\"B\")\nelse:\n    print(\"Courage\")", run: 1, o: ["Courage","B","TB","Rien"], why: "Aucune condition n'est vraie : c'est le bloc else qui s'exécute." },
    { t: "qcm", q: "Avec if / elif / else, combien de blocs s'exécutent au maximum ?", o: ["Un seul","Tous ceux dont la condition est vraie","Deux","Aucun"], why: "Dès qu'une condition est vraie, Python fait son bloc et saute tous les suivants." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "x = 20\nif x > 5:\n    print(\"A\")\nif x > 10:\n    print(\"B\")", run: 1, o: ["A\nB","A","B","Rien"], why: "Ce sont deux if séparés (pas de elif) : chacun est testé, et les deux sont vrais." },
    { t: "ordre", q: "Remets dans l'ordre pour afficher le signe de n.", pre: ["n = -3"], lines: ["if n < 0:","    print(\"Négatif\")","elif n == 0:","    print(\"Nul\")","else:","    print(\"Positif\")"], expect: "Négatif", why: "On commence par if, puis elif, et else en dernier. Chaque print est sous sa condition." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "t = 25\nif t > 30:\n    print(\"chaud\")\nelif t > 20:\n    print(\"doux\")\nelse:\n    print(\"froid\")", a: ["doux"], run: 1, why: "25 > 30 est faux, 25 > 20 est vrai : « doux »." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["age = 15","if age >= 18:","    print(\"majeur\")","elif:","    print(\"mineur\")"], a: 3, why: "elif a besoin d'une condition. Pour « tous les autres cas », on écrit else:." }
  ]},
  { title: "and, or, not", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print(True and False)", run: 1, o: ["False","True","TrueFalse","Erreur"], why: "and n'est vrai que si les deux côtés sont vrais." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print(True or False)", run: 1, o: ["True","False","TrueFalse","Erreur"], why: "or est vrai dès qu'un des deux côtés est vrai." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "pv = 40\ncle = True\nif pv > 30 and cle:\n    print(\"Tu entres\")\nelse:\n    print(\"Reste dehors\")", run: 1, o: ["Tu entres","Reste dehors","Tu entres\nReste dehors","Erreur"], why: "40 > 30 est vrai et cle vaut True : les deux sont vrais." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "x = 7\nprint(not x > 5)", run: 1, o: ["False","True","7","Erreur"], why: "x > 5 est vrai, et not inverse : on obtient False." },
    { t: "trous", q: "Complète pour afficher OK si x est entre 1 et 10 (inclus).", code: "x = 4\nif x >= 1 ___ x <= ___:\n    print(\"OK\")", bank: ["and","or","10","9","not"], a: [["and","10"]], expect: "OK", why: "Il faut les deux conditions à la fois : and. Et <= 10 inclut 10." },
    { t: "paires", q: "Associe chaque expression à son sens.", pairs: [["a and b","les deux sont vrais"],["a or b","au moins un est vrai"],["not a","l'inverse de a"],["a == b","a et b sont égaux"]], why: "and : les deux ; or : au moins un ; not : l'inverse." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "a = 3\nb = 8\nif a > 5 or b > 5:\n    print(\"oui\")\nelse:\n    print(\"non\")", a: ["oui"], run: 1, why: "a > 5 est faux mais b > 5 est vrai : avec or, ça suffit." }
  ]},
  { title: "Écris ton code", ex: [
    { t: "fonction", q: "Écris la fonction signe.", enonce: "signe(n) renvoie le texte \"positif\", \"négatif\" ou \"nul\" selon le nombre n.", start: "def signe(n):\n    ", tests: [["signe(5)","'positif'"],["signe(-2)","'négatif'"],["signe(0)","'nul'"]], sol: "def signe(n):\n    if n > 0:\n        return \"positif\"\n    elif n < 0:\n        return \"négatif\"\n    else:\n        return \"nul\"", why: "Trois cas : if, elif, else. Attention à l'orthographe exacte des textes renvoyés." },
    { t: "fonction", q: "Écris la fonction est_majeur.", enonce: "est_majeur(age) renvoie True si age vaut au moins 18, False sinon.", start: "def est_majeur(age):\n    ", tests: [["est_majeur(18)","True"],["est_majeur(17)","False"],["est_majeur(40)","True"]], sol: "def est_majeur(age):\n    return age >= 18", why: "age >= 18 est déjà un booléen : on peut le renvoyer directement, sans if." },
    { t: "fonction", q: "Écris la fonction mention.", enonce: "mention(note) renvoie \"TB\" si note ≥ 16, \"B\" si note ≥ 14, \"AB\" si note ≥ 12, et \"\" (texte vide) sinon.", start: "def mention(note):\n    ", tests: [["mention(17)","'TB'"],["mention(16)","'TB'"],["mention(14.5)","'B'"],["mention(12)","'AB'"],["mention(8)","''"]], sol: "def mention(note):\n    if note >= 16:\n        return \"TB\"\n    elif note >= 14:\n        return \"B\"\n    elif note >= 12:\n        return \"AB\"\n    return \"\"", why: "On teste du plus grand au plus petit seuil : le premier test vrai donne la mention." },
    { t: "tableau", q: "Pour chaque valeur de n, qu'affiche le programme ?", code: "if n % 3 == 0:\n    print(\"A\")\nelif n % 2 == 0:\n    print(\"B\")\nelse:\n    print(\"C\")", cols: ["n","affichage"], rows: [["9","?A"],["4","?B"],["6","?A"],["7","?C"]], why: "6 est divisible par 3 ET par 2, mais le premier test vrai l'emporte : A.", noanim: 1 }
  ]}
  ]
},
{
  id: "while", title: "La boucle while", color: "#0b6b85", mission: "/boucle-while/",
  lessons: [
  { title: "Tant que…", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "x = 1\nwhile x < 20:\n    x = x * 2\nprint(x)", run: 1, o: ["32","16","20","64"], why: "x vaut 1, 2, 4, 8, 16, puis 32. 32 < 20 est faux : la boucle s'arrête." },
    { t: "qcm", q: "Quand une boucle while s'arrête-t-elle ?", o: ["Quand sa condition devient fausse","Après 10 tours","Quand on arrive à la fin de la liste","Jamais"], why: "while veut dire « tant que » : on répète tant que la condition est vraie." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "n = 10\nwhile n > 0:\n    n = n - 3\nprint(n)", run: 1, o: ["-2","0","1","-3"], why: "n vaut 10, 7, 4, 1, puis -2. -2 > 0 est faux : on sort." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "c = 0\nn = 100\nwhile n > 1:\n    n = n // 2\n    c = c + 1\nprint(c)", a: ["6"], run: 1, why: "100, 50, 25, 12, 6, 3, 1 : six divisions avant d'arriver à 1." },
    { t: "trous", q: "Complète pour afficher 0, 1 et 2.", code: "i = 0\nwhile i ___ 3:\n    print(i)\n    i = i + ___", bank: ["<",">","1","0","=="], a: [["<","1"]], expect: "0\n1\n2", why: "On continue tant que i < 3, et on n'oublie pas d'augmenter i : sinon la boucle ne s'arrête jamais." },
    { t: "qcm", q: "Pourquoi ce programme ne s'arrête-t-il jamais ?", code: "i = 0\nwhile i < 5:\n    print(i)", o: ["i ne change jamais : i < 5 reste toujours vrai","Il manque un else","print est interdit dans une boucle","range est obligatoire"], why: "Une boucle while doit modifier quelque chose qui finira par rendre la condition fausse : ici, i = i + 1." },
    { t: "ordre", q: "Remets dans l'ordre pour afficher 3.", lines: ["n = 0","while n < 3:","    n = n + 1","print(n)"], expect: "3", why: "print n'est pas décalé : il s'exécute une seule fois, après la boucle." }
  ]},
  { title: "for ou while ?", ex: [
    { t: "qcm", q: "Quand préfère-t-on while à for ?", o: ["Quand on ne sait pas à l'avance combien de tours il faudra","Quand on parcourt une liste","Quand on veut exactement 10 tours","Jamais : c'est pareil"], why: "for : nombre de tours connu (range, liste). while : on s'arrête quand une condition change." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "s = 0\ni = 1\nwhile s < 10:\n    s = s + i\n    i = i + 1\nprint(i)", run: 1, o: ["5","4","10","6"], why: "s vaut 1, 3, 6, 10 ; i vaut alors 5. 10 < 10 est faux : on sort." },
    { t: "saisie", q: "Une épargne de 100 € gagne 10 % par an (arrondi à l'euro inférieur). Qu'affiche ce programme ?", code: "capital = 100\nannees = 0\nwhile capital < 200:\n    capital = capital + capital // 10\n    annees = annees + 1\nprint(annees)", a: ["8"], run: 1, why: "110, 121, 133, 146, 160, 176, 193, 212 : il faut 8 ans pour doubler." },
    { t: "tableau", q: "Remplis le tableau de suivi.", code: "n = 13\nwhile n > 0:\n    n = n // 2", cols: ["tour","n > 0 ?","n après le tour"], rows: [["1","?True","?6"],["2","?True","?3"],["3","?True","?1"],["4","?True","?0"],["fin","?False","0"]], why: "On teste la condition AVANT chaque tour. Quand n vaut 0, n > 0 est faux : on sort." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["i = 10","while i > 0","    i = i - 1"], a: 1, why: "Comme for et if, while se termine par deux-points :" },
    { t: "fonction", q: "Écris la fonction nb_chiffres.", enonce: "nb_chiffres(n) renvoie le nombre de chiffres de l'entier n ≥ 1 (utilise une boucle while et //).", start: "def nb_chiffres(n):\n    ", tests: [["nb_chiffres(7)","1"],["nb_chiffres(10)","2"],["nb_chiffres(2026)","4"],["nb_chiffres(999)","3"]], interdit: [["\\blen\\s*\\(\\s*str","len(str(n)) est interdit ici : utilise une boucle while et des divisions par 10."]], sol: "def nb_chiffres(n):\n    c = 0\n    while n > 0:\n        n = n // 10\n        c = c + 1\n    return c", why: "Chaque division entière par 10 enlève un chiffre ; on compte les divisions jusqu'à 0." },
    { t: "fonction", q: "Écris la fonction puissance2.", enonce: "puissance2(n) renvoie la plus petite puissance de 2 supérieure ou égale à n (n ≥ 1).", start: "def puissance2(n):\n    ", tests: [["puissance2(1)","1"],["puissance2(5)","8"],["puissance2(8)","8"],["puissance2(100)","128"]], sol: "def puissance2(n):\n    p = 1\n    while p < n:\n        p = p * 2\n    return p", why: "On double p tant qu'il est trop petit : on ne sait pas à l'avance combien de fois, d'où while." }
  ]},
  { title: "Algorithmes avec while", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "l = [3, 8, 1, 9]\ni = 0\nwhile i < len(l) and l[i] != 1:\n    i = i + 1\nprint(i)", run: 1, o: ["2","3","1","4"], why: "On avance tant qu'on n'a pas trouvé 1 : il est à l'indice 2." },
    { t: "qcm", q: "Dans while i < len(l) and l[i] != x, pourquoi tester i < len(l) en premier ?", o: ["Pour ne pas lire une case qui n'existe pas (IndexError)","Pour aller plus vite","Ça ne change rien","Parce que and est obligatoire"], why: "Si i < len(l) est faux, Python ne calcule pas la suite du and : l[i] n'est jamais lu hors de la liste." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "a = 48\nb = 18\nwhile b != 0:\n    a, b = b, a % b\nprint(a)", a: ["6"], run: 1, why: "C'est l'algorithme d'Euclide : il calcule le PGCD de 48 et 18, qui vaut 6." },
    { t: "tableau", q: "Remplis le suivi de l'algorithme d'Euclide.", code: "a = 48\nb = 18\nwhile b != 0:\n    a, b = b, a % b", cols: ["tour","a","b"], rows: [["avant","48","18"],["1","?18","?12"],["2","?12","?6"],["3","?6","?0"]], why: "À chaque tour, a reçoit b et b reçoit le reste de a par b. On s'arrête quand b vaut 0." },
    { t: "fonction", q: "Écris la fonction premier_negatif.", enonce: "premier_negatif(l) renvoie l'indice du premier nombre négatif de la liste l, ou -1 s'il n'y en a pas. Utilise une boucle while.", start: "def premier_negatif(l):\n    ", tests: [["premier_negatif([4, -2, -7])","1"],["premier_negatif([1, 2])","-1"],["premier_negatif([])","-1"],["premier_negatif([-1])","0"]], sol: "def premier_negatif(l):\n    i = 0\n    while i < len(l) and l[i] >= 0:\n        i = i + 1\n    if i == len(l):\n        return -1\n    return i", why: "On avance tant qu'on est dans la liste et que la valeur n'est pas négative. Si on est sorti de la liste : -1." }
  ]}
  ]
},
{
  id: "listes", title: "Les listes", color: "#2364d2", mission: "/listes/",
  lessons: [
  { title: "La boîte à cases", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "sac = [\"épée\", \"potion\", \"clé\"]\nprint(sac[0])", run: 1, o: ["épée","potion","clé","Erreur"], why: "Les cases sont numérotées à partir de 0 : sac[0] est la première case." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "sac = [\"épée\", \"potion\", \"clé\"]\nprint(sac[2])", run: 1, o: ["clé","potion","épée","Erreur"], why: "Indices 0, 1, 2 : sac[2] est la troisième case." },
    { t: "qcm", q: "Quel est l'indice de la première case d'une liste ?", o: ["0","1","-1","Ça dépend de la liste"], why: "En Python, on compte toujours les cases à partir de 0." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "pieces = [5, 8, 2, 9]\nprint(len(pieces))", a: ["4","quatre"], run: 1, why: "len compte les cases : il y en a 4 (indices 0 à 3)." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "pieces = [5, 8, 2, 9]\nprint(pieces[-1])", run: 1, o: ["9","5","2","Erreur"], why: "L'indice -1 désigne la dernière case." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["pieces = [5, 8, 2]","print(pieces[3])"], a: 1, why: "3 cases : indices 0, 1, 2. La case n°3 n'existe pas : erreur IndexError." },
    { t: "paires", q: "Associe chaque expression à son sens (l est une liste).", pairs: [["l[0]","la première case"],["l[-1]","la dernière case"],["len(l)","le nombre de cases"],["l[1]","la deuxième case"]], why: "On compte à partir de 0, et -1 part de la fin." }
  ]},
  { title: "Modifier, ajouter, enlever", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "sac = [\"épée\", \"potion\"]\nsac[1] = \"bouclier\"\nprint(sac)", run: 1, o: ["['épée', 'bouclier']","['épée', 'potion']","['bouclier', 'potion']","Erreur"], why: "sac[1] = ... remplace le contenu de la case n°1. Les autres cases ne bougent pas." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "sac = []\nsac.append(\"clé\")\nsac.append(\"arc\")\nprint(len(sac))", run: 1, o: ["2","0","1","Erreur"], why: "On part d'une liste vide et append ajoute une case au bout, deux fois." },
    { t: "trous", q: "Ajoute \"potion\" au bout du sac.", code: "sac = [\"épée\"]\nsac.___(\"potion\")\nprint(sac)", bank: ["append","pop","add","len"], a: [["append"]], expect: "['épée', 'potion']", why: "append ajoute une case au bout de la liste." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "l = [4, 7, 1]\nx = l.pop()\nprint(x)", a: ["1"], run: 1, why: "pop() enlève la dernière case et renvoie son contenu : 1." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "l = [4, 7, 1]\nl.pop()\nprint(l)", run: 1, o: ["[4, 7]","[7, 1]","[4, 7, 1]","[1]"], why: "pop() a retiré la dernière case : il reste [4, 7]." },
    { t: "ordre", q: "Remets dans l'ordre pour afficher ['épée', 'clé'].", lines: ["sac = []","sac.append(\"épée\")","sac.append(\"clé\")","print(sac)"], expect: "['épée', 'clé']", why: "On crée la liste vide, on ajoute dans l'ordre voulu, puis on affiche." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["sac = [\"épée\", \"clé\"]","sac.append[\"arc\"]","print(sac)"], a: 1, why: "append est une méthode : on l'appelle avec des parenthèses, sac.append(\"arc\")." }
  ]},
  { title: "Parcourir et le piège", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "notes = [12, 17, 9]\nm = notes[0]\nfor n in notes:\n    if n > m:\n        m = n\nprint(m)", run: 1, o: ["17","12","9","38"], why: "m garde la plus grande valeur vue jusqu'ici : c'est la recherche du maximum." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "l = [3, 1, 4]\nfor i in range(len(l)):\n    l[i] = l[i] * 2\nprint(l)", run: 1, o: ["[6, 2, 8]","[3, 1, 4]","[6]","16"], why: "Avec les indices i, on peut modifier chaque case : elles sont toutes doublées." },
    { t: "trous", q: "Complète pour afficher chaque case, grâce à son indice.", code: "l = [3, 1, 4]\nfor i in range(___(l)):\n    print(l[___])", bank: ["len","i","max","0","l"], a: [["len","i"]], expect: "3\n1\n4", why: "range(len(l)) donne les indices 0, 1, 2 ; l[i] est la case n°i." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "a = [1, 2]\nb = a\nb.append(3)\nprint(a)", run: 1, o: ["[1, 2, 3]","[1, 2]","[3]","Erreur"], why: "b = a ne copie pas la liste : a et b sont deux noms pour la même liste." },
    { t: "qcm", q: "Et maintenant ?", code: "a = [1, 2]\nb = list(a)\nb.append(3)\nprint(a)", run: 1, o: ["[1, 2]","[1, 2, 3]","[3]","Erreur"], why: "list(a) fabrique une nouvelle liste : modifier b ne touche plus a." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "l = [4, 6, 10]\nprint(sum(l) // len(l))", a: ["6"], run: 1, why: "sum(l) vaut 20, len(l) vaut 3, et 20 // 3 = 6 (division entière)." },
    { t: "paires", q: "Associe chaque ligne à ce qu'elle fait.", pairs: [["for x in l","parcourt les valeurs"],["for i in range(len(l))","parcourt les indices"],["b = a","même liste, deux noms"],["b = list(a)","une vraie copie"]], why: "Les indices servent à modifier les cases. Pour copier une liste, on utilise list(a)." }
  ]},
  { title: "Écris ton code", ex: [
    { t: "fonction", q: "Écris la fonction maximum, sans utiliser max.", enonce: "maximum(l) renvoie la plus grande valeur de la liste l (non vide).", start: "def maximum(l):\n    ", tests: [["maximum([3, 9, 2])","9"],["maximum([-5])","-5"],["maximum([-3, -8, -1])","-1"],["maximum([4, 4])","4"]], interdit: [["\\bmax\\s*\\(","max(…) est interdit ici : écris toi-même la recherche du maximum."],["\\bsorted\\s*\\(|\\.sort\\s*\\(","Le tri est interdit ici : fais un seul parcours de la liste."]], sol: "def maximum(l):\n    m = l[0]\n    for x in l:\n        if x > m:\n            m = x\n    return m", why: "On part de la première valeur (pas de 0 : la liste peut être toute négative !) et on garde la plus grande vue." },
    { t: "fonction", q: "Écris la fonction moyenne.", enonce: "moyenne(l) renvoie la moyenne des nombres de la liste l (non vide).", start: "def moyenne(l):\n    ", tests: [["moyenne([10, 20])","15.0"],["moyenne([12])","12.0"],["moyenne([1, 2, 3, 4])","2.5"]], sol: "def moyenne(l):\n    s = 0\n    for x in l:\n        s = s + x\n    return s / len(l)", why: "La somme divisée par le nombre de valeurs. / donne toujours un flottant : 15.0." },
    { t: "fonction", q: "Écris la fonction indice.", enonce: "indice(l, x) renvoie l'indice de la première case qui contient x, ou -1 si x n'est pas dans l.", start: "def indice(l, x):\n    ", tests: [["indice([5, 8, 2], 8)","1"],["indice([5, 8, 2], 7)","-1"],["indice([4, 4], 4)","0"],["indice([], 1)","-1"]], interdit: [["\\.index\\s*\\(","La méthode index est interdite ici : parcours la liste avec les indices."]], sol: "def indice(l, x):\n    for i in range(len(l)):\n        if l[i] == x:\n            return i\n    return -1", why: "On parcourt les indices ; return i arrête la fonction dès qu'on trouve. Le return -1 est APRÈS la boucle." },
    { t: "fonction", q: "Écris la fonction doubles.", enonce: "doubles(l) renvoie une NOUVELLE liste qui contient le double de chaque valeur de l.", start: "def doubles(l):\n    ", tests: [["doubles([1, 5, 2])","[2, 10, 4]"],["doubles([])","[]"],["doubles([-3])","[-6]"]], sol: "def doubles(l):\n    res = []\n    for x in l:\n        res.append(x * 2)\n    return res", why: "On part d'une liste vide et on ajoute avec append. (Avec une liste en compréhension : return [x * 2 for x in l].)" }
  ]}
  ]
},
{
  id: "listes2", title: "Compréhension et tableaux", color: "#1d4fa8", mission: "/listes/",
  lessons: [
  { title: "Listes en compréhension", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print([x * 2 for x in [1, 2, 3]])", run: 1, o: ["[2, 4, 6]","[1, 2, 3, 1, 2, 3]","12","[x * 2]"], why: "Pour chaque x de la liste, on met x * 2 dans la nouvelle liste.", noanim: 1 },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print([x for x in range(6) if x % 2 == 0])", run: 1, o: ["[0, 2, 4]","[2, 4, 6]","[1, 3, 5]","[0, 2, 4, 6]"], why: "Le if filtre : on ne garde que les x pairs de 0 à 5.", noanim: 1 },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "print(len([c for c in \"banane\" if c == \"a\"]))", a: ["2"], run: 1, why: "On garde les lettres égales à \"a\" : il y en a 2 dans banane.", noanim: 1 },
    { t: "trous", q: "Complète pour obtenir les carrés de 0 à 3.", code: "carres = [___ for x in range(4)]\nprint(carres)", bank: ["x * x","x","x + x","range"], a: [["x * x"]], expect: "[0, 1, 4, 9]", why: "L'expression avant for dit ce qu'on met dans la liste : ici x * x.", noanim: 1 },
    { t: "qcm", q: "Quelle compréhension fabrique la même liste que ce programme ?", code: "l = []\nfor x in range(5):\n    if x > 2:\n        l.append(x)", o: ["[x for x in range(5) if x > 2]","[x > 2 for x in range(5)]","[range(5) if x > 2]","[x for x in range(5)]"], why: "[expression for x in … if condition] remplace la boucle avec append." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print([len(m) for m in [\"a\", \"bb\", \"ccc\"]])", run: 1, o: ["[1, 2, 3]","3","['a', 'bb', 'ccc']","6"], why: "Pour chaque mot m, on met len(m) dans la liste.", noanim: 1 },
    { t: "fonction", q: "Écris la fonction positifs.", enonce: "positifs(l) renvoie la liste des nombres strictement positifs de l, dans le même ordre.", start: "def positifs(l):\n    return ", tests: [["positifs([3, -1, 0, 5])","[3, 5]"],["positifs([])","[]"],["positifs([-2, -8])","[]"]], sol: "def positifs(l):\n    return [x for x in l if x > 0]", why: "Une compréhension avec un filtre : [x for x in l if x > 0]." }
  ]},
  { title: "Tableaux à deux dimensions", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "t = [[1, 2, 3], [4, 5, 6]]\nprint(t[1][0])", run: 1, o: ["4","2","1","5"], why: "t[1] est la 2e ligne [4, 5, 6], et sa case n°0 vaut 4. On lit t[ligne][colonne].", noanim: 1 },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "t = [[1, 2, 3], [4, 5, 6]]\nprint(len(t), len(t[0]))", run: 1, o: ["2 3","3 2","6","2 2"], why: "len(t) compte les lignes (2), len(t[0]) les colonnes de la première ligne (3).", noanim: 1 },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "t = [[1, 2, 3], [4, 5, 6]]\nprint(t[0][2] + t[1][1])", a: ["8"], run: 1, why: "t[0][2] vaut 3 et t[1][1] vaut 5 : 3 + 5 = 8.", noanim: 1 },
    { t: "trous", q: "Remplace le 3 par 9.", code: "t = [[1, 2], [3, 4]]\nt[___][___] = 9\nprint(t)", bank: ["0","1","2","1"], a: [["1","0"]], expect: "[[1, 2], [9, 4]]", why: "Le 3 est sur la ligne 1, dans la colonne 0 : t[1][0].", noanim: 1 },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "grille = [[0] * 3 for i in range(2)]\nprint(grille)", run: 1, o: ["[[0, 0, 0], [0, 0, 0]]","[[0, 0], [0, 0], [0, 0]]","[0, 0, 0, 0, 0, 0]","[[0, 0, 0]]"], why: "2 lignes, chacune faite de 3 zéros. C'est la bonne façon de créer une grille.", noanim: 1 },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "t = [[1, 2, 3], [4, 5, 6]]\ns = 0\nfor ligne in t:\n    for x in ligne:\n        s = s + x\nprint(s)", run: 1, o: ["21","6","15","[6, 15]"], why: "Deux boucles imbriquées : on parcourt chaque ligne, puis chaque case de la ligne.", noanim: 1 },
    { t: "fonction", q: "Écris la fonction somme_tableau.", enonce: "somme_tableau(t) renvoie la somme de toutes les cases du tableau à deux dimensions t.", start: "def somme_tableau(t):\n    ", tests: [["somme_tableau([[1, 2], [3, 4]])","10"],["somme_tableau([[5]])","5"],["somme_tableau([[1, 2, 3], [], [4]])","10"]], sol: "def somme_tableau(t):\n    s = 0\n    for ligne in t:\n        for x in ligne:\n            s = s + x\n    return s", why: "Deux boucles imbriquées et un accumulateur." },
    { t: "fonction", q: "Écris la fonction colonne.", enonce: "colonne(t, j) renvoie la liste des valeurs de la colonne n°j du tableau t.", start: "def colonne(t, j):\n    ", tests: [["colonne([[1, 2], [3, 4], [5, 6]], 0)","[1, 3, 5]"],["colonne([[1, 2], [3, 4], [5, 6]], 1)","[2, 4, 6]"]], sol: "def colonne(t, j):\n    return [ligne[j] for ligne in t]", why: "Dans chaque ligne, on prend la case n°j." }
  ]}
  ]
},
{
  id: "tuples", title: "Les tuples", color: "#4a5a78", mission: "/tuples/",
  lessons: [
  { title: "La boîte scellée", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "pos = (3, 5)\nprint(pos[0])", run: 1, o: ["3","5","(3, 5)","Erreur"], why: "Comme une liste, un tuple a des indices qui commencent à 0." },
    { t: "qcm", q: "Quelle est la grande différence entre un tuple et une liste ?", o: ["On ne peut pas modifier un tuple","Un tuple ne contient que des nombres","Un tuple n'a pas d'indices","Il n'y en a aucune"], why: "Un tuple est scellé : une fois créé, on ne peut ni changer, ni ajouter, ni enlever une case." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["pos = (3, 5)","pos[0] = 4","print(pos)"], a: 1, why: "On ne peut pas modifier une case d'un tuple : erreur TypeError." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "t = (7, 2, 9)\nprint(len(t))", a: ["3","trois"], run: 1, why: "len marche aussi avec les tuples : 3 valeurs." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "hero = (\"Lina\", 15, True)\nprint(hero[-1])", run: 1, o: ["True","Lina","15","Erreur"], why: "Un tuple peut mélanger les types. L'indice -1 donne la dernière valeur." },
    { t: "qcm", q: "Quelle ligne crée un tuple ?", o: ["t = (3, 5)","t = [3, 5]","t = \"3, 5\"","t = 3 5"], why: "Les parenthèses et la virgule font un tuple. Les crochets font une liste." },
    { t: "paires", q: "Associe chaque valeur à son type.", pairs: [["(1, 2)","tuple"],["[1, 2]","list"],["\"12\"","str"],["12","int"]], why: "( ) pour un tuple, [ ] pour une liste, des guillemets pour un texte." }
  ]},
  { title: "Déballer", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "x, y = (3, 5)\nprint(y)", run: 1, o: ["5","3","(3, 5)","Erreur"], why: "On déballe le tuple : x reçoit 3 et y reçoit 5." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "pos = (2, 7)\nx, y = pos\nprint(x + y)", run: 1, o: ["9","27","(2, 7)","Erreur"], why: "x vaut 2, y vaut 7, et 2 + 7 = 9." },
    { t: "trous", q: "Déballe pos dans x et y.", code: "pos = (4, 9)\n___, ___ = pos\nprint(x)", bank: ["x","y","pos","4"], a: [["x","y"]], expect: "4", why: "x, y = pos range la 1re valeur dans x et la 2e dans y." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "couleur = (255, 0, 0)\nr, v, b = couleur\nprint(r + v)", a: ["255"], run: 1, why: "r vaut 255, v vaut 0 : 255 + 0 = 255. (255, 0, 0), c'est du rouge !" },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["pos = (3, 5)","x, y, z = pos","print(x)"], a: 1, why: "Il y a 2 valeurs pour 3 boîtes : erreur ValueError. Il faut autant de noms que de valeurs." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "t = (1, 2) + (3,)\nprint(t)", run: 1, o: ["(1, 2, 3)","(1, 2, (3,))","(6,)","Erreur"], why: "+ colle deux tuples en un nouveau tuple. (3,) est un tuple d'une seule valeur : la virgule compte !" },
    { t: "ordre", q: "Remets dans l'ordre pour afficher 6 2.", lines: ["pos = (2, 6)","x, y = pos","print(y, x)"], expect: "6 2", why: "On crée le tuple, on le déballe, puis on affiche y avant x." }
  ]},
  { title: "Tuples et boucles", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "for v in (3, 1, 2):\n    print(v)", run: 1, o: ["3\n1\n2","1\n2\n3","(3, 1, 2)","6"], why: "On parcourt un tuple comme une liste, dans l'ordre des cases." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "points = [(0, 0), (2, 3)]\nprint(points[1][0])", run: 1, o: ["2","3","0","(2, 3)"], why: "points[1] est le tuple (2, 3), et sa case n°0 vaut 2." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "points = [(1, 2), (3, 4)]\ntotal = 0\nfor p in points:\n    total = total + p[1]\nprint(total)", a: ["6"], run: 1, why: "p[1] est la 2e valeur de chaque point : 2 + 4 = 6." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "t = (5, 8, 2)\nprint(max(t))", run: 1, o: ["8","5","2","15"], why: "max donne la plus grande valeur, pour un tuple comme pour une liste." },
    { t: "qcm", q: "Pourquoi ranger une position (x, y) dans un tuple ?", o: ["Pour être sûr qu'elle ne sera pas modifiée par erreur","Parce qu'une liste ne peut pas contenir de nombres","Parce que c'est obligatoire en Python","Pour qu'elle s'affiche en couleur"], why: "Un tuple protège des données qui vont ensemble et ne doivent pas changer." },
    { t: "trous", q: "Complète pour afficher 1 (la dernière valeur).", code: "t = (4, 7, 1)\nprint(t[___])", bank: ["2","3","1","0"], a: [["2"]], expect: "1", why: "3 cases : indices 0, 1, 2. La dernière est t[2] (ou t[-1])." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print(3 in (1, 2, 3))", run: 1, o: ["True","False","3","Erreur"], why: "in teste si une valeur est dans le tuple." }
  ]}
  ]
},
{
  id: "dico", title: "Les dictionnaires", color: "#b0287a", mission: "/dictionnaires/",
  lessons: [
  { title: "Les tiroirs", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "hero = {\"nom\": \"Lina\", \"pv\": 50}\nprint(hero[\"pv\"])", run: 1, o: ["50","pv","Lina","Erreur"], why: "On ouvre le tiroir par son étiquette (sa clé) : hero[\"pv\"] vaut 50." },
    { t: "qcm", q: "Dans {\"pv\": 50}, que désigne \"pv\" ?", o: ["La clé (l'étiquette du tiroir)","La valeur","L'indice 0","Le nom du dictionnaire"], why: "Un dictionnaire associe des clés à des valeurs : \"pv\" est la clé, 50 la valeur." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "hero = {\"nom\": \"Lina\", \"pv\": 50}\nprint(hero[\"nom\"])", run: 1, o: ["Lina","nom","50","Erreur"], why: "La clé \"nom\" ouvre le tiroir qui contient \"Lina\"." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["hero = {\"nom\": \"Lina\", \"pv\": 50}","print(hero[\"force\"])"], a: 1, why: "La clé \"force\" n'existe pas : erreur KeyError." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "hero = {\"nom\": \"Lina\", \"pv\": 50}\nprint(len(hero))", a: ["2","deux"], run: 1, why: "len compte les clés : \"nom\" et \"pv\"." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "sac = {\"potion\": 2}\nprint(\"clé\" in sac)", run: 1, o: ["False","True","0","Erreur"], why: "in teste si une clé existe. Il n'y a pas de tiroir \"clé\"." },
    { t: "paires", q: "Associe chaque expression à son sens (d est un dictionnaire).", pairs: [["{}","un dictionnaire vide"],["d[\"a\"]","la valeur de la clé \"a\""],["len(d)","le nombre de clés"],["\"a\" in d","la clé \"a\" existe ?"]], why: "On accède aux valeurs par leur clé, pas par un numéro." }
  ]},
  { title: "Ranger et modifier", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "hero = {\"pv\": 50}\nhero[\"pv\"] = hero[\"pv\"] - 10\nprint(hero[\"pv\"])", run: 1, o: ["40","50","-10","Erreur"], why: "On lit 50, on enlève 10, et on range 40 dans le même tiroir." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "hero = {\"pv\": 50}\nhero[\"or\"] = 12\nprint(len(hero))", run: 1, o: ["2","1","12","Erreur"], why: "Ranger une valeur avec une nouvelle clé crée un nouveau tiroir." },
    { t: "trous", q: "Ajoute une potion au stock.", code: "stock = {\"potion\": 3}\nstock[___] = stock[\"potion\"] + ___\nprint(stock)", bank: ["\"potion\"","1","potion","3"], a: [["\"potion\"","1"]], expect: "{'potion': 4}", why: "La clé est un texte : il faut les guillemets. stock[\"potion\"] passe de 3 à 4." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "d = {\"a\": 1, \"b\": 2}\nd[\"a\"] = 5\nprint(d[\"a\"] + d[\"b\"])", a: ["7"], run: 1, why: "d[\"a\"] vaut maintenant 5, et 5 + 2 = 7." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "hero = {\"pv\": 50}\nprint(hero.get(\"force\", 0))", run: 1, o: ["0","50","None","Erreur"], why: "get renvoie la valeur si la clé existe, sinon la valeur par défaut (ici 0), sans erreur." },
    { t: "ordre", q: "Remets dans l'ordre pour afficher {'Lina': 15, 'Sam': 12}.", lines: ["notes = {}","notes[\"Lina\"] = 15","notes[\"Sam\"] = 12","print(notes)"], expect: "{'Lina': 15, 'Sam': 12}", why: "On part d'un dictionnaire vide et on ajoute les clés une par une." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["d = {\"a\": 1, \"b\": 2}","print(d[0])"], a: 1, why: "Un dictionnaire n'a pas de numéros de cases : 0 n'est pas une clé. Erreur KeyError." }
  ]},
  { title: "Parcourir", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "prix = {\"épée\": 3, \"arc\": 5}\nfor k in prix:\n    print(k)", run: 1, o: ["épée\narc","3\n5","épée 3\narc 5","8"], why: "Parcourir un dictionnaire donne ses clés." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "prix = {\"épée\": 3, \"arc\": 5}\ntotal = 0\nfor v in prix.values():\n    total = total + v\nprint(total)", run: 1, o: ["8","2","35","Erreur"], why: "values() donne les valeurs : 3 + 5 = 8." },
    { t: "trous", q: "Complète pour afficher chaque objet avec son prix.", code: "prix = {\"épée\": 3, \"arc\": 5}\nfor nom, p in prix.___():\n    print(nom, p)", bank: ["items","keys","values","get"], a: [["items"]], expect: "épée 3\narc 5", why: "items() donne les couples (clé, valeur), qu'on déballe dans nom et p." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "mots = [\"a\", \"b\", \"a\"]\nc = {}\nfor m in mots:\n    if m in c:\n        c[m] = c[m] + 1\n    else:\n        c[m] = 1\nprint(c[\"a\"])", a: ["2"], run: 1, why: "C'est un compteur : \"a\" apparaît 2 fois dans la liste." },
    { t: "paires", q: "Associe chaque méthode à ce qu'elle donne.", pairs: [["d.keys()","les clés"],["d.values()","les valeurs"],["d.items()","les couples (clé, valeur)"],["d.get(k, 0)","la valeur, ou 0 si absente"]], why: "Ces méthodes sont au programme de 1re NSI." },
    { t: "qcm", q: "Quand choisir un dictionnaire plutôt qu'une liste ?", o: ["Pour retrouver une valeur par son nom","Pour ranger des valeurs numérotées 0, 1, 2","Pour ne rien pouvoir modifier","Pour stocker un seul nombre"], why: "Liste : on cherche par numéro. Dictionnaire : on cherche par étiquette." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "stock = {\"potion\": 2, \"clé\": 0}\nfor k, v in stock.items():\n    if v > 0:\n        print(k)", run: 1, o: ["potion","clé","potion\nclé","2"], why: "Seule la potion a une valeur supérieure à 0." }
  ]},
  { title: "Écris ton code", ex: [
    { t: "fonction", q: "Écris la fonction total.", enonce: "total(stock) renvoie la somme des valeurs du dictionnaire stock.", start: "def total(stock):\n    ", tests: [["total({\"potion\": 3, \"clé\": 1})","4"],["total({})","0"],["total({\"or\": 50})","50"]], sol: "def total(stock):\n    s = 0\n    for v in stock.values():\n        s = s + v\n    return s", why: "values() donne les valeurs ; on les additionne avec un accumulateur." },
    { t: "fonction", q: "Écris la fonction compte_lettres.", enonce: "compte_lettres(mot) renvoie un dictionnaire qui associe à chaque lettre son nombre d'apparitions.", start: "def compte_lettres(mot):\n    ", tests: [["compte_lettres(\"papa\")","{'p': 2, 'a': 2}"],["compte_lettres(\"\")","{}"],["compte_lettres(\"nsi\")","{'n': 1, 's': 1, 'i': 1}"]], sol: "def compte_lettres(mot):\n    d = {}\n    for c in mot:\n        if c in d:\n            d[c] = d[c] + 1\n        else:\n            d[c] = 1\n    return d", why: "Le compteur classique : si la clé existe, on ajoute 1, sinon on crée la clé avec 1." },
    { t: "fonction", q: "Écris la fonction meilleur.", enonce: "meilleur(notes) reçoit un dictionnaire non vide {prénom: note} et renvoie le prénom qui a la meilleure note.", start: "def meilleur(notes):\n    ", tests: [["meilleur({\"Lina\": 15, \"Sam\": 17, \"Zoé\": 12})","'Sam'"],["meilleur({\"Lina\": 9})","'Lina'"]], sol: "def meilleur(notes):\n    best = None\n    for nom, n in notes.items():\n        if best is None or n > notes[best]:\n            best = nom\n    return best", why: "On parcourt les couples (clé, valeur) et on garde la clé dont la valeur est la plus grande." },
    { t: "tableau", q: "Remplis le dictionnaire après chaque tour.", code: "d = {}\nfor m in [\"a\", \"b\", \"a\"]:\n    d[m] = d.get(m, 0) + 1", cols: ["tour","m","d"], rows: [["1","a","?{'a': 1}"],["2","b","?{'a': 1, 'b': 1}"],["3","a","?{'a': 2, 'b': 1}"]], why: "get(m, 0) donne 0 si la clé n'existe pas encore. Écris le dictionnaire comme Python l'affiche." }
  ]}
  ]
},
{
  id: "fonc", title: "Les fonctions", color: "#237a35", mission: "/fonctions/",
  lessons: [
  { title: "La recette", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "def double(x):\n    return x * 2\nprint(double(4))", run: 1, o: ["8","4","x * 2","Erreur"], why: "double(4) range 4 dans x et renvoie 4 × 2 = 8." },
    { t: "qcm", q: "Que fait la ligne def ... : ?", o: ["Elle écrit la recette, sans l'exécuter","Elle exécute la fonction","Elle affiche le résultat","Elle crée une liste"], why: "def définit la fonction. Son code ne tourne que quand on l'appelle." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "def salut():\n    print(\"Bonjour\")\nprint(\"Fin\")", run: 1, o: ["Fin","Bonjour\nFin","Bonjour","Rien"], why: "La fonction salut n'est jamais appelée : seul « Fin » s'affiche." },
    { t: "trous", q: "Complète pour que la fonction renvoie le carré de x.", code: "def carre(x):\n    ___ x * x\nprint(carre(5))", bank: ["return","print","def","x"], a: [["return"]], expect: "25", why: "return renvoie le résultat à celui qui a appelé la fonction." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["def double(x)","    return x * 2","print(double(3))"], a: 0, why: "Il manque les deux-points : à la fin de la ligne def." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "def ecart(a, b):\n    return a - b\nprint(ecart(10, 3))", a: ["7"], run: 1, why: "a reçoit 10, b reçoit 3, dans cet ordre : 10 - 3 = 7." },
    { t: "paires", q: "Associe chaque mot à son sens.", pairs: [["def","définir une fonction"],["return","renvoyer un résultat"],["x dans def f(x)","le paramètre"],["5 dans f(5)","l'argument"]], why: "Le paramètre est la boîte de la recette ; l'argument est la valeur qu'on y met à l'appel." }
  ]},
  { title: "return ou print ?", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "def f(x):\n    print(x * 2)\nr = f(3)\nprint(r)", run: 1, o: ["6\nNone","6\n6","6","None"], why: "f affiche 6 mais ne renvoie rien : r reçoit None." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "def soin(pv):\n    return pv + 20\npv = 50\npv = soin(pv)\nprint(pv)", run: 1, o: ["70","50","20","None"], why: "soin(50) renvoie 70, qu'on range dans pv." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "def f(x):\n    return x + 1\n    print(\"jamais\")\nprint(f(1))", run: 1, o: ["2","jamais\n2","2\njamais","1"], why: "return termine la fonction tout de suite : la ligne suivante n'est jamais exécutée." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "def aire(l, h):\n    return l * h\nprint(aire(3, 4) + aire(1, 2))", a: ["14"], run: 1, why: "aire(3, 4) vaut 12, aire(1, 2) vaut 2 : 12 + 2 = 14." },
    { t: "trous", q: "Complète pour renvoyer le plus grand des deux nombres.", code: "def maxi(a, b):\n    if a > b:\n        return ___\n    return ___\nprint(maxi(4, 9))", bank: ["a","b","4","9"], a: [["a","b"]], expect: "9", why: "Si a est plus grand, on renvoie a ; sinon on renvoie b. Avec 4 et 9 : 9." },
    { t: "ordre", q: "Remets dans l'ordre pour afficher 12.", lines: ["def triple(x):","    return x * 3","print(triple(4))"], expect: "12", why: "On définit d'abord la fonction, puis on l'appelle." },
    { t: "qcm", q: "Quelle est la différence entre return et print ?", o: ["return renvoie la valeur au programme, print l'affiche seulement","Il n'y en a aucune","print renvoie la valeur, return l'affiche","return affiche en rouge"], why: "Une valeur renvoyée peut être rangée ou réutilisée. Une valeur affichée est juste montrée à l'écran." }
  ]},
  { title: "L'atelier de la fonction", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "def est_pair(n):\n    return n % 2 == 0\nprint(est_pair(7))", run: 1, o: ["False","True","1","None"], why: "7 % 2 vaut 1, donc 7 % 2 == 0 est faux." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "x = 10\ndef f(x):\n    x = x + 1\n    return x\nprint(f(x), x)", run: 1, o: ["11 10","11 11","10 10","Erreur"], why: "Le x de la fonction est une boîte locale : la changer ne touche pas le x du programme." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "def f():\n    y = 5\nf()\nprint(y)", run: 1, o: ["Erreur","5","None","0"], why: "y est locale : elle disparaît à la fin de l'appel. Dehors, y n'existe pas : NameError." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "def somme(l):\n    s = 0\n    for v in l:\n        s = s + v\n    return s\nprint(somme([2, 3, 5]))", a: ["10"], run: 1, why: "La fonction additionne les valeurs de la liste : 2 + 3 + 5 = 10." },
    { t: "bug", q: "Le programme affiche None au lieu de 5. Touche la ligne à corriger.", lines: ["def moyenne(a, b):","    m = (a + b) // 2","print(moyenne(4, 6))"], a: 1, why: "La fonction calcule m mais ne le renvoie pas. Il faut écrire return (a + b) // 2." },
    { t: "trous", q: "Complète pour compter les 1 dans la liste.", code: "def compte(l, x):\n    n = 0\n    for v in l:\n        if v == x:\n            n = n + ___\n    return ___\nprint(compte([1, 2, 1], 1))", bank: ["1","n","x","v"], a: [["1","n"]], expect: "2", why: "On ajoute 1 à chaque fois qu'on trouve x, puis on renvoie le compteur n." },
    { t: "paires", q: "Associe chaque mot à son sens.", pairs: [["variable locale","n'existe que pendant l'appel"],["None","ce que renvoie une fonction sans return"],["appel","f(3)"],["paramètre","boîte remplie au moment de l'appel"]], why: "Chaque appel ouvre un atelier neuf, avec ses propres boîtes." }
  ]}
  ]
},
{
  id: "fonc2", title: "Spécifier et tester", color: "#1e6b2e", mission: "/fonctions/",
  lessons: [
  { title: "Spécifier une fonction", ex: [
    { t: "qcm", q: "À quoi sert la docstring (le texte entre triples guillemets sous def) ?", o: ["À expliquer ce que fait la fonction, ses paramètres et ce qu'elle renvoie","À rendre la fonction plus rapide","À afficher un message","À rien : Python l'ignore toujours"], why: "La docstring est la notice de la fonction. help(f) l'affiche." },
    { t: "qcm", q: "Qu'est-ce qu'une précondition ?", o: ["Une condition que les paramètres doivent respecter pour que la fonction marche","Le résultat renvoyé","Une variable locale","Un commentaire après return"], why: "Par exemple : « l est une liste non vide ». Si on ne la respecte pas, la fonction peut planter." },
    { t: "qcm", q: "Que se passe-t-il avec moyenne([]) ?", code: "def moyenne(l):\n    \"\"\"l : liste NON VIDE de nombres.\n    Renvoie la moyenne de l.\"\"\"\n    return sum(l) / len(l)\n\nprint(moyenne([]))", run: 1, o: ["Erreur (ZeroDivisionError) : la précondition n'est pas respectée","0","None","[]"], why: "len([]) vaut 0 : on divise par 0. La précondition « non vide » prévenait ce cas." },
    { t: "qcm", q: "Que fait assert x > 0 si x vaut -3 ?", o: ["Il arrête le programme avec une AssertionError","Il ne fait rien","Il change x en 3","Il affiche False"], why: "assert vérifie une condition : si elle est fausse, le programme s'arrête avec une erreur." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "def double(x):\n    return x * 2\n\nassert double(3) == 6\nprint(\"ok\")", run: 1, o: ["ok","Erreur","6","True"], why: "double(3) vaut bien 6 : l'assert ne dit rien et le programme continue.", noanim: 1 },
    { t: "qcm", q: "Et celui-ci ?", code: "def double(x):\n    return x * 2\n\nassert double(2) == 5\nprint(\"ok\")", run: 1, o: ["Erreur","ok","4","False"], why: "double(2) vaut 4, pas 5 : AssertionError, et print n'est jamais atteint." },
    { t: "paires", q: "Associe chaque mot à son sens.", pairs: [["docstring","la notice de la fonction"],["précondition","ce que les paramètres doivent respecter"],["postcondition","ce que la fonction garantit en sortie"],["assert","vérifie qu'une condition est vraie"]], why: "Spécifier une fonction, c'est écrire son contrat : ce qu'elle attend et ce qu'elle promet." }
  ]},
  { title: "Tester son code", ex: [
    { t: "trous", q: "Complète le test pour vérifier que carre(3) vaut 9.", code: "def carre(x):\n    return x * x\n\nassert carre(___) == ___", bank: ["3","9","6","x"], a: [["3","9"]], expect: "", why: "Un test : on appelle la fonction avec une valeur choisie et on compare au résultat attendu.", noanim: 1 },
    { t: "qcm", q: "Quel jeu de tests est le plus complet pour valeur_absolue(x) ?", o: ["Avec 5, avec -5 et avec 0","Avec 5 seulement","Avec 5 et 6","Avec 1, 2 et 3"], why: "On teste chaque cas : un positif, un négatif, et le cas limite 0." },
    { t: "bug", q: "Le test échoue. Touche la ligne fausse.", lines: ["def maximum(a, b):","    if a > b:","        return b","    return a","assert maximum(2, 7) == 7"], a: 2, why: "Si a est le plus grand, il faut renvoyer a, pas b. Le test a trouvé le bug !" },
    { t: "fonction", q: "Écris la fonction valeur_absolue, sans abs.", enonce: "valeur_absolue(x) renvoie x si x ≥ 0, et -x sinon.", start: "def valeur_absolue(x):\n    ", tests: [["valeur_absolue(7)","7"],["valeur_absolue(-4)","4"],["valeur_absolue(0)","0"]], interdit: [["\\babs\\s*\\(","abs(…) est interdit ici : écris toi-même le test."]], sol: "def valeur_absolue(x):\n    if x < 0:\n        return -x\n    return x", why: "Un seul cas à traiter : si x est négatif, on renvoie son opposé." },
    { t: "fonction", q: "Écris la fonction est_triee.", enonce: "est_triee(l) renvoie True si la liste l est rangée dans l'ordre croissant (au sens large), False sinon.", start: "def est_triee(l):\n    ", tests: [["est_triee([1, 3, 3, 8])","True"],["est_triee([2, 1])","False"],["est_triee([])","True"],["est_triee([5])","True"],["est_triee([1, 5, 4])","False"]], interdit: [["\\bsorted\\s*\\(|\\.sort\\s*\\(","Le tri est interdit ici : compare chaque case à la suivante."]], sol: "def est_triee(l):\n    for i in range(len(l) - 1):\n        if l[i] > l[i + 1]:\n            return False\n    return True", why: "On compare chaque case à la suivante. Dès qu'une case est plus grande que la suivante : False." },
    { t: "fonction", q: "Écris la fonction compte, sans .count.", enonce: "compte(l, x) renvoie le nombre de fois où x apparaît dans la liste l.", start: "def compte(l, x):\n    ", tests: [["compte([1, 2, 1, 1], 1)","3"],["compte([], 5)","0"],["compte([\"a\", \"b\"], \"b\")","1"]], interdit: [["\\.count\\s*\\(","La méthode count est interdite ici : parcours la liste."]], sol: "def compte(l, x):\n    n = 0\n    for v in l:\n        if v == x:\n            n = n + 1\n    return n", why: "Un compteur qui augmente à chaque fois qu'on trouve x." }
  ]}
  ]
},
{
  id: "tri", title: "Trier un tableau", color: "#b3261e", mission: "/algos/#selection",
  lessons: [
  { title: "Le tri par sélection", ex: [
    { t: "qcm", q: "Dans le tri par sélection, que fait-on à chaque tour ?", o: ["On cherche le plus petit élément de la partie non triée et on l'échange avec la première case non triée","On fait reculer l'élément suivant jusqu'à sa place dans la partie triée","On échange deux voisins mal rangés","On coupe le tableau en deux"], why: "Sélection : on SÉLECTIONNE le minimum du reste, puis on le met au bout de la partie triée par un échange." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "t = [7, 3, 9, 1]\nm = 0\nfor j in range(1, len(t)):\n    if t[j] < t[m]:\n        m = j\nprint(m)", run: 1, o: ["3","1","0","2"], why: "m garde l'INDICE du plus petit élément vu : 1 est à l'indice 3." },
    { t: "tableau", q: "Tri par sélection de [4, 3, 1, 2] : complète chaque tour.", cols: ["tour i","minimum du reste","tableau après l'échange"], rows: [["0","?1","?[1, 3, 4, 2]"],["1","?2","?[1, 2, 4, 3]"],["2","?3","?[1, 2, 3, 4]"]], why: "Tour 0 : le minimum 1 s'échange avec 4. Tour 1 : le minimum de [3, 4, 2] est 2, il s'échange avec 3. Tour 2 : 3 s'échange avec 4." },
    { t: "ordre", q: "Remets les lignes dans l'ordre pour échanger t[i] et t[m].", pre: ["t = [5, 8, 2]","i = 0","m = 2"], lines: ["tmp = t[i]","t[i] = t[m]","t[m] = tmp"], post: ["print(t)"], expect: "[2, 8, 5]", why: "On met d'abord t[i] de côté, sinon il serait écrasé. En Python, on peut aussi écrire t[i], t[m] = t[m], t[i]." },
    { t: "qcm", q: "Invariant du tri par sélection : après le tour i, que peut-on affirmer ?", o: ["Les cases 0 à i sont triées et plus petites que toutes les cases suivantes","Les cases 0 à i sont triées, mais un élément plus petit peut encore être après","Le tableau est entièrement trié","La dernière case contient le plus petit élément"], why: "C'est l'invariant : vrai après chaque tour. À la fin (i = n - 2), il prouve que tout le tableau est trié." },
    { t: "fonction", q: "Écris la fonction indice_min.", enonce: "indice_min(t, d) renvoie l'indice du plus petit élément de t parmi les cases d, d + 1, …, jusqu'à la fin (t n'est pas vide après d). En cas d'égalité, le premier.", start: "def indice_min(t, d):\n    ", tests: [["indice_min([4, 1, 3], 0)","1"],["indice_min([4, 1, 3], 2)","2"],["indice_min([5, 2, 9, 0], 1)","3"],["indice_min([2, 2, 1, 1], 0)","2"]], interdit: [["\\bmin\\s*\\(","min(…) est interdit ici : parcours toi-même les cases."],["\\.index\\s*\\(","La méthode index est interdite ici."]], sol: "def indice_min(t, d):\n    m = d\n    for j in range(d + 1, len(t)):\n        if t[j] < t[m]:\n            m = j\n    return m", why: "On part de la case d, puis on garde l'indice de toute case strictement plus petite (strictement : en cas d'égalité, on garde la première)." },
    { t: "fonction", q: "Écris la fonction tri_selection.", enonce: "tri_selection(t) trie la liste t par ordre croissant avec le tri par sélection (en la modifiant), puis la renvoie.", start: "def tri_selection(t):\n    ", tests: [["tri_selection([3, 1, 2])","[1, 2, 3]"],["tri_selection([])","[]"],["tri_selection([5, 4, 3, 2, 1])","[1, 2, 3, 4, 5]"],["tri_selection([2, 7, 2, 0])","[0, 2, 2, 7]"]], interdit: [["\\bsorted\\s*\\(|\\.sort\\s*\\(","sort et sorted sont interdits ici : programme le tri toi-même."],["\\bmin\\s*\\(","min(…) est interdit ici : cherche le minimum avec une boucle."]], sol: "def tri_selection(t):\n    for i in range(len(t) - 1):\n        m = i\n        for j in range(i + 1, len(t)):\n            if t[j] < t[m]:\n                m = j\n        t[i], t[m] = t[m], t[i]\n    return t", why: "Deux boucles : la première place chaque case i, la seconde cherche le minimum du reste. Puis un échange." }
  ]},
  { title: "Le tri par insertion et le coût", ex: [
    { t: "qcm", q: "Dans le tri par insertion, que fait-on à chaque tour ?", o: ["On prend l'élément suivant et on le fait reculer jusqu'à sa place dans la partie déjà triée","On cherche le plus petit élément du reste et on l'échange","On coupe le tableau en deux moitiés","On mélange le tableau puis on vérifie"], why: "Comme quand on range des cartes dans sa main : chaque nouvelle carte est glissée à sa place parmi celles déjà rangées." },
    { t: "tableau", q: "Tri par insertion de [4, 3, 1, 2] : complète le tableau après chaque insertion.", cols: ["élément inséré","tableau après"], rows: [["3","?[3, 4, 1, 2]"],["1","?[1, 3, 4, 2]"],["2","?[1, 2, 3, 4]"]], why: "3 recule devant 4 ; 1 recule tout au début ; 2 se glisse entre 1 et 3." },
    { t: "qcm", q: "Invariant du tri par insertion : juste avant d'insérer t[i], que sait-on ?", o: ["Les cases 0 à i - 1 sont triées entre elles","Les cases 0 à i - 1 contiennent les plus petits éléments du tableau","Le tableau est déjà trié","t[i] est le plus grand élément"], why: "Différence avec la sélection : la partie gauche est triée, mais un élément plus petit peut encore arriver de la droite." },
    { t: "qcm", q: "Un tri par sélection fait environ n² / 2 comparaisons. Si le tableau est 10 fois plus grand, le temps est multiplié par environ :", o: ["100","10","20","2"], why: "Coût quadratique : (10n)² = 100 n². Dix fois plus de données, cent fois plus de temps." },
    { t: "tableau", q: "Le tri par sélection fait (n - 1) + (n - 2) + … + 1 comparaisons. Complète.", cols: ["n (taille du tableau)","comparaisons"], rows: [["4","?6"],["5","?10"],["10","?45"]], why: "n = 4 : 3 + 2 + 1 = 6. n = 10 : 9 + 8 + … + 1 = 45, soit n(n - 1) / 2." },
    { t: "qcm", q: "Pour quel tableau le tri par insertion est-il le plus rapide ?", o: ["Un tableau déjà trié","Un tableau trié à l'envers","Un tableau au hasard","C'est toujours pareil"], why: "Déjà trié : aucun élément ne recule, une seule comparaison par élément. Trié à l'envers : chaque élément recule jusqu'au début (le pire cas)." },
    { t: "fonction", q: "Écris la fonction tri_insertion.", enonce: "tri_insertion(t) trie la liste t par ordre croissant avec le tri par insertion (en la modifiant), puis la renvoie.", start: "def tri_insertion(t):\n    ", tests: [["tri_insertion([3, 1, 2])","[1, 2, 3]"],["tri_insertion([])","[]"],["tri_insertion([5, 4, 3, 2, 1])","[1, 2, 3, 4, 5]"],["tri_insertion([2, 7, 2, 0])","[0, 2, 2, 7]"]], interdit: [["\\bsorted\\s*\\(|\\.sort\\s*\\(","sort et sorted sont interdits ici : programme le tri toi-même."]], sol: "def tri_insertion(t):\n    for i in range(1, len(t)):\n        x = t[i]\n        j = i - 1\n        while j >= 0 and t[j] > x:\n            t[j + 1] = t[j]\n            j = j - 1\n        t[j + 1] = x\n    return t", why: "On met t[i] de côté dans x, on décale vers la droite les éléments plus grands, puis on pose x dans la place libérée." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "t = [3, 1, 2]\nt.sort()\nprint(t)", run: 1, noanim: 1, o: ["[1, 2, 3]","[3, 2, 1]","None","[3, 1, 2]"], why: "En pratique, Python trie avec sort() (ou sorted). Le programme demande de savoir écrire un tri, mais aussi d'utiliser ceux du langage pour trier une table." }
  ]}
  ]
},
{
  id: "dicho", title: "Recherche dichotomique", color: "#7d5200", mission: "/algos/#dicho",
  lessons: [
  { title: "Couper en deux", ex: [
    { t: "qcm", q: "Pour utiliser la recherche dichotomique, le tableau doit être :", o: ["trié","de taille paire","sans doublons","rempli de nombres positifs"], why: "On compare avec la case du milieu pour savoir de quel côté chercher : ça n'a de sens que si le tableau est trié." },
    { t: "tableau", q: "On cherche 23 dans t = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91] avec m = (g + d) // 2. Complète.", cols: ["g","d","m","t[m]"], rows: [["0","9","?4","?16"],["?5","9","?7","?56"],["5","?6","?5","?23"]], why: "16 < 23 : on garde la droite (g = 5). 56 > 23 : on garde la gauche (d = 6). t[5] = 23 : trouvé en 3 étapes." },
    { t: "trous", q: "Complète la recherche dichotomique.", code: "t = [3, 7, 9, 14, 20]\nx = 14\ng = 0\nd = len(t) - 1\nr = -1\nwhile g <= d and r == -1:\n    m = (g + d) // 2\n    if t[m] == x:\n        r = m\n    elif t[m] < x:\n        g = ___\n    else:\n        d = ___\nprint(r)", bank: ["m + 1","m - 1","m","g + 1"], a: [["m + 1","m - 1"]], expect: "3", why: "t[m] est trop petit : x est à droite de m, donc g = m + 1. Trop grand : à gauche, d = m - 1. On exclut m, déjà testé." },
    { t: "qcm", q: "Combien d'étapes au plus pour chercher dans un tableau trié de 1 000 éléments ?", o: ["10","500","1000","100"], why: "Chaque étape divise par 2 : 1000, 500, 250, 125, 62, 31, 15, 7, 3, 1. Environ 10 étapes, car 2¹⁰ = 1024." },
    { t: "qcm", q: "Recherche dans 1 million d'éléments, au pire : séquentielle contre dichotomique ?", o: ["1 000 000 comparaisons contre environ 20","Environ 20 contre 1 000 000","500 000 contre 500 000","1 000 contre 10"], why: "La séquentielle regarde les cases une par une. La dichotomie divise par 2 à chaque fois : 2²⁰ ≈ 1 million." },
    { t: "fonction", q: "Écris la fonction dicho.", enonce: "dicho(t, x) renvoie un indice de x dans la liste triée t, ou -1 si x n'y est pas. Utilise la recherche dichotomique.", start: "def dicho(t, x):\n    ", tests: [["dicho([1, 3, 5, 7, 9], 7)","3"],["dicho([1, 3, 5, 7, 9], 1)","0"],["dicho([1, 3, 5, 7, 9], 4)","-1"],["dicho([], 2)","-1"],["dicho([2, 4], 4)","1"]], interdit: [["\\.index\\s*\\(","La méthode index est interdite ici."],["\\bin\\s+t\\b","x in t est interdit ici : programme la dichotomie."]], sol: "def dicho(t, x):\n    g = 0\n    d = len(t) - 1\n    while g <= d:\n        m = (g + d) // 2\n        if t[m] == x:\n            return m\n        elif t[m] < x:\n            g = m + 1\n        else:\n            d = m - 1\n    return -1", why: "Tant que la zone [g, d] n'est pas vide : on regarde le milieu, on renvoie m si c'est x, sinon on garde la bonne moitié. Zone vide : -1." }
  ]},
  { title: "Terminaison : le variant", ex: [
    { t: "qcm", q: "Qu'est-ce qu'un variant de boucle ?", o: ["Un entier positif qui diminue strictement à chaque tour : la boucle finit donc par s'arrêter","Une propriété vraie avant et après chaque tour","Une variable qui ne change jamais","Le nombre exact de tours"], why: "Un entier positif ne peut pas diminuer indéfiniment : le variant PROUVE que la boucle se termine." },
    { t: "qcm", q: "Dans la recherche dichotomique, quel est le variant ?", o: ["d - g","m","x","t[m]"], why: "À chaque tour, g augmente ou d diminue (au moins de 1) : d - g diminue strictement. Quand il devient négatif, la boucle s'arrête." },
    { t: "tableau", q: "On cherche 91 dans t = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]. Complète le variant d - g.", cols: ["g","d","d - g"], rows: [["0","9","?9"],["5","9","?4"],["8","9","?1"],["9","9","?0"]], why: "Le variant passe de 9 à 4, 1, puis 0 : il diminue à chaque tour. Au 4e tour, t[9] = 91 est trouvé." },
    { t: "qcm", q: "Si on écrit g = m au lieu de g = m + 1, que peut-il se passer ?", o: ["Une boucle infinie : d - g peut ne plus diminuer","Rien, c'est pareil","Le résultat vaut toujours -1","Une erreur IndexError immédiate"], why: "Avec g = 3, d = 4 : m = 3, et g = m laisse g à 3. Le variant ne diminue plus, la boucle tourne pour toujours." },
    { t: "qcm", q: "« Si x est dans t, alors il est entre les indices g et d. » C'est :", o: ["un invariant","un variant","une précondition","une erreur"], why: "Une propriété vraie à chaque tour est un invariant : il prouve que la recherche est correcte. Le variant, lui, prouve qu'elle s'arrête." },
    { t: "saisie", q: "Tableau trié de 64 éléments : combien d'étapes au plus pour la dichotomie ?", a: ["7"], why: "64, 32, 16, 8, 4, 2, 1 : 7 cases à regarder au plus." },
    { t: "fonction", q: "Écris la fonction nb_etapes.", enonce: "nb_etapes(n) renvoie combien de fois on peut diviser n par 2 (division entière) avant d'arriver à 1 (n ≥ 1).", start: "def nb_etapes(n):\n    ", tests: [["nb_etapes(1)","0"],["nb_etapes(8)","3"],["nb_etapes(1000)","9"],["nb_etapes(1024)","10"]], sol: "def nb_etapes(n):\n    c = 0\n    while n > 1:\n        n = n // 2\n        c = c + 1\n    return c", why: "C'est (à peu près) le logarithme en base 2 de n : le nombre d'étapes de la dichotomie." }
  ]}
  ]
},
{
  id: "glouton", title: "Algorithmes gloutons", color: "#4a5a12", mission: "/algos/#glouton",
  lessons: [
  { title: "Rendre la monnaie", ex: [
    { t: "qcm", q: "Un algorithme glouton…", o: ["fait à chaque étape le choix qui semble le meilleur sur le moment, sans revenir en arrière","essaie toutes les possibilités pour trouver la meilleure","commence toujours par trier les données","coupe le problème en deux moitiés"], why: "Glouton : on prend tout de suite ce qui paraît le meilleur. C'est rapide, mais pas toujours optimal." },
    { t: "tableau", q: "Rendre 87 € avec des billets et pièces de 50, 20, 10, 5, 2 et 1 € (méthode gloutonne).", cols: ["étape","pièce ou billet","reste à rendre"], rows: [["1","?50","?37"],["2","?20","?17"],["3","?10","?7"],["4","?5","?2"],["5","?2","?0"]], why: "À chaque étape, la plus grande valeur qui ne dépasse pas le reste : 87 = 50 + 20 + 10 + 5 + 2." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "pieces = [50, 20, 10, 5, 2, 1]\nreste = 38\nn = 0\nfor p in pieces:\n    while reste >= p:\n        reste = reste - p\n        n = n + 1\nprint(n)", run: 1, o: ["5","4","6","38"], why: "38 = 20 + 10 + 5 + 2 + 1 : 5 pièces." },
    { t: "trous", q: "Complète la condition pour rendre la monnaie.", code: "pieces = [10, 5, 2, 1]\nreste = 18\nrendu = []\nfor p in pieces:\n    while reste ___ p:\n        rendu.append(p)\n        reste = reste - p\nprint(rendu)", bank: [">=",">","<","=="], a: [[">="]], expect: "[10, 5, 2, 1]", why: "On peut donner la pièce p tant qu'elle ne dépasse pas le reste : reste >= p. Avec >, la dernière pièce de 1 ne serait jamais rendue." },
    { t: "qcm", q: "Avec des pièces de 1, 3 et 4, pour rendre 6, le glouton donne 4 + 1 + 1. Est-ce optimal ?", o: ["Non : 3 + 3 n'utilise que 2 pièces","Oui, le glouton est toujours optimal","Non : 1 + 1 + 4 est mieux","On ne peut pas rendre 6"], why: "Le glouton n'est pas toujours optimal ! Avec les euros (1, 2, 5, 10…), il l'est ; avec 1, 3, 4, non." },
    { t: "fonction", q: "Écris la fonction rendu.", enonce: "rendu(montant, pieces) renvoie la liste des pièces rendues par la méthode gloutonne. pieces est triée de la plus grande à la plus petite et contient 1.", start: "def rendu(montant, pieces):\n    ", tests: [["rendu(87, [50, 20, 10, 5, 2, 1])","[50, 20, 10, 5, 2]"],["rendu(0, [2, 1])","[]"],["rendu(6, [4, 3, 1])","[4, 1, 1]"],["rendu(40, [20, 10, 5, 1])","[20, 20]"]], sol: "def rendu(montant, pieces):\n    res = []\n    for p in pieces:\n        while montant >= p:\n            res.append(p)\n            montant = montant - p\n    return res", why: "Pour chaque pièce, de la plus grande à la plus petite : on la donne tant qu'elle ne dépasse pas ce qui reste." }
  ]},
  { title: "Le sac à dos", ex: [
    { t: "qcm", q: "Le problème du sac à dos, c'est :", o: ["choisir des objets de valeur totale maximale sans dépasser la masse autorisée","ranger les objets par ordre alphabétique","trouver l'objet le plus lourd","remplir le sac jusqu'à ce qu'il déborde"], why: "Un sac de capacité limitée, des objets avec une valeur et une masse : lesquels emporter ?" },
    { t: "qcm", q: "Quelle stratégie gloutonne marche le mieux en général ?", o: ["Prendre d'abord les objets au meilleur rapport valeur / masse","Prendre d'abord les objets les plus légers","Prendre les objets au hasard","Prendre d'abord les objets les plus lourds"], why: "Le rapport valeur / masse dit combien d'euros rapporte chaque kilo : on commence par les objets les plus « rentables »." },
    { t: "tableau", q: "Calcule le rapport valeur / masse de chaque objet.", cols: ["objet","valeur (€)","masse (kg)","valeur / masse"], rows: [["A","60","10","?6"],["B","100","20","?5"],["C","120","30","?4"]], why: "60 / 10 = 6, 100 / 20 = 5, 120 / 30 = 4 : l'ordre glouton est A, B, C." },
    { t: "qcm", q: "Sac de 50 kg ; A (60 €, 10 kg), B (100 €, 20 kg), C (120 €, 30 kg). Que prend le glouton (rapport valeur / masse) ?", o: ["A puis B : 160 €","A, B et C : 280 €","B et C : 220 €","C seulement : 120 €"], why: "A (10 kg), puis B (30 kg en tout). C ferait 60 kg : trop lourd, on ne le prend pas." },
    { t: "qcm", q: "Ici, la meilleure solution est B + C = 220 €. Que conclure ?", o: ["Le glouton est rapide mais ne donne pas toujours la meilleure solution","Le glouton est faux : il ne faut jamais l'utiliser","Il faut toujours prendre les objets les plus lourds","Le sac est trop petit"], why: "Le glouton donne une bonne solution très vite. Pour être sûr d'avoir la meilleure, il faudrait essayer toutes les combinaisons (beaucoup plus long)." },
    { t: "fonction", q: "Écris la fonction sac.", enonce: "objets est une liste de tuples (nom, valeur, masse), déjà triée du meilleur au moins bon rapport valeur / masse. sac(objets, masse_max) renvoie la liste des noms choisis par le glouton : on prend chaque objet s'il rentre encore.", start: "def sac(objets, masse_max):\n    ", tests: [["sac([(\"A\", 60, 10), (\"B\", 100, 20), (\"C\", 120, 30)], 50)","['A', 'B']"],["sac([(\"A\", 60, 10)], 5)","[]"],["sac([(\"X\", 10, 1), (\"Y\", 9, 1)], 2)","['X', 'Y']"],["sac([(\"A\", 60, 10), (\"B\", 100, 20), (\"C\", 30, 15)], 45)","['A', 'B', 'C']"]], sol: "def sac(objets, masse_max):\n    pris = []\n    m = 0\n    for nom, valeur, masse in objets:\n        if m + masse <= masse_max:\n            pris.append(nom)\n            m = m + masse\n    return pris", why: "On garde la masse déjà dans le sac (m) ; un objet est pris s'il ne fait pas dépasser masse_max." }
  ]}
  ]
},
{
  id: "kppv", title: "Les k plus proches voisins", color: "#0e5e73", mission: "/algos/#knn",
  lessons: [
  { title: "Prédire avec ses voisins", ex: [
    { t: "qcm", q: "L'algorithme des k plus proches voisins sert à :", o: ["prédire la classe d'un nouvel élément d'après les éléments connus les plus proches","trier un tableau","chercher une valeur dans un tableau trié","rendre la monnaie"], why: "On regarde les k exemples connus les plus proches, et on prédit la classe la plus fréquente parmi eux." },
    { t: "qcm", q: "Avec k = 3, les 3 plus proches voisins sont : chat, chien, chat. Quelle est la prédiction ?", o: ["chat","chien","on ne peut pas savoir","les deux"], why: "Vote à la majorité : 2 voix pour chat, 1 pour chien." },
    { t: "tableau", q: "Calcule la distance de chaque point au point (2, 3). Distance = √((x₂ − x₁)² + (y₂ − y₁)²).", cols: ["point","coordonnées","distance à (2, 3)"], rows: [["A","(2, 6)","?3"],["B","(5, 7)","?5"],["C","(0, 3)","?2"]], why: "A : √(0 + 9) = 3. B : √(9 + 16) = 5. C : √(4 + 0) = 2." },
    { t: "qcm", q: "A (distance 3) est rouge, B (distance 5) et C (distance 2) sont bleus. Avec k = 1, quelle est la prédiction ?", o: ["bleu","rouge","violet","impossible à dire"], why: "k = 1 : on ne regarde que le plus proche, C (distance 2), qui est bleu." },
    { t: "qcm", q: "Pourquoi choisir un k impair quand il y a deux classes ?", o: ["Pour éviter les égalités lors du vote","Pour aller plus vite","Parce qu'un k pair est interdit","Pour avoir plus de voisins"], why: "Avec k = 4, le vote peut finir à 2 contre 2. Avec un k impair, il y a toujours une majorité." },
    { t: "qcm", q: "Que se passe-t-il si k est égal au nombre total de points ?", o: ["On prédit toujours la classe la plus nombreuse","On prédit toujours la classe du point le plus proche","L'algorithme plante","Rien ne change"], why: "Tous les points votent, quelle que soit leur distance : la prédiction ne dépend plus du nouveau point. k doit rester petit." },
    { t: "tableau", q: "k = 3 : quels points sont parmi les 3 plus proches ? Réponds oui ou non.", cols: ["point","distance","classe","parmi les 3 plus proches ?"], rows: [["A","1.5","pomme","?oui"],["B","4.0","poire","?non"],["C","2.2","poire","?oui"],["D","0.8","pomme","?oui"],["E","3.1","poire","?non"]], why: "Les 3 plus petites distances : D (0.8), A (1.5), C (2.2). Vote : 2 pommes contre 1 poire, on prédit pomme." }
  ]},
  { title: "Programmer les k plus proches voisins", ex: [
    { t: "qcm", q: "Dans quel ordre se déroule l'algorithme ?", o: ["Calculer les distances, trier, garder les k premiers, voter","Voter, trier, calculer les distances","Trier, voter, calculer les distances","Garder k points au hasard, voter"], why: "Distances d'abord, puis tri par distance croissante, puis les k plus proches votent." },
    { t: "fonction", q: "Écris la fonction distance.", enonce: "a et b sont des points (x, y). distance(a, b) renvoie leur distance : √((xb − xa)² + (yb − ya)²). Astuce : la racine carrée de v s'écrit v ** 0.5.", start: "def distance(a, b):\n    ", tests: [["distance((0, 0), (3, 4))","5.0"],["distance((1, 1), (1, 1))","0.0"],["distance((2, 3), (2, 6))","3.0"]], sol: "def distance(a, b):\n    return ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2) ** 0.5", why: "a[0] est l'abscisse, a[1] l'ordonnée. ** 2 met au carré, ** 0.5 prend la racine carrée." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "voisins = [(3, \"rouge\"), (1, \"bleu\"), (2, \"bleu\")]\nvoisins.sort()\nprint(voisins[0][1])", run: 1, noanim: 1, o: ["bleu","rouge","1","(1, 'bleu')"], why: "sort() trie les tuples d'après leur première valeur, ici la distance. Le premier est (1, \"bleu\") ; [1] donne sa classe." },
    { t: "fonction", q: "Écris la fonction plus_proche.", enonce: "points est une liste de tuples (x, y, classe). plus_proche(points, p) renvoie la classe du point le plus proche de p = (x, y) : c'est l'algorithme avec k = 1. Compare les carrés des distances (pas besoin de racine).", start: "def plus_proche(points, p):\n    ", tests: [["plus_proche([(0, 0, \"A\"), (5, 5, \"B\")], (1, 1))","'A'"],["plus_proche([(0, 0, \"A\"), (5, 5, \"B\")], (4, 4))","'B'"],["plus_proche([(2, 6, \"rouge\"), (5, 7, \"bleu\"), (0, 3, \"bleu\")], (2, 3))","'bleu'"]], sol: "def plus_proche(points, p):\n    meilleur = None\n    dmin = -1\n    for x, y, classe in points:\n        d = (x - p[0]) ** 2 + (y - p[1]) ** 2\n        if dmin == -1 or d < dmin:\n            dmin = d\n            meilleur = classe\n    return meilleur", why: "C'est une recherche de minimum : on garde la plus petite distance vue et la classe qui va avec." },
    { t: "fonction", q: "Écris la fonction majoritaire.", enonce: "majoritaire(classes) renvoie la classe la plus fréquente de la liste (non vide, sans égalité). Utilise un dictionnaire pour compter.", start: "def majoritaire(classes):\n    ", tests: [["majoritaire([\"chat\", \"chien\", \"chat\"])","'chat'"],["majoritaire([\"b\"])","'b'"],["majoritaire([\"x\", \"y\", \"y\", \"x\", \"y\"])","'y'"]], interdit: [["\\.count\\s*\\(","La méthode count est interdite ici : compte avec un dictionnaire."]], sol: "def majoritaire(classes):\n    compte = {}\n    for c in classes:\n        if c in compte:\n            compte[c] = compte[c] + 1\n        else:\n            compte[c] = 1\n    meilleure = classes[0]\n    for c in compte:\n        if compte[c] > compte[meilleure]:\n            meilleure = c\n    return meilleure", why: "Le compteur classique avec un dictionnaire, puis une recherche du maximum parmi les valeurs." }
  ]}
  ]
},
{
  id: "conv", title: "Binaire et hexa", color: "#7a3fc8", mission: "/conversion/",
  lessons: [
  { title: "Le binaire", ex: [
    { t: "qcm", q: "Quels chiffres utilise le binaire ?", o: ["0 et 1","de 0 à 9","de 0 à 7","1 et 2"], why: "Base 2 : deux chiffres seulement, 0 et 1. Chacun s'appelle un bit." },
    { t: "qcm", q: "Que vaut 101 (en binaire) en décimal ?", o: ["5","101","3","6"], why: "101 = 1×4 + 0×2 + 1×1 = 5." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "print(int(\"1101\", 2))", a: ["13"], run: 1, why: "1101 = 8 + 4 + 0 + 1 = 13. int(texte, 2) lit un texte écrit en base 2." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print(bin(6))", run: 1, o: ["0b110","0b101","110","6"], why: "6 = 4 + 2 = 110 en binaire. Python ajoute 0b devant pour dire « c'est du binaire »." },
    { t: "paires", q: "Associe chaque puissance de 2 à sa valeur.", pairs: [["2⁰","1"],["2¹","2"],["2³","8"],["2⁷","128"]], why: "Les poids des bits, de droite à gauche : 1, 2, 4, 8, 16, 32, 64, 128." },
    { t: "saisie", q: "Combien de valeurs différentes peut-on écrire avec 8 bits ?", code: "print(2 ** 8)", a: ["256"], run: 1, noanim: 1, why: "Chaque bit double le nombre de possibilités : 2 × 2 × … × 2 (8 fois) = 256, de 0 à 255." },
    { t: "qcm", q: "Quel est le plus grand nombre qu'on peut écrire sur 4 bits ?", o: ["15","16","8","4"], why: "1111 = 8 + 4 + 2 + 1 = 15. Avec 4 bits, on va de 0 à 15." }
  ]},
  { title: "L'hexadécimal", ex: [
    { t: "qcm", q: "Que vaut le chiffre A en hexadécimal ?", o: ["10","1","11","16"], why: "Après 9, l'hexa utilise des lettres : A = 10, B = 11, … F = 15." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print(hex(255))", run: 1, o: ["0xff","0x255","0xf","255"], why: "255 = 15 × 16 + 15, donc FF. Python écrit 0x devant et les lettres en minuscules." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "print(int(\"1F\", 16))", a: ["31"], run: 1, why: "1F = 1 × 16 + 15 = 31." },
    { t: "paires", q: "Associe chaque nombre hexadécimal à sa valeur décimale.", pairs: [["A","10"],["F","15"],["10 (en hexa)","16"],["FF","255"]], why: "En base 16, le chiffre de gauche compte 16 fois." },
    { t: "qcm", q: "Combien de bits représente un chiffre hexadécimal ?", o: ["4","8","2","16"], why: "Un chiffre hexa va de 0 à 15, comme 4 bits (0000 à 1111). Un octet = 2 chiffres hexa." },
    { t: "qcm", q: "Comment s'écrit 1111 0000 (en binaire) en hexadécimal ?", o: ["F0","0F","FF","15"], why: "On découpe en paquets de 4 bits : 1111 = F et 0000 = 0." },
    { t: "trous", q: "Complète pour afficher 255.", code: "print(___(\"FF\", ___))", bank: ["int","16","hex","2"], a: [["int","16"]], expect: "255", why: "int(texte, 16) lit un texte écrit en base 16." }
  ]},
  { title: "Convertir avec Python", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print(bin(10))", run: 1, o: ["0b1010","0b1100","0b10","1010"], why: "10 = 8 + 2 = 1010 en binaire." },
    { t: "qcm", q: "Pour écrire 13 en binaire à la main, on…", o: ["divise par 2 et lit les restes de bas en haut","multiplie par 2 jusqu'à dépasser 13","divise par 10","compte jusqu'à 13 sur les doigts"], why: "13 → reste 1, 6 → 0, 3 → 1, 1 → 1. Lus de bas en haut : 1101." },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "print(int(\"101\", 2) + 1)", a: ["6"], run: 1, why: "101 en binaire vaut 5, et 5 + 1 = 6." },
    { t: "paires", q: "Associe chaque expression à sa valeur.", pairs: [["bin(5)","'0b101'"],["hex(16)","'0x10'"],["int(\"11\", 2)","3"],["int(\"11\", 16)","17"]], why: "bin et hex donnent un texte. int(texte, base) donne un nombre." },
    { t: "ordre", q: "Remets dans l'ordre pour afficher 0b1011.", lines: ["n = int(\"1010\", 2)","n = n + 1","print(bin(n))"], expect: "0b1011", why: "1010 vaut 10, plus 1 donne 11, et 11 s'écrit 1011 en binaire." },
    { t: "bug", q: "Touche la ligne qui provoque une erreur.", lines: ["x = int(\"102\", 2)","print(x)"], a: 0, why: "Le chiffre 2 n'existe pas en binaire : erreur ValueError." },
    { t: "qcm", q: "Un octet, c'est…", o: ["8 bits","4 bits","10 bits","16 bits"], why: "Un octet = 8 bits : de 0 à 255, ou de 00 à FF en hexa." }
  ]},
  { title: "Méthode : poser les calculs", ex: [
    { t: "tableau", q: "Convertis 13 en binaire par divisions successives.", cols: ["division","quotient","reste"], rows: [["13 ÷ 2","?6","?1"],["6 ÷ 2","?3","?0"],["3 ÷ 2","?1","?1"],["1 ÷ 2","?0","?1"],["résultat","","?1101"]], why: "On divise par 2 jusqu'à un quotient de 0, puis on lit les restes de bas en haut : 1101." },
    { t: "tableau", q: "Convertis 25 en binaire par divisions successives.", cols: ["division","quotient","reste"], rows: [["25 ÷ 2","?12","?1"],["12 ÷ 2","?6","?0"],["6 ÷ 2","?3","?0"],["3 ÷ 2","?1","?1"],["1 ÷ 2","?0","?1"],["résultat","","?11001"]], why: "Restes lus de bas en haut : 11001 = 16 + 8 + 1 = 25." },
    { t: "tableau", q: "Convertis 10110 (binaire) en décimal.", cols: ["bit","poids","bit × poids"], rows: [["1","16","?16"],["0","8","?0"],["1","4","?4"],["1","2","?2"],["0","1","?0"],["total","","?22"]], why: "On additionne les poids des bits à 1 : 16 + 4 + 2 = 22." },
    { t: "tableau", q: "Convertis 2F (hexadécimal) en décimal.", cols: ["chiffre","valeur","poids","produit"], rows: [["2","?2","16","?32"],["F","?15","1","?15"],["total","","","?47"]], why: "F vaut 15. 2 × 16 + 15 × 1 = 47." },
    { t: "fonction", q: "Écris la fonction binaire, sans utiliser bin.", enonce: "binaire(n) renvoie l'écriture binaire de l'entier n ≥ 1, sous forme de texte (par exemple \"1101\").", start: "def binaire(n):\n    ", tests: [["binaire(13)","'1101'"],["binaire(1)","'1'"],["binaire(8)","'1000'"],["binaire(255)","'11111111'"]], interdit: [["\\bbin\\s*\\(","bin(…) est interdit ici : programme les divisions successives."],["\\bformat\\s*\\(|:b\\}","format est interdit ici : programme les divisions successives."]], sol: "def binaire(n):\n    s = \"\"\n    while n > 0:\n        s = str(n % 2) + s\n        n = n // 2\n    return s", why: "Le reste n % 2 donne le bit de droite ; on l'ajoute AU DÉBUT du texte, puis on divise n par 2." },
    { t: "fonction", q: "Écris la fonction decimal, sans int(…, 2).", enonce: "decimal(s) reçoit un texte binaire (par exemple \"1101\") et renvoie sa valeur en base 10.", start: "def decimal(s):\n    ", tests: [["decimal(\"1101\")","13"],["decimal(\"1\")","1"],["decimal(\"10000000\")","128"],["decimal(\"0\")","0"]], interdit: [["int\\s*\\([^()]*,\\s*2\\s*\\)","int(texte, 2) est interdit ici : calcule toi-même avec les puissances de 2."]], sol: "def decimal(s):\n    n = 0\n    for c in s:\n        n = n * 2 + int(c)\n    return n", why: "À chaque bit, on décale (× 2) et on ajoute le bit. (On peut aussi additionner les poids 2**i.)" }
  ]}
  ]
},
{
  id: "repr", title: "Représenter les données", color: "#6a32b0", mission: "/conversion/",
  lessons: [
  { title: "Les entiers relatifs", ex: [
    { t: "qcm", q: "Sur 8 bits en complément à 2, que représente 11111111 ?", o: ["-1","255","-127","1"], why: "En complément à 2, 11111111 + 1 = 1 00000000 : on retombe sur 0 (le 9e bit est perdu). C'est donc -1." },
    { t: "qcm", q: "Pour écrire -5 en complément à 2 sur 8 bits, on…", o: ["écrit 5 en binaire, inverse tous les bits, puis ajoute 1","écrit 5 en binaire et met un 1 à gauche","écrit 5 en binaire à l'envers","ajoute 5 à 255"], why: "5 = 00000101 ; on inverse : 11111010 ; on ajoute 1 : 11111011." },
    { t: "saisie", q: "Écris -5 sur 8 bits, en complément à 2.", a: ["11111011","1111 1011"], why: "00000101 → inversé 11111010 → plus 1 : 11111011." },
    { t: "tableau", q: "Écris -6 sur 8 bits en complément à 2, étape par étape.", cols: ["étape","8 bits"], rows: [["6 en binaire","?00000110"],["on inverse les bits","?11111001"],["on ajoute 1","?11111010"]], why: "Inverser : chaque 0 devient 1 et chaque 1 devient 0. Puis on ajoute 1." },
    { t: "qcm", q: "Sur 8 bits en complément à 2, quel est le plus grand nombre ?", o: ["127","255","128","256"], why: "01111111 = 127. Le bit de gauche doit rester à 0 pour un positif." },
    { t: "qcm", q: "Et le plus petit ?", o: ["-128","-127","-255","0"], why: "De -128 (10000000) à 127 (01111111) : 256 valeurs en tout." },
    { t: "qcm", q: "Comment voit-on qu'un nombre en complément à 2 est négatif ?", o: ["Son bit de gauche vaut 1","Son bit de droite vaut 1","Il a un signe -","Il commence par 0b"], why: "Le bit de poids fort (à gauche) vaut 1 pour les négatifs, 0 pour les positifs." }
  ]},
  { title: "Les nombres à virgule", ex: [
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print(0.1 + 0.2 == 0.3)", run: 1, o: ["False","True","0.3","Erreur"], why: "0.1 + 0.2 donne 0.30000000000000004 : ce n'est pas exactement 0.3 !", noanim: 1 },
    { t: "qcm", q: "Pourquoi 0.1 + 0.2 n'est-il pas exactement 0.3 ?", o: ["0.1 ne s'écrit pas exactement en binaire : l'ordinateur garde une valeur approchée","Python a un bug","Il faut écrire 0,1 avec une virgule","Les flottants sont toujours faux"], why: "Comme 1/3 en décimal (0,333…), 0.1 a une écriture binaire infinie : elle est arrondie." },
    { t: "qcm", q: "Comment tester si deux flottants a et b sont « égaux » ?", o: ["abs(a - b) < 1e-9","a == b","a = b","int(a) == int(b)"], why: "On vérifie que leur écart est minuscule, au lieu de tester l'égalité exacte." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print(7 / 2)", run: 1, o: ["3.5","3","4","3,5"], why: "/ est la division décimale : elle donne un flottant. (// est la division entière.)", noanim: 1 },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print(6 / 3)", run: 1, o: ["2.0","2","0.5","Erreur"], why: "/ donne toujours un flottant, même quand le résultat est entier : 2.0.", noanim: 1 },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "print(0.5 + 0.25)", a: ["0.75"], run: 1, why: "0.5 = 1/2 et 0.25 = 1/4 s'écrivent exactement en binaire : le calcul est exact.", noanim: 1 },
    { t: "qcm", q: "Comment s'écrit 0,5 en binaire ?", o: ["0,1","0,5","0,01","1,0"], why: "Après la virgule, les poids sont 1/2, 1/4, 1/8… 0,5 = 1/2 s'écrit donc 0,1." }
  ]},
  { title: "Booléens et texte", ex: [
    { t: "tableau", q: "Complète la table de vérité de a and b.", cols: ["a","b","a and b"], rows: [["False","False","?False"],["False","True","?False"],["True","False","?False"],["True","True","?True"]], why: "and n'est vrai que si les deux sont vrais." },
    { t: "tableau", q: "Complète la table de vérité de a or b.", cols: ["a","b","a or b"], rows: [["False","False","?False"],["False","True","?True"],["True","False","?True"],["True","True","?True"]], why: "or est vrai dès qu'au moins un des deux est vrai." },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print(ord(\"A\"))", run: 1, o: ["65","1","97","A"], why: "ord donne le code d'un caractère. Le code ASCII de A est 65.", noanim: 1 },
    { t: "qcm", q: "Qu'affiche ce programme ?", code: "print(chr(66))", run: 1, o: ["B","66","b","Erreur"], why: "chr fait l'inverse de ord : 66 est le code de B.", noanim: 1 },
    { t: "saisie", q: "Qu'affiche ce programme ?", code: "print(ord(\"c\") - ord(\"a\"))", a: ["2"], run: 1, why: "Les lettres se suivent dans la table : a, b, c. L'écart vaut 2.", noanim: 1 },
    { t: "qcm", q: "Combien de caractères différents la table ASCII code-t-elle ?", o: ["128","256","26","Plus d'un million"], why: "L'ASCII utilise 7 bits : 2⁷ = 128 caractères, sans accents." },
    { t: "qcm", q: "Pourquoi a-t-on créé Unicode ?", o: ["Pour coder les caractères de toutes les langues (é, ñ, 中, emojis…)","Pour que les textes prennent moins de place","Pour remplacer le binaire","Pour écrire en majuscules"], why: "Unicode donne un numéro à chaque caractère du monde. UTF-8 est la façon la plus courante de l'enregistrer." },
    { t: "qcm", q: "Combien d'octets occupe « é » en UTF-8 ?", code: "print(len(\"é\".encode(\"utf-8\")))", run: 1, o: ["2","1","4","8"], why: "En UTF-8, les caractères ASCII prennent 1 octet ; « é » en prend 2.", noanim: 1 }
  ]}
  ]
}
]
};
