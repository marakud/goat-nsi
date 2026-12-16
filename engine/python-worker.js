/* GOAT NSI : exécute du vrai Python (Brython 3.15, licence BSD : voir engine/BRYTHON-LICENCE.txt)
   dans un « worker », à part de la page : une boucle infinie ne bloque pas l'appli, on arrête le worker.
   Reçoit le code Python, renvoie { ok, out } ou { ok: false, err, msg, line }.
   Avec { trace: true }, renvoie aussi steps (JSON des étapes, pour « au ralenti ») et trop (trop d'étapes, arrêté). */
importScripts("/engine/brython.min.js");
const H = `
from browser import self as W
_t = []
def _print(*a, sep=" ", end=chr(10)):
    _t.append(sep.join(str(x) for x in a) + end)
_inp = [str(x) for x in W.INP] if W.HASINP else None
def _input(prompt=""):
    if _inp is None:
        raise RuntimeError("input n'est pas utilisé ici : mets directement une valeur dans une variable.")
    if not _inp:
        raise EOFError("il manque une réponse pour input() : ajoute une ligne dans « Réponses aux input() ».")
    v = _inp.pop(0)
    _t.append(str(prompt) + v + chr(10))
    return v
try:
    exec(W.SRC, {"print": _print, "input": _input, "__name__": "__main__"})
    W.OK = True
except BaseException as e:
    W.OK = False
    W.ERR = type(e).__name__
    W.MSG = str(e)
    tb = e.__traceback__
    ln = -1
    while tb is not None:
        if tb.tb_frame.f_code.co_filename == "<string>":
            ln = tb.tb_lineno
        tb = tb.tb_next
    if ln < 0 and hasattr(e, "lineno") and e.lineno:
        ln = e.lineno
    W.LINE = ln
W.OUT = "".join(_t)
`;
// mode « au ralenti » : le même programme, suivi ligne par ligne avec sys.settrace (module _sys de Brython).
// Chaque étape : [événement, ligne, longueur de l'affichage, pile d'appels [[nom, ligne, [[variable, repr]]]], valeur renvoyée]
const HT = `
import _sys
from browser import self as W
_t = []
_n = [0]
def _print(*a, sep=" ", end=chr(10)):
    s = sep.join(str(x) for x in a) + end
    _t.append(s)
    _n[0] += len(s)
_inp = [str(x) for x in W.INP] if W.HASINP else None
def _input(prompt=""):
    if _inp is None:
        raise RuntimeError("input n'est pas utilisé ici : mets directement une valeur dans une variable.")
    if not _inp:
        raise EOFError("il manque une réponse pour input() : ajoute une ligne dans « Réponses aux input() ».")
    v = _inp.pop(0)
    s = str(prompt) + v + chr(10)
    _t.append(s)
    _n[0] += len(s)
    return v
_steps = []
_MAX = int(W.MAXSTEPS)
class _Trop(Exception):
    pass
def _r(v):
    try:
        s = repr(v)
    except BaseException:
        s = "?"
    return s if len(s) <= 160 else s[:157] + "…"
def _vars(d):
    o = []
    for k in list(d.keys()):
        if k.startswith("_") or k in ("print", "input"):
            continue
        v = d[k]
        n = type(v).__name__
        if n == "function":
            o.append([k, "fonction"])
        elif n in ("module", "type", "builtin_function_or_method", "method"):
            continue
        else:
            o.append([k, _r(v)])
    return o
def _tr(f, ev, arg):
    if f.f_code.co_filename != "<eleve>":
        return None
    if ev in ("line", "return", "exception"):
        st = []
        g = f
        while g is not None and g.f_code.co_filename == "<eleve>":
            st.append([g.f_code.co_name, g.f_lineno, _vars(g.f_locals)])
            g = g.f_back
        st.reverse()
        rv = _r(arg) if ev == "return" else (type(arg[1]).__name__ if ev == "exception" and arg else "")
        _steps.append([ev, f.f_lineno, _n[0], st, rv])
        if len(_steps) > _MAX:
            raise _Trop()
    return _tr
def _j(x):
    if isinstance(x, str):
        return '"' + x.replace(chr(92), chr(92) * 2).replace('"', chr(92) + '"').replace(chr(10), chr(92) + "n").replace(chr(13), chr(92) + "r").replace(chr(9), chr(92) + "t") + '"'
    if isinstance(x, int):
        return str(x)
    return "[" + ",".join(_j(y) for y in x) + "]"
W.TROP = False
try:
    _c = compile(W.SRC, "<eleve>", "exec")
    _sys.settrace(_tr)
    try:
        exec(_c, {"print": _print, "input": _input, "__name__": "__main__"})
    finally:
        _sys.settrace(None)
    W.OK = True
except _Trop:
    W.OK = True
    W.TROP = True
except BaseException as e:
    W.OK = False
    W.ERR = type(e).__name__
    W.MSG = str(e)
    tb = e.__traceback__
    ln = -1
    while tb is not None:
        if tb.tb_frame.f_code.co_filename == "<eleve>":
            ln = tb.tb_lineno
        tb = tb.tb_next
    if ln < 0 and hasattr(e, "lineno") and e.lineno:
        ln = e.lineno
    W.LINE = ln
W.OUT = "".join(_t)
W.STEPS = _j(_steps)
`;
let ready = false;
onmessage = e => {
  try {
    if (!ready) { brython({ debug: 0 }); ready = true; }
    const d = typeof e.data === "string" ? { src: e.data } : e.data;
    self.SRC = d.src; self.HASINP = Array.isArray(d.inputs); self.INP = self.HASINP ? d.inputs : []; self.OK = false; self.OUT = ""; self.ERR = ""; self.MSG = ""; self.LINE = -1;
    self.MAXSTEPS = d.maxSteps || 800; self.STEPS = "[]"; self.TROP = false;
    __BRYTHON__.runPythonSource(d.trace ? HT : H);
    const r = { ok: !!self.OK, out: String(self.OUT || ""), err: String(self.ERR || ""), msg: String(self.MSG || ""), line: +self.LINE };
    if (d.trace) { r.steps = String(self.STEPS || "[]"); r.trop = !!self.TROP; }
    postMessage(r);
  } catch (x) { postMessage({ ok: false, out: "", err: "Erreur", msg: String(x && x.message || x), line: -1 }); }
};
