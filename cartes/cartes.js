/* GOAT NSI : contenu des cartes mentales (une carte par étape du parcours, même identifiant).
   Une carte = 4 branches. Une branche : { t: titre, f: [3 feuilles courtes], code?: programme rejouable dans /anim/ }.
   Le code doit être compris par le moteur animé (pas de print, pas de compréhension de liste, pas de **). */
window.CARTES = {
 var: [
  {t: "Créer, modifier", f: ["x = 5 : range 5 dans x", "x = x + 1 : lit, calcule, range", "Le = n'est pas une égalité"], code: "x = 5\nx = x + 1"},
  {t: "Les types", f: ["int : 42 · float : 3.5", "str : \"texte\"", "bool : True ou False"]},
  {t: "Calculer", f: ["+  -  *  /", "// division entière", "% reste de la division"], code: "q = 17 // 5\nr = 17 % 5"},
  {t: "Pièges", f: ["Nom inconnu → NameError", "\"3\" + 4 → TypeError", "/ donne toujours un float"]}
 ],
 for: [
  {t: "Syntaxe", f: ["for i in range(n):", "deux-points, puis décalage", "le bloc se répète"], code: "x = 0\nfor i in range(3):\n    x = x + 10"},
  {t: "range", f: ["range(5) → 0, 1, 2, 3, 4", "range(2, 6) → 2, 3, 4, 5", "range(0, 10, 2) : pas de 2"], code: "s = 0\nfor i in range(2, 6):\n    s = s + i"},
  {t: "Accumuler", f: ["s = 0 avant la boucle", "s = s + i dans le bloc", "compteur : c = c + 1"], code: "s = 0\nfor i in range(1, 5):\n    s = s + i"},
  {t: "Parcourir", f: ["for x in liste:", "for c in \"texte\":", "nombre de tours connu"], code: "n = 0\nfor x in [3, 8, 1]:\n    n = n + x"}
 ],
 if: [
  {t: "Syntaxe", f: ["if condition:", "elif autre condition:", "else: dans tous les autres cas"], code: "pv = 20\nif pv < 30:\n    etat = \"faible\"\nelse:\n    etat = \"ok\""},
  {t: "Comparer", f: ["==  égal · !=  différent", "<   <=   >   >=", "= range, == compare"]},
  {t: "Combiner", f: ["and : les deux vraies", "or : au moins une vraie", "not : l'inverse"], code: "cle = True\npv = 60\nentrer = cle and pv > 50"},
  {t: "Ordre des tests", f: ["le premier test vrai gagne", "elif : seulement si avant faux", "du plus strict au moins strict"], code: "note = 17\nif note >= 16:\n    m = \"TB\"\nelif note >= 14:\n    m = \"B\"\nelse:\n    m = \"rien\""}
 ],
 while: [
  {t: "Syntaxe", f: ["while condition:", "reteste avant chaque tour", "s'arrête quand c'est faux"], code: "x = 1\nwhile x < 10:\n    x = x * 3"},
  {t: "Quand l'utiliser ?", f: ["nombre de tours inconnu", "atteindre un seuil", "chercher jusqu'à trouver"], code: "capital = 100\nans = 0\nwhile capital < 150:\n    capital = capital + capital // 10\n    ans = ans + 1"},
  {t: "Compter les tours", f: ["compteur c = 0", "c = c + 1 à chaque tour", "divisions par 2 ou par 10"], code: "n = 20\nc = 0\nwhile n > 1:\n    n = n // 2\n    c = c + 1"},
  {t: "Le piège", f: ["boucle infinie !", "modifier la variable testée", "0 tour si faux au départ"], code: "i = 0\nwhile i < 3:\n    i = i + 1"}
 ],
 listes: [
  {t: "Créer", f: ["l = [3, 8, 1]", "l = [] : liste vide", "len(l) : nombre de cases"]},
  {t: "Indices", f: ["l[0] : la 1re case", "l[-1] : la dernière", "hors liste → IndexError"], code: "l = [3, 8, 1]\na = l[0]\nb = l[-1]"},
  {t: "Modifier", f: ["l[1] = 5", "l.append(x) : ajoute à la fin", "l.pop() : enlève la dernière"], code: "l = [3, 8]\nl.append(4)\nl[0] = 9"},
  {t: "Parcourir", f: ["for x in l : les valeurs", "for i in range(len(l)) : les indices", "maximum, somme, recherche"], code: "l = [4, 9, 2]\nm = l[0]\nfor x in l:\n    if x > m:\n        m = x"}
 ],
 listes2: [
  {t: "Compréhension", f: ["[x * 2 for x in l]", "[i for i in range(5)]", "une liste en une ligne"]},
  {t: "Filtrer", f: ["[x for x in l if x > 0]", "garde ceux qui vérifient", "le if se met à la fin"]},
  {t: "Tableau 2D", f: ["une liste de listes", "t[ligne][colonne]", "t[1][0] : ligne 1, case 0"]},
  {t: "Parcourir un tableau", f: ["deux boucles imbriquées", "for ligne in t:", "    for x in ligne:"]}
 ],
 tuples: [
  {t: "Créer", f: ["t = (3, 5)", "parenthèses et virgules", "t[0] comme une liste"], code: "t = (3, 5)\na = t[0]"},
  {t: "Immuable", f: ["on ne peut pas le modifier", "t[0] = 1 → TypeError", "sûr : rien ne change"]},
  {t: "Déballer", f: ["x, y = t", "a, b = b, a : échange", "plusieurs valeurs d'un coup"], code: "t = (3, 5)\nx, y = t"},
  {t: "À quoi ça sert ?", f: ["coordonnées (x, y)", "return a, b", "date (jour, mois, année)"]}
 ],
 dico: [
  {t: "Créer", f: ["d = {\"pv\": 30}", "clé : valeur", "{} : dictionnaire vide"]},
  {t: "Lire, écrire", f: ["d[\"pv\"] : la valeur", "d[\"or\"] = 5 : ajoute", "clé absente → KeyError"], code: "d = {\"pv\": 30}\nd[\"or\"] = 5\nd[\"pv\"] = d[\"pv\"] + 10"},
  {t: "Parcourir", f: ["for k in d : les clés", "d.values() : les valeurs", "d.items() : les couples"], code: "d = {\"a\": 2, \"b\": 5}\ns = 0\nfor k in d:\n    s = s + d[k]"},
  {t: "Tester, compter", f: ["\"pv\" in d : clé présente ?", "compter les occurrences", "d.get(k, 0) : sans erreur"]}
 ],
 fonc: [
  {t: "Définir", f: ["def nom(paramètres):", "le bloc est décalé", "rien ne se passe avant l'appel"]},
  {t: "Appeler", f: ["nom(arguments)", "les arguments remplissent les paramètres", "autant d'appels qu'on veut"], code: "def aire(l, h):\n    return l * h\n\na = aire(3, 4)\nb = aire(2, 5)"},
  {t: "return", f: ["renvoie le résultat", "arrête la fonction", "print n'est pas return"], code: "def double(x):\n    return x * 2\n\ny = double(4)"},
  {t: "Variables locales", f: ["créées pendant l'appel", "disparaissent après", "on passe par les paramètres"]}
 ],
 fonc2: [
  {t: "Spécifier", f: ["docstring \"\"\" … \"\"\"", "ce qu'on donne, ce qu'on reçoit", "préconditions"]},
  {t: "assert", f: ["assert condition", "rien ne se passe si vrai", "AssertionError si faux"]},
  {t: "Tester", f: ["cas normaux", "cas limites : 0, [], négatif", "comparer au résultat attendu"]},
  {t: "Bugs fréquents", f: ["return dans la boucle", "un cas oublié", "un indice de trop"]}
 ],
 tri: [
  {t: "Tri par sélection", f: ["chercher le minimum du reste", "l'échanger avec la case i", "recommencer avec i + 1"], code: "t = [4, 3, 1, 2]\nfor i in range(len(t) - 1):\n    m = i\n    for j in range(i + 1, len(t)):\n        if t[j] < t[m]:\n            m = j\n    tmp = t[i]\n    t[i] = t[m]\n    t[m] = tmp"},
  {t: "Tri par insertion", f: ["prendre l'élément suivant", "décaler les plus grands", "le poser à sa place"], code: "t = [4, 3, 1, 2]\nfor i in range(1, len(t)):\n    x = t[i]\n    j = i - 1\n    while j >= 0 and t[j] > x:\n        t[j + 1] = t[j]\n        j = j - 1\n    t[j + 1] = x"},
  {t: "Invariant", f: ["vrai avant et après chaque tour", "sélection : début trié et minimal", "insertion : début trié"]},
  {t: "Coût", f: ["environ n² / 2 comparaisons", "10 fois plus grand → 100 fois plus long", "sort() : bien plus rapide"]}
 ],
 dicho: [
  {t: "Condition", f: ["le tableau doit être trié", "zone de recherche [g, d]", "milieu m = (g + d) // 2"]},
  {t: "Une étape", f: ["t[m] == x : trouvé", "t[m] < x : g = m + 1", "t[m] > x : d = m - 1"], code: "t = [3, 7, 9, 14, 20]\nx = 14\ng = 0\nd = len(t) - 1\nr = -1\nwhile g <= d and r == -1:\n    m = (g + d) // 2\n    if t[m] == x:\n        r = m\n    elif t[m] < x:\n        g = m + 1\n    else:\n        d = m - 1"},
  {t: "Variant", f: ["d - g diminue à chaque tour", "la boucle s'arrête forcément", "g = m oublié : boucle infinie"]},
  {t: "Rapidité", f: ["la moitié éliminée à chaque fois", "1 000 éléments : 10 étapes", "1 million : 20 étapes"]}
 ],
 glouton: [
  {t: "Principe", f: ["le meilleur choix tout de suite", "jamais de retour en arrière", "rapide"]},
  {t: "Rendu de monnaie", f: ["la plus grande pièce possible", "tant qu'elle ne dépasse pas", "puis la pièce suivante"], code: "reste = 38\nn = 0\nfor p in [20, 10, 5, 2, 1]:\n    while reste >= p:\n        reste = reste - p\n        n = n + 1"},
  {t: "Sac à dos", f: ["masse maximale à respecter", "trier par valeur / masse", "prendre si ça rentre"]},
  {t: "Limite", f: ["pas toujours optimal", "pièces 1, 3, 4 pour rendre 6", "4 + 1 + 1 au lieu de 3 + 3"]}
 ],
 kppv: [
  {t: "Idée", f: ["prédire la classe d'un nouveau point", "d'après les exemples connus", "une première IA"]},
  {t: "Distance", f: ["√((x₂ − x₁)² + (y₂ − y₁)²)", "plus petite = plus ressemblant", "on peut comparer les carrés"], code: "a = (2, 3)\nb = (5, 7)\ndx = b[0] - a[0]\ndy = b[1] - a[1]\nd2 = dx * dx + dy * dy"},
  {t: "Algorithme", f: ["calculer toutes les distances", "garder les k plus proches", "vote : classe majoritaire"]},
  {t: "Choisir k", f: ["k impair : pas d'égalité", "k trop petit : sensible aux erreurs", "k trop grand : la classe la plus nombreuse gagne"]}
 ],
 tables: [
  {t: "Une table", f: ["lignes = enregistrements", "colonnes = descripteurs", "une ligne = un dictionnaire"], code: "e = {\"nom\": \"Lina\", \"note\": 15}\nn = e[\"note\"]"},
  {t: "Le fichier CSV", f: ["un fichier texte", "1re ligne : l'en-tête", "valeurs séparées par ;"]},
  {t: "Lire une ligne", f: ["ligne.split(\";\")", "tout est du texte (str)", "convertir : int(), float()"]},
  {t: "La table", f: ["liste de dictionnaires", "table[i][\"nom\"]", "module csv : DictReader"], code: "e = {\"nom\": \"Tom\", \"note\": \"9\"}\nn = int(e[\"note\"])\ne[\"note\"] = n + 1"}
 ],
 requetes: [
  {t: "Sélection", f: ["garder des LIGNES", "selon une condition", "[e for e in table if …]"]},
  {t: "Projection", f: ["garder des COLONNES", "[e[\"note\"] for e in table]", "une colonne = une liste"]},
  {t: "Calculer", f: ["compter, additionner", "moyenne = total / nombre", "meilleur : garder le max vu"], code: "notes = [15, 9, 17]\ntotal = 0\nfor n in notes:\n    total = total + n\nnb = len(notes)"},
  {t: "Valider", f: ["valeurs dans le bon intervalle", "pas de case vide, bon type", "repérer les doublons"]}
 ],
 trifus: [
  {t: "Trier", f: ["sorted(table, key=cle)", "key : ce qu'on compare", "reverse=True : décroissant"]},
  {t: "La clé", f: ["def cle(e): return e[\"note\"]", "ou lambda e: e[\"note\"]", "tri stable : égalités gardées"]},
  {t: "Bout à bout", f: ["mêmes descripteurs", "table1 + table2", "attention aux doublons"]},
  {t: "Jointure", f: ["une colonne commune", "associer les lignes égales", "sans ligne en face : perdue"], code: "e = {\"nom\": \"Tom\", \"classe\": \"1G4\"}\nn = {\"nom\": \"Tom\", \"note\": 9}\nif e[\"nom\"] == n[\"nom\"]:\n    f = {\"nom\": e[\"nom\"], \"note\": n[\"note\"]}"}
 ],
 conv: [
  {t: "Binaire (base 2)", f: ["deux chiffres : 0 et 1", "poids 1, 2, 4, 8, 16…", "1101 = 8 + 4 + 1 = 13"]},
  {t: "Décimal → binaire", f: ["divisions successives par 2", "lire les restes à l'envers", "13 → 1101"], code: "n = 13\nb = \"\"\nwhile n > 0:\n    b = str(n % 2) + b\n    n = n // 2"},
  {t: "Hexa (base 16)", f: ["0 à 9, puis A à F", "1 chiffre hexa = 4 bits", "1011 0110 → B6"]},
  {t: "L'octet", f: ["8 bits", "de 0 à 255", "bin(n) · hex(n) · int(t, 2)"]}
 ],
 repr: [
  {t: "Entiers relatifs", f: ["complément à 2", "inverser les bits, ajouter 1", "8 bits : de -128 à 127"]},
  {t: "Flottants", f: ["valeurs approchées", "0.1 + 0.2 != 0.3", "comparer avec un écart"]},
  {t: "Booléens", f: ["True, False", "tables de vérité", "and · or · not · xor"]},
  {t: "Texte", f: ["ASCII : 128 caractères", "Unicode, UTF-8 : tous", "ord(\"A\") = 65 · chr(65)"]}
 ],
 portes: [
  {t: "Les portes", f: ["ET : 1 si les deux valent 1", "OU : 1 si au moins un vaut 1", "NON : inverse · XOR : différents"]},
  {t: "Table de vérité", f: ["toutes les combinaisons d'entrées", "n entrées → 2ⁿ lignes", "une colonne par sous-expression"]},
  {t: "Lois utiles", f: ["NON (a ET b) = NON a OU NON b", "NON (a OU b) = NON a ET NON b", "and · or · not · ^ en Python"]},
  {t: "Additionner", f: ["demi-additionneur", "somme s = a XOR b", "retenue r = a ET b"]}
 ],
 machine: [
  {t: "Von Neumann", f: ["programme et données", "dans la même mémoire", "processeur + mémoire + entrées-sorties"]},
  {t: "Le processeur", f: ["unité de commande", "UAL : calculs, comparaisons", "registres : mini-mémoires rapides"]},
  {t: "Le cycle", f: ["chercher l'instruction (CO)", "la décoder", "l'exécuter, puis CO avance"]},
  {t: "L'assembleur", f: ["MOV · LDR · STR", "ADD · SUB · CMP", "BEQ · BNE · B (sauts) · HALT"]}
 ],
 systeme: [
  {t: "Le système", f: ["gère le matériel", "partage processeur et mémoire", "Linux, Windows, macOS, Android"]},
  {t: "L'arborescence", f: ["/ : la racine", "chemin absolu : /home/lina", "relatif : .. (parent), . (ici), ~"]},
  {t: "Les commandes", f: ["pwd · ls · cd", "mkdir · touch · cat", "cp · mv · rm"]},
  {t: "Les droits", f: ["u (propriétaire), g (groupe), o (autres)", "r lire · w écrire · x exécuter", "chmod u+x · chmod o-r · chmod 754"]}
 ],
 reseau: [
  {t: "Les paquets", f: ["message découpé et numéroté", "chaque paquet voyage seul", "routeurs : choisissent la route"]},
  {t: "Les adresses", f: ["IP : 192.168.1.20 (4 octets)", "/24 : réseau = 3 premiers nombres", "MAC : la carte réseau · DNS : nom → IP"]},
  {t: "Les couches", f: ["application (HTTP)", "transport (TCP) · internet (IP)", "accès au réseau (Wi-Fi, Ethernet)"]},
  {t: "Bit alterné", f: ["trame + bit 0 ou 1", "accusé (ACK) avec le même bit", "délai dépassé : on renvoie"]}
 ],
 html: [
  {t: "HTML", f: ["le contenu, la structure", "<p>texte</p> : balises", "<a href=\"…\"> : attributs"]},
  {t: "Balises utiles", f: ["<h1> titre · <p> paragraphe", "<a> lien · <img alt> image", "<ul><li> liste"]},
  {t: "CSS", f: ["la présentation", "sélecteur { propriété: valeur; }", "p · .classe · #id"]},
  {t: "Le DOM", f: ["la page est un arbre", "parents, enfants, frères", "bien imbriquer les balises"]}
 ],
 evenements: [
  {t: "Composants", f: ["bouton, champ de texte", "case à cocher, curseur", "liste déroulante, boutons radio"]},
  {t: "Événements", f: ["click · input · change", "keydown · mouseover · submit", "une fonction par événement"]},
  {t: "addEventListener", f: ["el.addEventListener(\"click\", f)", "f sans parenthèses !", "f est exécutée à chaque clic"]},
  {t: "Modifier la page", f: ["getElementById(\"id\")", "el.textContent = \"…\"", "el.style · el.classList"]}
 ],
 http: [
  {t: "Client et serveur", f: ["le navigateur demande", "le serveur répond", "JavaScript : côté client"]},
  {t: "L'URL", f: ["https://", "nom de domaine / chemin", "?nom=valeur&…"]},
  {t: "HTTP", f: ["requête : GET /page", "réponse : code, en-têtes, contenu", "200 · 403 · 404 · 500"]},
  {t: "HTTPS", f: ["échanges chiffrés", "certificat : identité du site", "le cadenas ≠ site honnête"]}
 ],
 formulaires: [
  {t: "Le formulaire", f: ["<form action method>", "name : nom du paramètre", "type : text, password, email"]},
  {t: "GET", f: ["paramètres dans l'URL", "visible, partageable", "recherches, filtres"]},
  {t: "POST", f: ["paramètres dans le corps", "rien dans l'URL", "mots de passe : POST + HTTPS"]},
  {t: "Côté serveur", f: ["toujours vérifier", "valeurs reçues = du texte", "int() pour les nombres"]}
 ],
 classiques: [
  {t: "Nombres", f: ["n % 2 == 0 : pair", "n % 10 : dernier chiffre", "n // 10 : enlève-le"], code: "n = 1234\ns = 0\nwhile n > 0:\n    s = s + n % 10\n    n = n // 10"},
  {t: "Chercher", f: ["mini = l[0], pas 0", "return True dans la boucle", "return False après la boucle"], code: "l = [5, 2, 8]\nmini = l[0]\nfor v in l:\n    if v < mini:\n        mini = v"},
  {t: "Calculer", f: ["accumulateur s = 0", "moyenne pondérée : Σ n × c / Σ c", "return mini, maxi : un tuple"]},
  {t: "Spécifier", f: ["t[ligne][colonne]", "assert len(l) > 0", "tester les cas limites"]}
 ],
 complements: [
  {t: "p-uplets nommés", f: ["chaque valeur a un nom", "{\"x\": 3, \"y\": 5}", "p[\"y\"] plutôt que p[1]"]},
  {t: "Bibliothèques", f: ["import math · from random import randint", "lire la documentation : help()", "éviter import *"]},
  {t: "Langages", f: ["mêmes idées, autre écriture", "compilé (C) ou interprété (Python)", "assembleur, JavaScript, Python…"]},
  {t: "Encodages", f: ["ASCII : 128 car., 7 bits", "ISO-8859-1 : 256 car., 1 octet", "UTF-8 : tout Unicode, 1 à 4 octets"]}
 ],
 histoire: [
  {t: "Avant 1945", f: ["1642 Pascaline · 1801 Jacquard", "1843 Ada Lovelace · 1854 Boole", "1936 machine de Turing"]},
  {t: "Premiers ordinateurs", f: ["1945 ENIAC · von Neumann", "1947 transistor", "1952 Grace Hopper · 1957 FORTRAN"]},
  {t: "Puces et réseaux", f: ["1969 ARPANET, UNIX", "1971 microprocesseur", "1973 Micral N · 1974 TCP/IP"]},
  {t: "Le Web et après", f: ["1989 le Web (Berners-Lee)", "1991 Linux, Python", "2007 smartphone · IA"]}
 ]
};
// Liens entre notions pour la carte globale : [de, vers]
window.CARTES_LIENS = [["var", "for"], ["var", "if"], ["var", "conv"], ["if", "while"], ["for", "listes"], ["for", "fonc"], ["conv", "repr"],
 ["listes", "tuples"], ["listes", "listes2"], ["listes", "dico"], ["fonc", "fonc2"],
 ["listes2", "tri"], ["listes2", "dicho"], ["dico", "glouton"], ["fonc2", "kppv"], ["dico", "tables"], ["tables", "requetes"], ["requetes", "trifus"], ["tri", "trifus"], ["repr", "portes"], ["portes", "machine"], ["machine", "systeme"], ["systeme", "reseau"], ["reseau", "http"], ["html", "evenements"], ["evenements", "formulaires"], ["http", "formulaires"], ["tuples", "complements"], ["fonc2", "classiques"], ["listes2", "classiques"], ["machine", "histoire"]];
