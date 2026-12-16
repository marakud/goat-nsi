#!/usr/bin/env python3
"""GOAT NSI : repère automatiquement les idées fausses derrière les mauvaises réponses.

Pour chaque exercice Python dont la réponse est l'affichage d'un programme (qcm et saisie marqués run, predis),
le programme est rejoué avec des « mutants » : des versions qui suivent une idée fausse (range qui va jusqu'à n,
listes qui commencent à 1, b = a qui copie la liste…). Si un mutant affiche exactement une mauvaise réponse,
cette réponse est reliée à l'idée fausse. Le résultat va dans parcours/idees-auto.js (rien à faire à la main).

À relancer après chaque modification de parcours/lecons.js :   python3 outils/idees_auto.py
"""
import ast, contextlib, io, json, os, signal, subprocess, sys

ICI = os.path.dirname(os.path.abspath(__file__))
RACINE = os.path.dirname(ICI)
PYTHON = {"var", "for", "if", "while", "listes", "listes2", "tuples", "dico", "fonc", "fonc2", "classiques"}

def lignes(t):
    l = [" ".join(x.split()) for x in str(t).replace("\r", "").split("\n")]
    while l and l[-1] == "":
        l.pop()
    return "\n".join(l)

class Trop(Exception):
    pass

def executer(code):
    def stop(*a):
        raise Trop()
    buf = io.StringIO()
    signal.signal(signal.SIGALRM, stop)
    signal.setitimer(signal.ITIMER_REAL, 0.5)
    try:
        with contextlib.redirect_stdout(buf):
            exec(compile(code, "<m>", "exec"), {"__name__": "__main__"})
        return buf.getvalue()
    except BaseException:
        return None
    finally:
        signal.setitimer(signal.ITIMER_REAL, 0)

# ---------- les mutants : chacun suit une idée fausse ----------
AIDE = '''
import builtins as _b
'''
def prefixe(txt):
    return lambda code: AIDE + txt + "\n" + code

def par_ast(Transfo):
    def m(code):
        arbre = ast.parse(code)
        t = Transfo()
        arbre = t.visit(arbre)
        if not getattr(t, "touche", False):
            return None
        ast.fix_missing_locations(arbre)
        return ast.unparse(arbre)
    return m

class Indice1(ast.NodeTransformer):        # t[1] serait la première case
    def visit_Subscript(self, n):
        self.generic_visit(n)
        s = n.slice
        if isinstance(s, ast.Constant) and isinstance(s.value, int) and not isinstance(s.value, bool) and s.value >= 1:
            self.touche = True
            n.slice = ast.Constant(s.value - 1)
        return n

class Op(ast.NodeTransformer):
    DE = A = None
    def visit_BinOp(self, n):
        self.generic_visit(n)
        if isinstance(n.op, self.DE):
            self.touche = True
            n.op = self.A()
        return n
class DivEntiere(Op): DE, A = ast.Div, ast.FloorDiv
class ModQuotient(Op): DE, A = ast.Mod, ast.FloorDiv
class PuisFois(Op): DE, A = ast.Pow, ast.Mult

class AndOr(ast.NodeTransformer):
    def visit_BoolOp(self, n):
        self.generic_visit(n)
        self.touche = True
        n.op = ast.Or() if isinstance(n.op, ast.And) else ast.And()
        return n

class Gauche(ast.NodeTransformer):         # calcul de gauche à droite, sans priorité
    def visit_BinOp(self, n):
        termes, ops = [], []
        def plat(x):
            if isinstance(x, ast.BinOp) and isinstance(x.op, (ast.Add, ast.Sub, ast.Mult, ast.Div, ast.FloorDiv, ast.Mod)) and not getattr(x, "_par", False):
                plat(x.left); ops.append(x.op); plat(x.right)
            else:
                termes.append(self.visit(x))
        plat(n)
        if len(ops) < 2:
            return ast.BinOp(termes[0], ops[0], termes[1]) if ops else termes[0]
        r = termes[0]
        for o, t in zip(ops, termes[1:]):
            r = ast.BinOp(r, o, t)
        self.touche = True
        return r
def gauche(code):
    a = ast.parse(code)
    avant = ast.unparse(a)
    t = Gauche()
    b = t.visit(a)
    ast.fix_missing_locations(b)
    apres = ast.unparse(b)
    return apres if apres != avant else None

class CopieListe(ast.NodeTransformer):     # b = a copierait la liste
    def visit_Assign(self, n):
        if len(n.targets) == 1 and isinstance(n.targets[0], ast.Name) and isinstance(n.value, ast.Name):
            self.touche = True
            n.value = ast.parse(f"(__import__('copy').copy({n.value.id}))", mode="eval").body
        return n

class ElifTous(ast.NodeTransformer):       # avec elif, tous les cas vrais s'exécuteraient
    def visit_If(self, n):
        self.generic_visit(n)
        if len(n.orelse) == 1 and isinstance(n.orelse[0], ast.If):
            self.touche = True
            e = n.orelse[0]
            return [ast.If(n.test, n.body, []), e]
        return n

class ReturnContinue(ast.NodeTransformer): # après return, la fonction continuerait
    def visit_FunctionDef(self, n):
        class R(ast.NodeTransformer):
            vu = False
            def visit_FunctionDef(self, f): return f
            def visit_Return(self, r):
                R.vu = True
                return ast.parse(f"if not _rv: _rv.append({ast.unparse(r.value) if r.value else 'None'})").body[0]
        R().visit(n)
        if R.vu:
            self.touche = True
            n.body = ast.parse("_rv = []").body + n.body + ast.parse("return _rv[0] if _rv else None").body
        return n

class AppelAffiche(ast.NodeTransformer):   # appeler une fonction afficherait son résultat
    def visit_Module(self, n):
        noms = {f.name for f in n.body if isinstance(f, ast.FunctionDef)}
        for i, s in enumerate(n.body):
            if isinstance(s, ast.Expr) and isinstance(s.value, ast.Call) and isinstance(s.value.func, ast.Name) and s.value.func.id in noms:
                self.touche = True
                n.body[i] = ast.parse(f"_v = {ast.unparse(s.value)}\nif _v is not None: print(_v)").body
        n.body = [x for s in n.body for x in (s if isinstance(s, list) else [s])]
        return n

class LocaleGlobale(ast.NodeTransformer):  # changer le paramètre changerait la variable du programme
    def visit_FunctionDef(self, n):
        ps = [a.arg for a in n.args.args]
        if not ps:
            return n
        maj = ast.parse("\n".join(f"if {p!r} in globals(): globals()[{p!r}] = {p}" for p in ps)).body
        class R(ast.NodeTransformer):
            def visit_FunctionDef(self, f): return f
            def visit_Return(self, r):
                return ast.parse(f"_rv = {ast.unparse(r.value) if r.value else 'None'}").body + maj + ast.parse("return _rv").body
        R().visit(n)
        n.body = n.body + maj
        self.touche = True
        return n

class NomValeur(ast.NodeTransformer):      # print(x) afficherait le nom x
    def visit_Call(self, n):
        self.generic_visit(n)
        if isinstance(n.func, ast.Name) and n.func.id == "print":
            for i, a in enumerate(n.args):
                if isinstance(a, ast.Name):
                    self.touche = True
                    n.args[i] = ast.Constant(a.id)
        return n

class DictValeurs(ast.NodeTransformer):    # for sur un dictionnaire parcourrait les valeurs
    def visit_For(self, n):
        self.generic_visit(n)
        if isinstance(n.iter, (ast.Name, ast.Dict)):
            self.touche = True
            n.iter = ast.parse(f"(lambda _d: _d.values() if isinstance(_d, dict) else _d)({ast.unparse(n.iter)})", mode="eval").body
        return n

class Indentation(ast.NodeTransformer):    # le décalage ne changerait rien : print dans la boucle ↔ après la boucle
    def visit_Module(self, n):
        self.generic_visit(n)
        return n
    def corps(self, body):
        out = []
        for i, s in enumerate(body):
            if isinstance(s, (ast.For, ast.While)) and not s.orelse:
                dedans = [x for x in s.body if isinstance(x, ast.Expr) and isinstance(x.value, ast.Call) and getattr(x.value.func, "id", "") == "print"]
                if dedans and len(dedans) < len(s.body):
                    self.touche = True
                    s.body = [x for x in s.body if x not in dedans]
                    out += [s] + dedans
                    continue
                if i + 1 < len(body) and isinstance(body[i + 1], ast.Expr) and isinstance(body[i + 1].value, ast.Call) and getattr(body[i + 1].value.func, "id", "") == "print":
                    self.touche = True
                    s.body = s.body + [body[i + 1]]
                    body[i + 1] = ast.Pass()
            out.append(s)
        return out
    def generic_visit(self, n):
        for champ in ("body", "orelse"):
            if isinstance(getattr(n, champ, None), list):
                setattr(n, champ, self.corps(getattr(n, champ)))
        return super().generic_visit(n)

class WhileUnTour(ast.NodeTransformer):    # while ferait toujours au moins un tour
    def visit_While(self, n):
        self.generic_visit(n)
        self.touche = True
        return ast.parse("_premier = True").body + [ast.While(ast.parse(f"_premier or ({ast.unparse(n.test)})", mode="eval").body,
                                                                  ast.parse("_premier = False").body + n.body, [])]

class LenIndice(ast.NodeTransformer):      # len(t) serait le dernier indice
    def visit_Call(self, n):
        self.generic_visit(n)
        if isinstance(n.func, ast.Name) and n.func.id == "len":
            self.touche = True
            return ast.BinOp(n, ast.Sub(), ast.Constant(1))
        return n

class AffectationSuit(ast.NodeTransformer):  # b = a (nombres) : b suivrait a
    def visit_Module(self, n):
        liens, out = {}, []
        for s in n.body:
            out.append(s)
            if isinstance(s, ast.Assign) and len(s.targets) == 1 and isinstance(s.targets[0], ast.Name):
                t = s.targets[0].id
                if isinstance(s.value, ast.Name):
                    liens.setdefault(s.value.id, []).append(t)
                elif t in liens:
                    for b in liens[t]:
                        self.touche = True
                        out.append(ast.parse(f"{b} = {t}").body[0])
        n.body = out
        return n

MUTANTS = [
    ("range-fin", prefixe("def range(*a):\n    a = list(a)\n    if len(a) == 1: a = [0, a[0]]\n    pas = a[2] if len(a) > 2 else 1\n    return _b.range(a[0], a[1] + (1 if pas > 0 else -1), pas)")),
    ("range-1", prefixe("def range(*a):\n    return _b.range(1, a[0] + 1) if len(a) == 1 else _b.range(*a)")),
    ("indice-1", par_ast(Indice1)),
    ("division", par_ast(DivEntiere)),
    ("modulo", par_ast(ModQuotient)),
    ("puissance", par_ast(PuisFois)),
    ("priorite", gauche),
    ("and-or", par_ast(AndOr)),
    ("copie-liste", par_ast(CopieListe)),
    ("affectation-suit", par_ast(AffectationSuit)),
    ("elif-tous", par_ast(ElifTous)),
    ("return-continue", par_ast(ReturnContinue)),
    ("appel-affiche", par_ast(AppelAffiche)),
    ("locale-globale", par_ast(LocaleGlobale)),
    ("dict-valeurs", par_ast(DictValeurs)),
    ("indentation", par_ast(Indentation)),
    ("while-un-tour", par_ast(WhileUnTour)),
    ("len-indice", par_ast(LenIndice)),
    ("print-virgule", prefixe("def print(*a, sep=' ', end='\\n'):\n    _b.print(*a, sep='', end=end)")),
    ("guillemets", prefixe("def print(*a, sep=' ', end='\\n'):\n    _b.print(*[repr(x) if isinstance(x, str) else x for x in a], sep=sep, end=end)")),
    ("nom-valeur", par_ast(NomValeur)),
    ("texte-nombre", prefixe("class _S(str):\n    pass") if False else None),
]
MUTANTS = [m for m in MUTANTS if m[1]]

def analyser(code):
    vrai = executer(code)
    if vrai is None:
        return None, {}
    sorties = {}
    for nom, mut in MUTANTS:
        try:
            m = mut(code)
        except Exception:
            m = None
        if not m:
            continue
        o = executer(m)
        if o is None or lignes(o) == lignes(vrai) or lignes(o) == "":
            continue
        sorties.setdefault(lignes(o), nom)
    return vrai, sorties

def main():
    js = os.path.join(RACINE, "parcours", "lecons.js")
    data = json.loads(subprocess.check_output(["node", "-e", "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.PARCOURS))", js]))
    res, n = {}, 0
    for u in data["units"]:
        if u["id"] not in PYTHON:
            continue
        for li, l in enumerate(u["lessons"]):
            for i, e in enumerate(l["ex"]):
                eid = f"{u['id']}-{li}-{i}"
                if e["t"] == "predis" or (e["t"] in ("qcm", "saisie") and e.get("run") and e.get("code")):
                    vrai, sorties = analyser(e["code"])
                    if not sorties:
                        continue
                    if e["t"] == "qcm":
                        m = {o: sorties[lignes(o)] for o in e["o"][1:] if lignes(o) in sorties}
                    else:
                        m = sorties
                    if m:
                        res[eid] = m
                        n += len(m)
    sortie = os.path.join(RACINE, "parcours", "idees-auto.js")
    with open(sortie, "w", encoding="utf-8") as f:
        f.write("// Fichier créé par outils/idees_auto.py : ne pas modifier à la main.\n")
        f.write("// exercice → { mauvaise réponse (affichage) : idée fausse (engine/idees.js) }\n")
        f.write("window.IDEES_AUTO = " + json.dumps(res, ensure_ascii=False, indent=0) + ";\n")
    print(f"{len(res)} exercices, {n} mauvaises réponses reliées à une idée fausse")
    compte = {}
    for m in res.values():
        for v in m.values():
            compte[v] = compte.get(v, 0) + 1
    print(sorted(compte.items(), key=lambda x: -x[1]))

if __name__ == "__main__":
    main()
