/* GOAT NSI : exécute du vrai Python (Brython 3.15, licence BSD : voir engine/BRYTHON-LICENCE.txt)
   dans un « worker », à part de la page : une boucle infinie ne bloque pas l'appli, on arrête le worker.
   Reçoit le code Python, renvoie { ok, out } ou { ok: false, err, msg, line }. */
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
let ready = false;
onmessage = e => {
  try {
    if (!ready) { brython({ debug: 0 }); ready = true; }
    const d = typeof e.data === "string" ? { src: e.data } : e.data;
    self.SRC = d.src; self.HASINP = Array.isArray(d.inputs); self.INP = self.HASINP ? d.inputs : []; self.OK = false; self.OUT = ""; self.ERR = ""; self.MSG = ""; self.LINE = -1;
    __BRYTHON__.runPythonSource(H);
    postMessage({ ok: !!self.OK, out: String(self.OUT || ""), err: String(self.ERR || ""), msg: String(self.MSG || ""), line: +self.LINE });
  } catch (x) { postMessage({ ok: false, out: "", err: "Erreur", msg: String(x && x.message || x), line: -1 }); }
};
