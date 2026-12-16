/* GOAT NSI : GOAT_PY.run(code) → Promise<{ ok, out, err, msg, line }>  (vrai Python, hors connexion après la 1re fois)
   GOAT_PY.test(code, tests) → Promise<{ ok, res: [{ expr, want, got, ok }], err, msg, line }>
   tests = [["maximum([3, 9, 2])", "9"], ...] : chaque expression est évaluée après le code, et comparée avec repr().
   Un résultat attendu qui commence par « ! » est une erreur : "!AssertionError" accepte toute AssertionError, quel que soit son message. */
(() => {
"use strict";
const TIMEOUT = 3000;
function run(src, opt = {}) {   // opt.inputs : réponses aux input() ; opt.timeout en ms
  return new Promise(res => {
    let w;
    try { w = new Worker("/engine/python-worker.js"); } catch (e) { return res({ ok: false, err: "Erreur", msg: "Python ne peut pas démarrer sur cet appareil.", line: -1, out: "" }); }
    const t = setTimeout(() => { w.terminate(); res({ ok: false, err: "Temps dépassé", msg: `Le programme tourne depuis plus de ${Math.round((opt.timeout || TIMEOUT) / 1000)} secondes : il y a sans doute une boucle infinie (une boucle while qui ne s'arrête jamais ?).`, line: -1, out: "" }); }, opt.timeout || TIMEOUT);
    w.onmessage = e => { clearTimeout(t); w.terminate(); res(e.data); };
    w.onerror = e => { clearTimeout(t); w.terminate(); res({ ok: false, err: "Erreur", msg: "Python n'a pas pu être chargé. Vérifie ta connexion (la première fois seulement).", line: -1, out: "" }); };
    w.postMessage(opt.inputs || opt.trace ? { src, inputs: opt.inputs, trace: !!opt.trace, maxSteps: opt.maxSteps } : src);
  });
}
const MARK = "\u0001GOAT\u0001";
async function test(code, tests) {
  const lines = tests.map(([ex], i) => `try:\n    _goat_r = repr(${ex})\nexcept BaseException as _goat_e:\n    _goat_r = "!" + type(_goat_e).__name__ + " : " + str(_goat_e)\nprint(${JSON.stringify(MARK)} + str(${i}) + ${JSON.stringify(MARK)} + _goat_r)`);
  const r = await run(code + "\n\n" + lines.join("\n"));
  const got = {};
  (r.out || "").split("\n").forEach(l => { const m = l.split(MARK); if (m.length === 3) got[+m[1]] = m[2]; });
  const res = tests.map(([expr, want], i) => ({ expr, want, got: got[i], ok: got[i] === want || (want[0] === "!" && typeof got[i] === "string" && got[i].startsWith(want)) }));
  const nLines = code.split("\n").length;
  return { ok: r.ok && res.every(x => x.ok), res, err: r.err, msg: r.msg, line: r.line > nLines ? -1 : r.line, crashed: !r.ok };
}
// trace(code) → les étapes du programme, ligne par ligne (pour « au ralenti » : engine/ralenti.js)
async function trace(src, opt = {}) {
  const r = await run(src, { inputs: opt.inputs, trace: true, timeout: opt.timeout || 8000, maxSteps: opt.maxSteps });
  try { r.steps = JSON.parse(r.steps || "[]"); } catch (e) { r.steps = []; }
  return r;
}
window.GOAT_PY = { run, test, trace };
})();
