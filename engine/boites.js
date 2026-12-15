/* GOAT NSI : moteur commun des missions « boîtes ».
   Chaque mission définit window.MISSION (chapitres, défis, glisser-déposer, atelier),
   puis charge ce fichier. Il contient un petit interpréteur Python animé :
   variables, calculs, if/elif/else, for, while, listes, tuples, dictionnaires, fonctions. */
(() => {
"use strict";
const M = window.MISSION;
const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const RM = window.GOAT_REGLAGES ? GOAT_REGLAGES.calme() : matchMedia("(prefers-reduced-motion: reduce)").matches;
let SPD = 1, SOUND = true, ac = null, busy = false, asking = false;
const sleep = ms => new Promise(r => setTimeout(r, RM ? 0 : ms * SPD));
const $ = id => document.getElementById(id);

/* ---------- page ---------- */
if (M.bg) document.documentElement.style.setProperty("--bg", `light-dark(${M.bg[0]},${M.bg[1]})`);
const LINA = `<svg viewBox="0 0 52 52" width="52" height="52" aria-hidden="true"><circle cx="26" cy="26" r="25" fill="#ffd23f"/><path d="M8 30 Q26 -6 44 30 Q40 16 26 15 Q12 16 8 30Z" fill="#6b3d1f"/><circle cx="26" cy="30" r="13" fill="#f0c9a0"/><circle cx="21" cy="29" r="2" fill="#22124f"/><circle cx="31" cy="29" r="2" fill="#22124f"/><path d="M21 35 Q26 39 31 35" stroke="#22124f" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
document.body.innerHTML = `
<header class="band"><div class="wrap">
 <a class="goatback" href="/"><img src="/icons/goat.svg" alt="">GOAT NSI</a>
 <div class="toprow"><h1>${esc(M.title)}</h1><span class="stars" id="stars"></span><div class="hd"><button type="button" id="snd" aria-pressed="true">Son : oui</button><button type="button" id="spd" aria-pressed="false">Vitesse : normale</button></div></div>
 <p>${esc(M.subtitle || "Clique sur « Exécuter » et regarde ce que fait Python, ligne par ligne.")}</p>
 <nav id="nav" aria-label="Chapitres"></nav>
</div></header>
<main class="band"><div class="wrap">
 <section class="lesson" id="lesson"></section>
 <div class="work">
  <section class="panel" aria-label="Code"><div id="left"></div>
   <div class="say">${LINA}<div class="bub" id="bub" aria-live="polite"></div></div></section>
  <section class="stagecol"><div class="stage" id="stage" aria-label="Étagère de boîtes">
   <div class="belts" id="belts"></div>
   <div class="shelf" id="shelf"></div>
   <div class="verdict" id="verdict" hidden></div>${M.print ? '<div class="screen" id="screen" hidden><b>Écran (print)</b><pre id="out"></pre></div>' : ""}
   <div class="floor">
    <div class="src"><b id="src">123</b>Valeurs neuves</div>
    <div class="mach"><div class="mrow" id="mrow"><div class="ms" id="mL"></div><div class="mop" id="mOp">?</div><div class="ms" id="mR"></div><div class="mop">→</div><div class="ms" id="mRes"></div></div>Machine</div>
    <div class="bin"><svg id="bin" width="62" height="64" viewBox="0 0 62 64" aria-hidden="true"><rect x="6" y="8" width="50" height="8" rx="3" fill="#6d5fb0"/><rect x="24" y="2" width="14" height="8" rx="3" fill="#6d5fb0"/><path d="M10 18 H52 L48 62 H14 Z" fill="#8a7cd0"/><path d="M22 26 V54 M31 26 V54 M40 26 V54" stroke="#5a4aa0" stroke-width="4" stroke-linecap="round"/></svg>Poubelle</div>
   </div></div></section>
 </div></div></main>`;
if (M.theme) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", M.theme);
const stage = $("stage"), shelf = $("shelf"), bub = $("bub");

/* ---------- valeurs Python ---------- */
class PyList { constructor(a) { this.items = a } }
class PyTuple { constructor(a) { this.items = a } }
class PyDict { constructor() { this.m = new Map() } }
class PyRange { constructor(a) { this.items = a } }
class PyFunc { constructor(n, p, b) { this.name = n; this.params = p; this.body = b } }
const isCont = v => v instanceof PyList || v instanceof PyTuple || v instanceof PyDict;
const typ = v => typeof v === "number" ? "int" : typeof v === "string" ? "str" : typeof v === "boolean" ? "bool" : v === null ? "None"
  : v instanceof PyList ? "list" : v instanceof PyTuple ? "tuple" : v instanceof PyDict ? "dict" : v instanceof PyRange ? "range" : v instanceof PyFunc ? "function" : "?";
const TN = {int:"un nombre", str:"un texte", bool:"un booléen", None:"None", list:"une liste", tuple:"un tuple", dict:"un dictionnaire", range:"un range", function:"une fonction"};
function fmt(v) {
  if (typeof v === "string") return `"${v}"`;
  if (typeof v === "boolean") return v ? "True" : "False";
  if (v === null) return "None";
  if (v instanceof PyList || v instanceof PyRange) return "[" + v.items.map(fmt).join(", ") + "]";
  if (v instanceof PyTuple) return "(" + v.items.map(fmt).join(", ") + (v.items.length === 1 ? "," : "") + ")";
  if (v instanceof PyDict) return "{" + [...v.m.values()].map(e => fmt(e.k) + ": " + fmt(e.v)).join(", ") + "}";
  if (v instanceof PyFunc) return `<fonction ${v.name}>`;
  return String(v);
}
const truthy = v => v instanceof PyList || v instanceof PyTuple || v instanceof PyRange ? v.items.length > 0 : v instanceof PyDict ? v.m.size > 0 : v instanceof PyFunc ? true : !!v;
const PyErr = msg => ({ py: true, msg });
const CANCEL = { cancel: true };
const KW = new Set("and as assert break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" "));
function hkey(k) {
  if (k instanceof PyList || k instanceof PyDict) throw PyErr("Une liste ou un dictionnaire ne peut pas servir de clé : une clé doit être un nombre, un texte ou un tuple. Erreur TypeError !");
  return (typeof k === "boolean" ? "int" : typ(k)) + ":" + (typeof k === "boolean" ? +k : fmt(k));
}
function noNest(v) {
  if (v instanceof PyList || v instanceof PyDict || (v instanceof PyTuple && v.items.some(x => isCont(x))))
    throw PyErr("Ranger une liste ou un dictionnaire DANS une autre boîte à cases, c'est pour plus tard ! Ici, les cases contiennent des nombres, des textes, des booléens ou des tuples simples.");
  if (v instanceof PyRange) throw PyErr("range(…) sert à fabriquer le tapis d'une boucle for. Pour en faire une liste : list(range(…)).");
  return v;
}
function eq(a, b) {
  const num = x => typeof x === "number" || typeof x === "boolean";
  if (num(a) && num(b)) return +a === +b;
  if (typeof a !== typeof b) return false;
  if (a === b) return true;
  if ((a instanceof PyList && b instanceof PyList) || (a instanceof PyTuple && b instanceof PyTuple)) return a.items.length === b.items.length && a.items.every((x, i) => eq(x, b.items[i]));
  if (a instanceof PyDict && b instanceof PyDict) return a.m.size === b.m.size && [...a.m].every(([k, e]) => b.m.has(k) && eq(e.v, b.m.get(k).v));
  return false;
}
const SYM = {"-":"−","*":"×","<=":"≤",">=":"≥"};
function binop(op, a, b) {
  const ta = typ(a), tb = typ(b), num = x => typeof x === "number" || typeof x === "boolean";
  const bad = () => PyErr(`Python ne sait pas faire ${fmt(a)} ${SYM[op] || op} ${fmt(b)} : on ne mélange pas ${TN[ta]} et ${TN[tb]} comme ça. Erreur TypeError !`);
  switch (op) {
    case "+":
      if (num(a) && num(b)) return +a + +b;
      if (ta === "str" && tb === "str") { if ((a + b).length > 80) throw PyErr("Ce texte deviendrait trop long pour l'animation."); return a + b; }
      if (ta === "list" && tb === "list") return new PyList([...a.items, ...b.items]);
      if (ta === "tuple" && tb === "tuple") return new PyTuple([...a.items, ...b.items]);
      throw bad();
    case "-": if (num(a) && num(b)) return a - b; throw bad();
    case "*": {
      if (num(a) && num(b)) return a * b;
      const [s, n] = typeof a === "number" ? [b, a] : [a, b];
      if (typeof n === "number" && (typeof s === "string" || s instanceof PyList || s instanceof PyTuple)) {
        const k = Math.max(0, n);
        if (typeof s === "string") { if (s.length * k > 80) throw PyErr("Ce texte deviendrait trop long pour l'animation."); return s.repeat(k); }
        if (s.items.length * k > 30) throw PyErr("Cette liste deviendrait trop longue pour l'animation (30 cases au maximum).");
        const it = []; for (let i = 0; i < k; i++) it.push(...s.items);
        return s instanceof PyList ? new PyList(it) : new PyTuple(it);
      }
      throw bad();
    }
    case "//": case "%":
      if (num(a) && num(b)) { if (+b === 0) throw PyErr("Division par zéro : impossible ! Erreur ZeroDivisionError."); const q = Math.floor(a / b); return op === "//" ? q : a - b * q; }
      throw bad();
    case "==": return eq(a, b);
    case "!=": return !eq(a, b);
    case "<": case ">": case "<=": case ">=":
      if (!((num(a) && num(b)) || (ta === "str" && tb === "str"))) throw PyErr(`On ne peut pas comparer ${TN[ta]} et ${TN[tb]} avec ${SYM[op] || op}. Erreur TypeError !`);
      return op === "<" ? a < b : op === ">" ? a > b : op === "<=" ? a <= b : a >= b;
    case "in": case "not in": {
      let r;
      if (tb === "str") { if (ta !== "str") throw PyErr("Pour chercher dans un texte, il faut chercher un texte. Erreur TypeError !"); r = b.includes(a); }
      else if (tb === "list" || tb === "tuple" || tb === "range") r = b.items.some(x => eq(x, a));
      else if (tb === "dict") r = b.m.has(hkey(a));
      else throw PyErr(`On ne peut pas chercher dans ${TN[tb]}. Erreur TypeError !`);
      return op === "in" ? r : !r;
    }
  }
  throw PyErr(`Opération inconnue : ${op}`);
}
function getItem(o, i, n) {
  const nm = n ? `« ${n} »` : fmt(o);
  if (o instanceof PyDict) {
    const e = o.m.get(hkey(i));
    if (!e) throw PyErr(`Il n'y a pas de tiroir ${fmt(i)} dans ${nm}. ${o.m.size ? `Les clés sont : ${[...o.m.values()].map(x => fmt(x.k)).join(", ")}.` : "Le dictionnaire est vide."} Erreur KeyError !`);
    return { v: e.v, k: hkey(i) };
  }
  let arr;
  if (o instanceof PyList || o instanceof PyTuple || o instanceof PyRange) arr = o.items;
  else if (typeof o === "string") arr = [...o];
  else throw PyErr(`On ne peut pas utiliser de crochets [ ] sur ${TN[typ(o)]} (${fmt(o)}). Erreur TypeError !`);
  if (typeof i !== "number") throw PyErr(`Le numéro de case doit être un nombre entier, pas ${TN[typ(i)]} (${fmt(i)}). Erreur TypeError !`);
  const k = i < 0 ? arr.length + i : i;
  if (k < 0 || k >= arr.length) throw PyErr(arr.length ? `La case n°${i} n'existe pas : ${nm} a ${arr.length} case${arr.length > 1 ? "s" : ""}, numérotées de 0 à ${arr.length - 1}. Erreur IndexError !` : `${nm} est vide : il n'y a aucune case. Erreur IndexError !`);
  return { v: arr[k], k };
}
const dictView = (d, m) => new PyList([...d.m.values()].map(e => m === "keys" ? e.k : m === "values" ? e.v : new PyTuple([e.k, e.v])));
const ints = (a, f) => a.forEach(x => { if (typeof x !== "number") throw PyErr(`${f}(…) attend des nombres entiers, pas ${TN[typ(x)]}. Erreur TypeError !`); });
const arity = (a, f, lo, hi = lo) => { if (a.length < lo || a.length > hi) throw PyErr(`${f}(…) attend ${lo === hi ? lo : `${lo} à ${hi}`} valeur${hi > 1 ? "s" : ""} entre les parenthèses, pas ${a.length}. Erreur TypeError !`); };
const seq = (v, f) => { if (v instanceof PyList || v instanceof PyTuple || v instanceof PyRange) return v.items; if (typeof v === "string") return [...v]; if (v instanceof PyDict) return [...v.m.values()].map(e => e.k); throw PyErr(`${f}(…) ne sait pas parcourir ${TN[typ(v)]}. Erreur TypeError !`); };
const BUILTIN = {
  len(a) { arity(a, "len", 1); const v = a[0]; if (v instanceof PyDict) return v.m.size; if (typeof v === "string") return [...v].length; if (v instanceof PyList || v instanceof PyTuple || v instanceof PyRange) return v.items.length; throw PyErr(`len ne sait pas compter ${TN[typ(v)]} (${fmt(v)}). Erreur TypeError !`); },
  range(a) { arity(a, "range", 1, 3); ints(a, "range"); const [s, e, p] = a.length === 1 ? [0, a[0], 1] : [a[0], a[1], a[2] ?? 1];
    if (p === 0) throw PyErr("range ne peut pas avancer d'un pas de 0. Erreur ValueError !");
    const it = []; for (let x = s; p > 0 ? x < e : x > e; x += p) { it.push(x); if (it.length > 200) break; } return new PyRange(it); },
  list(a) { arity(a, "list", 0, 1); return new PyList(a.length ? seq(a[0], "list").map(noNest) : []); },
  tuple(a) { arity(a, "tuple", 0, 1); return new PyTuple(a.length ? seq(a[0], "tuple").map(noNest) : []); },
  str(a) { arity(a, "str", 1); return typeof a[0] === "string" ? a[0] : fmt(a[0]); },
  int(a) { arity(a, "int", 1, 2); const v = a[0];
    if (a.length === 2) { ints([a[1]], "int"); if (typeof v !== "string") throw PyErr("Avec une base, int attend un texte, par exemple int(\"101\", 2)."); const b = a[1], dg = "0123456789abcdefghijklmnopqrstuvwxyz".slice(0, b);
      const s = v.toLowerCase().replace(/^0[bxo]/, ""); if (!s || [...s].some(c => !dg.includes(c))) throw PyErr(`${fmt(v)} n'est pas un nombre écrit en base ${b}. Erreur ValueError !`); return parseInt(s, b); }
    if (typeof v === "number") return v; if (typeof v === "boolean") return +v;
    if (typeof v === "string" && /^\s*-?\d+\s*$/.test(v)) return parseInt(v, 10);
    throw PyErr(`int ne sait pas transformer ${fmt(v)} en nombre entier. Erreur ValueError !`); },
  abs(a) { arity(a, "abs", 1); ints(a, "abs"); return Math.abs(a[0]); },
  max(a) { const it = a.length === 1 ? seq(a[0], "max") : a; if (!it.length) throw PyErr("max d'une liste vide : impossible. Erreur ValueError !"); return it.reduce((m, x) => binop(">", x, m) ? x : m); },
  min(a) { const it = a.length === 1 ? seq(a[0], "min") : a; if (!it.length) throw PyErr("min d'une liste vide : impossible. Erreur ValueError !"); return it.reduce((m, x) => binop("<", x, m) ? x : m); },
  sum(a) { arity(a, "sum", 1); return seq(a[0], "sum").reduce((s, x) => binop("+", s, x), 0); },
  sorted(a) { arity(a, "sorted", 1); return new PyList([...seq(a[0], "sorted")].sort((x, y) => binop("<", x, y) ? -1 : binop(">", x, y) ? 1 : 0)); },
  bin(a) { arity(a, "bin", 1); ints(a, "bin"); return (a[0] < 0 ? "-0b" : "0b") + Math.abs(a[0]).toString(2); },
  hex(a) { arity(a, "hex", 1); ints(a, "hex"); return (a[0] < 0 ? "-0x" : "0x") + Math.abs(a[0]).toString(16); },
};

/* ---------- analyse du code ---------- */
const TOK = /(\d+)|("[^"\n]*"|'[^'\n]*')|([\p{L}_][\p{L}\p{N}_]*)|(==|!=|<=|>=|\/\/|\+=|-=|\*=|[-+*%<>()[\]{},.:=\/])/uy;
function lex(s) {
  const out = []; let i = 0;
  while (i < s.length) {
    if (/\s/.test(s[i])) { i++; continue; }
    if (s[i] === "#") break;
    TOK.lastIndex = i; const m = TOK.exec(s);
    if (!m) { const c = s[i]; if (c === '"' || c === "'") throw PyErr("Il manque le guillemet de fin du texte."); throw PyErr(`Je ne connais pas le symbole « ${c} ».`); }
    i = TOK.lastIndex;
    if (m[1]) {
      if (s[i] === "." && /\d/.test(s[i + 1] || "")) throw PyErr("Ici, on travaille seulement avec des nombres entiers (pas de virgule).");
      if (/[\p{L}_]/u.test(s[i] || "")) throw PyErr(`« ${m[1]}${s.slice(i).match(/^[\p{L}\p{N}_]*/u)[0]} » : un nom ne peut pas commencer par un chiffre.`);
      out.push({ t: "num", v: +m[1] });
    } else if (m[2]) out.push({ t: "str", v: m[2].slice(1, -1) });
    else if (m[3]) out.push({ t: "name", v: m[3] });
    else { if (m[4] === "/") throw PyErr("La division / donne des nombres à virgule. Ici, utilise la division entière // (et % pour le reste)."); out.push({ t: "op", v: m[4] }); }
  }
  return out;
}
const show = t => t.t === "str" ? `"${t.v}"` : String(t.v);
function parser(toks) {
  let p = 0;
  const pk = () => toks[p], nx = () => toks[p++];
  const isOp = v => pk() && pk().t === "op" && pk().v === v;
  const isKw = v => pk() && pk().t === "name" && pk().v === v;
  const expect = v => { if (!isOp(v)) throw PyErr(pk() ? `J'attendais « ${v} » mais j'ai trouvé « ${show(pk())} ».` : `Il manque « ${v} » à la fin.`); nx(); };
  const ends = () => !pk() || (pk().t === "op" && [")", "]", "}", ":", "="].includes(pk().v));
  function list() { const e = or(); if (!isOp(",")) return e; const items = [e]; while (isOp(",")) { nx(); if (ends()) break; items.push(or()); } return { k: "tuple", items }; }
  function or() { let l = and(); while (isKw("or")) { nx(); l = { k: "logic", op: "or", l, r: and() }; } return l; }
  function and() { let l = not(); while (isKw("and")) { nx(); l = { k: "logic", op: "and", l, r: not() }; } return l; }
  function not() { if (isKw("not")) { nx(); return { k: "not", e: not() }; } return cmp(); }
  function cmp() {
    let l = add(), n = 0;
    for (;;) {
      let op = null; const t = pk();
      if (t && t.t === "op" && ["==", "!=", "<", ">", "<=", ">="].includes(t.v)) op = nx().v;
      else if (isKw("in")) { nx(); op = "in"; }
      else if (isKw("not") && toks[p + 1] && toks[p + 1].v === "in") { p += 2; op = "not in"; }
      else break;
      if (++n > 1) throw PyErr("Une seule comparaison à la fois, s'il te plaît : relie-les avec and.");
      l = { k: "bin", op, l, r: add() };
    }
    return l;
  }
  function add() { let l = mul(); while (isOp("+") || isOp("-")) { const op = nx().v; l = { k: "bin", op, l, r: mul() }; } return l; }
  function mul() { let l = un(); while (isOp("*") || isOp("//") || isOp("%")) { const op = nx().v; l = { k: "bin", op, l, r: un() }; } return l; }
  function un() { if (isOp("-")) { nx(); const e = un(); return e.k === "lit" && typeof e.v === "number" ? { k: "lit", v: -e.v } : { k: "neg", e }; } return post(); }
  function args() { const a = []; if (!isOp(")")) { for (;;) { a.push(or()); if (isOp(",")) { nx(); if (isOp(")")) break; continue; } break; } } expect(")"); return a; }
  function post() {
    let e = atom();
    for (;;) {
      if (isOp("[")) { nx(); const i = or(); expect("]"); e = { k: "index", o: e, i }; }
      else if (isOp(".")) { nx(); const n = nx(); if (!n || n.t !== "name") throw PyErr("Après le point, il faut le nom d'une méthode, par exemple .append(…)"); expect("("); e = { k: "method", o: e, m: n.v, args: args() }; }
      else if (isOp("(")) { if (e.k !== "name") throw PyErr("On ne peut appeler qu'une fonction, par son nom : f(3)."); nx(); e = { k: "call", f: e.n, args: args() }; }
      else break;
    }
    return e;
  }
  function atom() {
    const t = nx();
    if (!t) throw PyErr("La ligne s'arrête trop tôt : il manque quelque chose à la fin.");
    if (t.t === "num" || t.t === "str") return { k: "lit", v: t.v };
    if (t.t === "name") {
      if (t.v === "True" || t.v === "False") return { k: "lit", v: t.v === "True" };
      if (t.v === "None") return { k: "lit", v: null };
      if (KW.has(t.v)) throw PyErr(`« ${t.v} » est un mot réservé de Python : il ne peut pas être utilisé ici.`);
      return { k: "name", n: t.v };
    }
    if (t.v === "(") { if (isOp(")")) { nx(); return { k: "tuple", items: [] }; } const e = list(); expect(")"); return e; }
    if (t.v === "[") { const items = []; if (!isOp("]")) { for (;;) { items.push(or()); if (isOp(",")) { nx(); if (isOp("]")) break; continue; } break; } } expect("]"); return { k: "list", items }; }
    if (t.v === "{") { const items = []; if (!isOp("}")) { for (;;) { const k = or(); expect(":"); items.push([k, or()]); if (isOp(",")) { nx(); if (isOp("}")) break; continue; } break; } } expect("}"); return { k: "dict", items }; }
    throw PyErr(`Je ne m'attendais pas à « ${show(t)} » ici.`);
  }
  return { top() { const e = list(); if (p < toks.length) throw PyErr(`Je ne comprends pas la fin de la ligne : « ${toks.slice(p).map(show).join(" ")} ».`); return e; } };
}
const parseExpr = s => parser(lex(s)).top();
function chkName(n) {
  if (/^\d/.test(n)) throw PyErr(`« ${n} » : un nom de boîte ne peut pas commencer par un chiffre.`);
  if (!/^[\p{L}_][\p{L}\p{N}_]*$/u.test(n)) throw PyErr(`« ${n} » ne peut pas être un nom de boîte : un nom n'a ni espace ni symbole. Essaie avec un tiret bas : mon_nom.`);
  if (KW.has(n) || ["True", "False", "None"].includes(n)) throw PyErr(`« ${n} » est un mot réservé de Python : on ne peut pas l'utiliser comme nom.`);
}
const COLON = kw => PyErr(`Il manque les deux-points « : » à la fin de la ligne ${kw}.`);
function parseStmt(s) {
  let m;
  if (/^def\b/.test(s)) {
    m = s.match(/^def\s+([\p{L}_][\p{L}\p{N}_]*)\s*\(([^)]*)\)\s*(:?)$/u);
    if (!m) throw PyErr("Une fonction s'écrit :  def nom(paramètres):");
    if (!m[3]) throw COLON("def");
    const ps = m[2].split(",").map(x => x.trim()).filter(Boolean); chkName(m[1]); ps.forEach(chkName);
    return { k: "def", name: m[1], params: ps };
  }
  if (/^for\b/.test(s)) {
    m = s.match(/^for\s+(.+?)\s+in\s+(.+?)\s*(:?)$/);
    if (!m) throw PyErr("Une boucle for s'écrit :  for variable in séquence:");
    if (!m[3]) throw COLON("for");
    const vs = m[1].replace(/^\(|\)$/g, "").split(",").map(x => x.trim()); vs.forEach(chkName);
    return { k: "for", vs, it: parseExpr(m[2]), itSrc: m[2].trim() };
  }
  if (/^(if|elif|while)\b/.test(s)) {
    const kw = s.match(/^\w+/)[0];
    if (!s.endsWith(":")) throw COLON(kw);
    const c = s.slice(kw.length, -1).trim();
    if (!c) throw PyErr(`Il manque la condition après ${kw}.`);
    if (/(^|[^=!<>])=($|[^=])/.test(c.replace(/"[^"]*"|'[^']*'/g, ""))) throw PyErr(`Dans un ${kw}, on COMPARE avec == (deux signes égal). Un seul = sert à ranger une valeur dans une boîte.`);
    return { k: kw, cond: parseExpr(c) };
  }
  if (/^else\b/.test(s)) { if (!/^else\s*:$/.test(s)) throw PyErr(/^else\s*$/.test(s) ? "Il manque les deux-points : else:" : "else s'écrit seul, sans condition :  else:"); return { k: "else" }; }
  if (s === "pass") return { k: "pass" };
  if (/^return\b/.test(s)) { const r = s.slice(6).trim(); return { k: "return", e: r ? parser(lex(r)).top() : null }; }
  if (M.print && /^print\s*\(/.test(s)) { const e = parser(lex(s)).top(); if (e.k === "call" && e.f === "print") return { k: "print", args: e.args }; }
  if (/^print\b/.test(s)) throw PyErr("Dans GOAT NSI, pas besoin de print : regarde directement les boîtes sur l'étagère !");
  if (/^input\b/.test(s)) throw PyErr("Ici, pas d'input : on range directement une valeur dans une boîte, par exemple  x = 5");
  if (s.endsWith(":")) throw PyErr("Cette ligne finit par deux-points, mais ce n'est ni un for, ni un if, ni un while, ni un def…");
  const toks = lex(s);
  let d = 0, ai = -1;
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i]; if (t.t !== "op") continue;
    if ("([{".includes(t.v)) d++; else if (")]}".includes(t.v)) d--;
    else if (d === 0 && ["=", "+=", "-=", "*="].includes(t.v)) { ai = i; break; }
  }
  if (ai < 0) {
    const e = parser(toks).top();
    if (e.k === "method" || e.k === "call") return { k: "expr", e };
    if (e.k === "bin" && e.op === "==") throw PyErr("Le double == sert à COMPARER (vrai ou faux), pas à ranger. Pour ranger une valeur, un seul = :  x = 3");
    throw PyErr("Cette ligne calcule quelque chose mais ne le range nulle part. Il manque une boîte :  x = …");
  }
  const op = toks[ai].v, L = toks.slice(0, ai), R = toks.slice(ai + 1);
  if (!L.length) throw PyErr("Il manque le nom de la boîte à gauche du =.");
  if (!R.length) throw PyErr("Il manque la valeur à droite du =.");
  if (R.some(t => t.t === "op" && ["=", "+=", "-=", "*="].includes(t.v))) throw PyErr("Un seul signe = par ligne, s'il te plaît.");
  if (L.length === 1 && L[0].t === "num") throw PyErr(`On ne peut pas coller une étiquette sur le nombre ${L[0].v} ! Le nom de la boîte va toujours à GAUCHE du =, la valeur à droite. Essaie :  x = ${L[0].v}`);
  if (L.length > 1 && L.every(t => t.t === "name")) throw PyErr(`« ${L.map(t => t.v).join(" ")} » ne peut pas être un nom de boîte : un nom n'a pas d'espace. Essaie avec un tiret bas : ${L.map(t => t.v).join("_")}.`);
  if (L.some(t => t.t === "str") && L.length === 1) throw PyErr("On ne peut pas ranger quelque chose dans un texte : à gauche du =, il faut le nom d'une boîte.");
  const e = parser(R).top(), te = parser(L).top();
  let t;
  if (te.k === "name") { chkName(te.n); t = te; }
  else if (te.k === "index" && te.o.k === "name") t = te;
  else if (te.k === "tuple" && te.items.every(x => x.k === "name")) { if (op !== "=") throw PyErr(`${op} ne marche qu'avec une seule boîte.`); te.items.forEach(x => chkName(x.n)); t = te; }
  else throw PyErr("À gauche du =, il faut le nom d'une boîte (ou une case, comme liste[0]).");
  if (op !== "=") return { k: "assign", t, e: { k: "bin", op: op[0], l: t, r: e }, aug: op, rhs: e };
  return { k: "assign", t, e };
}
function compile(src) {
  const raw = src.replace(/\t/g, "    ").split("\n"), items = [];
  raw.forEach((l, i) => {
    const t = l.replace(/\s+$/, ""), tr = t.trim();
    if (!tr || tr.startsWith("#")) return;
    const ind = t.length - t.trimStart().length;
    let st; try { st = parseStmt(tr); } catch (e) { if (e && e.py) e.line = i; throw e; }
    st.line = i; st.ind = ind; items.push(st);
  });
  let p = 0;
  const E = (line, msg) => { const e = PyErr(msg); e.line = line; return e; };
  function sub(h) { if (p >= items.length || items[p].ind <= h.ind) throw E(h.line, "Après les deux-points, il faut un bloc : des lignes décalées de 4 espaces vers la droite."); return block(items[p].ind); }
  function block(ind) {
    const out = [];
    while (p < items.length) {
      const s = items[p];
      if (s.ind < ind) break;
      if (s.ind > ind) throw E(s.line, "Cette ligne est trop décalée vers la droite : elle n'appartient à aucun bloc.");
      p++;
      if (s.k === "elif" || s.k === "else") throw E(s.line, `« ${s.k} » doit venir juste après le bloc d'un if, avec le même décalage.`);
      if (s.k === "for" || s.k === "while" || s.k === "def") s.body = sub(s);
      if (s.k === "if") {
        s.branches = [{ cond: s.cond, line: s.line, body: sub(s) }];
        while (p < items.length && items[p].ind === ind && items[p].k === "elif") { const e = items[p++]; s.branches.push({ cond: e.cond, line: e.line, body: sub(e) }); }
        if (p < items.length && items[p].ind === ind && items[p].k === "else") { const e = items[p++]; s.elseLine = e.line; s.elseBody = sub(e); }
      }
      out.push(s);
    }
    return out;
  }
  if (items.length && items[0].ind > 0) throw E(items[0].line, "La première ligne ne doit pas être décalée.");
  const prog = block(0);
  (function chk(b, inDef) {
    for (const s of b) {
      if (s.k === "return" && !inDef) throw E(s.line, "return ne peut servir que dans une fonction (dans le bloc d'un def).");
      for (const sb of [s.body, s.elseBody, ...(s.branches || []).map(x => x.body)]) if (sb) chk(sb, inDef || s.k === "def");
    }
  })(prog, false);
  return prog;
}
function linesOf(body, out = []) {
  for (const s of body || []) {
    out.push(s.line);
    if (s.body) linesOf(s.body, out);
    if (s.branches) s.branches.forEach((b, i) => { if (i) out.push(b.line); linesOf(b.body, out); });
    if (s.elseBody) { out.push(s.elseLine); linesOf(s.elseBody, out); }
  }
  return out;
}

/* ---------- son ---------- */
function blip(f = 520, d = .09, type = "triangle") {
  if (!SOUND) return;
  try { ac = ac || new AudioContext(); const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, ac.currentTime); o.frequency.exponentialRampToValueAtTime(f * 1.6, ac.currentTime + d); g.gain.setValueAtTime(.12, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + d + .05); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d + .06); } catch (e) {}
}

/* ---------- scène ---------- */
function pos(el) { const r = el.getBoundingClientRect(), s = stage.getBoundingClientRect(); return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2 }; }
const center = () => ({ x: stage.clientWidth / 2, y: stage.clientHeight * .4 });
function park(i, n) { const w = Math.min(84, (stage.clientWidth - 40) / Math.max(n, 1)); return { x: stage.clientWidth / 2 + (i - (n - 1) / 2) * w, y: pos($("mrow")).y - 72 }; }
function mkTok(v) {
  const t = document.createElement("div"), ty = typ(v);
  t.className = "tok " + ({ int: "n", str: "s", bool: v ? "t" : "f", None: "z" }[ty] || "l");
  let s = fmt(v); if (s.length > 18) s = s.slice(0, 16) + "…";
  t.textContent = s; return t;
}
function put(t, p) { t.classList.add("free"); stage.append(t); t.style.left = p.x + "px"; t.style.top = p.y + "px"; }
function undock(t) { const p = pos(t); put(t, p); }
function dock(t, slot) { t.classList.remove("free"); t.style.left = t.style.top = ""; slot.innerHTML = ""; slot.append(t); }
async function fly(t, to, { arc = 90, dur = 650, spin = 0, shrink = false } = {}) {
  if (!t.classList.contains("free")) undock(t);
  const fx = parseFloat(t.style.left), fy = parseFloat(t.style.top), dx = to.x - fx, dy = to.y - fy;
  if (!RM && (Math.abs(dx) + Math.abs(dy) > 2 || shrink)) {
    const a = t.animate([{ transform: "translate(0,0) rotate(0) scale(1)" }, { transform: `translate(${dx / 2}px,${dy / 2 - arc}px) rotate(${spin / 2}deg) scale(1.18)` }, { transform: `translate(${dx}px,${dy}px) rotate(${spin}deg) scale(${shrink ? .3 : 1})` }], { duration: dur * SPD, easing: "ease-in-out", fill: "forwards" });
    await a.finished; a.cancel();
  }
  t.style.left = to.x + "px"; t.style.top = to.y + "px";
}
async function pop(el, from = .2) { if (RM) return; await el.animate([{ transform: `scale(${from})` }, { transform: "scale(1.15)" }, { transform: "scale(1)" }], { duration: 380 * SPD, easing: "ease-out" }).finished; }
async function flash(t) { if (RM) return; await t.animate([{ filter: "brightness(1)", transform: "scale(1)" }, { filter: "brightness(1.8)", transform: "scale(1.3)" }, { filter: "brightness(1)", transform: "scale(1)" }], { duration: 420 * SPD }).finished; }
async function toBin(el) {
  if (!el || !el.isConnected) return;
  blip(220, .18, "sawtooth");
  if (!RM) await el.animate([{ transform: "scale(1)", opacity: 1 }, { transform: "scale(.2) translateY(80px)", opacity: 0 }], { duration: 480 * SPD, easing: "ease-in" }).finished;
  el.remove();
}
async function trash(t) { undock(t); blip(220, .18, "sawtooth"); await fly(t, pos($("bin")), { arc: 120, spin: 540, dur: 750, shrink: true }); t.remove(); }
function scrollShelf(el) { const r = el.getBoundingClientRect(), s = shelf.getBoundingClientRect(); if (r.bottom > s.bottom || r.top < s.top) shelf.scrollTop += r.top - s.top - 12; }

/* ---------- mémoire : cadres, boîtes ---------- */
let frames = [], boxOf = new Map(), FID = 0, notes = [];
const F = () => frames[frames.length - 1], G = () => frames[0];
const lookupBox = n => F().vars.get(n) || G().vars.get(n);
const value = b => b.kind === "s" ? b.val : b.kind === "c" ? b.obj : b.fn;
function lookup(n) {
  const b = lookupBox(n);
  if (!b) throw PyErr(BUILTIN[n] ? `${n} est une fonction de Python : il faut l'appeler avec des parenthèses, par exemple ${n}(…).` : `Oups ! La boîte « ${n} » n'existe pas${frames.length > 1 ? " dans cet atelier" : ""}. Python affiche une erreur NameError. Il faut d'abord y ranger une valeur.`);
  return value(b);
}
function clearStage() {
  frames = [{ id: 0, vars: new Map(), el: shelf, box: null }]; boxOf = new Map();
  shelf.innerHTML = '<p class="empty">L\'étagère est vide.<br>Aucune variable pour l\'instant.</p>';
  if ($("out")) { $("out").textContent = ""; $("screen").hidden = true; }
  $("belts").innerHTML = ""; stage.querySelectorAll(".free").forEach(t => t.remove());
  ["mL", "mR", "mRes"].forEach(i => $(i).innerHTML = ""); $("mOp").textContent = "?"; $("mrow").classList.remove("on"); hideVerdict();
}
function placeIn(el) { shelf.querySelector(".empty")?.remove(); F().el.append(el); scrollShelf(el); }
async function newScalar(n) {
  const b = document.createElement("div"); b.className = "box" + (frames.length > 1 ? " loc" : "");
  b.innerHTML = `<div class="slot"></div><div class="lab">${esc(n)}</div>`; placeIn(b);
  const box = { kind: "s", el: b, slot: b.querySelector(".slot"), tok: null, val: undefined }; F().vars.set(n, box);
  blip(330, .12, "sine"); await pop(b); await sleep(100); return box;
}
async function ensureScalar(n) { const b = F().vars.get(n); if (b && b.kind === "s") return { box: b, fresh: false }; if (b) await unbind(n); return { box: await newScalar(n), fresh: true }; }
async function unbind(n) {
  const fr = F(), b = fr.vars.get(n); if (!b) return; fr.vars.delete(n);
  if (b.kind === "c") { [...b.labs.children].find(x => x.dataset.n === n && x.dataset.f === String(fr.id))?.remove(); if (--b.refs <= 0) { boxOf.delete(b.obj); await toBin(b.el); } }
  else await toBin(b.el);
}
function addLabel(b, n) {
  const fr = F(), s = document.createElement("span");
  s.className = "lab" + (frames.length > 1 ? " loc" : ""); s.dataset.n = n; s.dataset.f = fr.id; s.textContent = n;
  b.labs.append(s); b.refs++; fr.vars.set(n, b); pop(s, .3);
}
function addCell(b, key) {
  b.cellsEl.querySelector(".cempty")?.remove();
  const c = document.createElement("div"); c.className = "cell";
  c.innerHTML = (b.ctype === "dict" ? `<em>${esc(fmt(key))}</em>` : "") + `<div class="cslot"></div>` + (b.ctype !== "dict" ? `<i>${key}</i>` : "");
  b.cellsEl.append(c); const o = { el: c, slot: c.querySelector(".cslot"), tok: null, key }; b.cells.push(o); pop(c, .4); return o;
}
const cellAt = (b, k) => b.ctype === "dict" ? b.cells.find(c => hkey(c.key) === k) : b.cells[k];
async function newContainer(n, obj, toks) {
  const ty = typ(obj), el = document.createElement("div"); el.className = "cbox " + ty;
  el.innerHTML = `<div class="labs"></div><div class="cells"></div><div class="ctype">${ty === "list" ? "liste" : ty === "tuple" ? "tuple 🔒" : "dictionnaire"}</div>`;
  placeIn(el);
  const b = { kind: "c", ctype: ty, el, labs: el.querySelector(".labs"), cellsEl: el.querySelector(".cells"), cells: [], obj, refs: 0 };
  boxOf.set(obj, b); addLabel(b, n); blip(330, .12, "sine"); await pop(el, .5);
  const ents = ty === "dict" ? [...obj.m.values()] : obj.items.map(v => ({ v }));
  if (!ents.length) b.cellsEl.innerHTML = `<span class="cempty">vide</span>`;
  for (let i = 0; i < ents.length; i++) {
    const c = addCell(b, ty === "dict" ? ents[i].k : i);
    let t = toks && toks[i]; if (!t) { t = mkTok(ents[i].v); put(t, pos($("src"))); }
    await fly(t, pos(c.slot), { arc: 50, dur: 380 }); dock(t, c.slot); c.tok = t; blip(900, .05, "sine");
  }
  return b;
}
/* range une valeur (portée par le jeton tok) sous le nom n */
async function bind(n, val, tok) {
  if (val instanceof PyFunc) throw PyErr(`« ${val.name} » est la recette elle-même : pour l'utiliser, il faut l'appeler avec des parenthèses, par exemple ${val.name}(…).`);
  if (isCont(val)) {
    const ex = boxOf.get(val);
    if (ex && ex.el.isConnected) {
      if (F().vars.get(n) === ex) { if (tok) tok.remove(); return { same: true }; }
      if (tok) { await fly(tok, pos(ex.labs), { arc: 60, dur: 450 }); tok.remove(); }
      await unbind(n); addLabel(ex, n); blip(600, .1, "sine"); await sleep(250); return { alias: true };
    }
    if (tok) { await fly(tok, center(), { arc: 40, dur: 350 }); tok.remove(); }
    await unbind(n); await newContainer(n, val, null); return { created: true };
  }
  const { box, fresh } = await ensureScalar(n), had = !!box.tok, old = box.val;
  if (box.tok) { const o = box.tok; box.tok = null; await trash(o); }
  await fly(tok, pos(box.slot), { arc: 110 }); dock(tok, box.slot); box.tok = tok; box.val = val; blip(990, .08, "sine");
  await pop(box.slot, .85);
  return { fresh, hadOld: had, old };
}

/* ---------- la machine ---------- */
async function machine(op, L, R, v) {
  $("mOp").textContent = op;
  for (const t of L) await fly(t, pos($("mL")), { arc: 40, dur: 380 });
  for (const t of R) await fly(t, pos($("mR")), { arc: 50, dur: 420 });
  $("mrow").classList.add("on"); blip(440, .2, "square"); await sleep(420);
  const rp = pos($("mRes")), all = [...L, ...R];
  await Promise.all(all.map(t => fly(t, rp, { arc: 20, dur: 320, shrink: true }))); all.forEach(t => t.remove());
  const t = mkTok(v); put(t, rp); blip(880, .1); await pop(t);
  $("mrow").classList.remove("on"); await sleep(120); $("mOp").textContent = "?";
  return t;
}
function describe(op, a, b, v) {
  const S = SYM[op] || op;
  if (op === "+" && typeof a === "string") return `Avec du texte, + colle les morceaux : ${fmt(a)} + ${fmt(b)} = ${fmt(v)}.`;
  if (op === "//") return `La division entière ${fmt(a)} // ${fmt(b)} donne ${fmt(v)} (le quotient, sans la virgule).`;
  if (op === "%") return `${fmt(a)} % ${fmt(b)} donne le reste de la division : ${fmt(v)}.`;
  if (["+", "-", "*"].includes(op)) return `La machine calcule ${fmt(a)} ${S} ${fmt(b)} = ${fmt(v)}.`;
  if (op === "==") return `La machine vérifie si ${fmt(a)} est égal à ${fmt(b)} : ${v ? "oui → True" : "non → False"}.`;
  if (op === "!=") return `La machine vérifie si ${fmt(a)} est différent de ${fmt(b)} : ${v ? "oui → True" : "non → False"}.`;
  if (["<", ">", "<=", ">="].includes(op)) return `La machine compare ${fmt(a)} ${S} ${fmt(b)} : ${v ? "c'est vrai → True" : "c'est faux → False"}.`;
  if (op === "in" || op === "not in") { const r = op === "in" ? v : !v; return `La machine cherche ${fmt(a)} dans ${b instanceof PyDict ? "les clés de " : ""}${fmt(b)} : ${r ? "trouvé" : "pas trouvé"} → ${fmt(v)}.`; }
  if (op === "and") return `and : vrai seulement si les DEUX côtés sont vrais. ${fmt(a)} and ${fmt(b)} → ${fmt(v)}.`;
  if (op === "or") return `or : vrai si AU MOINS UN côté est vrai. ${fmt(a)} or ${fmt(b)} → ${fmt(v)}.`;
  return "";
}
const simple = e => ["lit", "name", "index", "neg"].includes(e.k);
const notesTxt = () => notes.length ? notes.join(" ") + " " : "";
function refs(e, n) { if (!e || typeof e !== "object") return false; if (e.k === "name" && e.n === n) return true; return Object.values(e).some(x => Array.isArray(x) ? x.some(y => Array.isArray(y) ? y.some(z => refs(z, n)) : refs(y, n)) : x && typeof x === "object" && refs(x, n)); }

/* évaluation silencieuse */
function ev(e) {
  switch (e.k) {
    case "lit": return e.v;
    case "name": return lookup(e.n);
    case "list": return new PyList(e.items.map(x => noNest(ev(x))));
    case "tuple": return new PyTuple(e.items.map(x => noNest(ev(x))));
    case "dict": { const d = new PyDict(); for (const [k, v] of e.items) { const kk = ev(k); d.m.set(hkey(kk), { k: kk, v: noNest(ev(v)) }); } return d; }
    case "bin": return binop(e.op, ev(e.l), ev(e.r));
    case "logic": { const a = ev(e.l); return e.op === "and" ? (truthy(a) ? ev(e.r) : a) : (truthy(a) ? a : ev(e.r)); }
    case "not": return !truthy(ev(e.e));
    case "neg": { const v = ev(e.e); if (typeof v !== "number" && typeof v !== "boolean") throw PyErr(`On ne peut pas mettre un signe − devant ${TN[typ(v)]}. Erreur TypeError !`); return -v; }
    case "index": return getItem(ev(e.o), ev(e.i), e.o.k === "name" ? e.o.n : null).v;
    case "call": { if (BUILTIN[e.f] && !lookupBox(e.f)) return BUILTIN[e.f](e.args.map(ev)); if (lookupBox(e.f)) throw PyErr(`Ici, on ne peut pas appeler ${e.f}(…) : range d'abord son résultat dans une boîte.`); throw unknownFn(e.f); }
    case "method": { const o = ev(e.o); if (o instanceof PyDict && ["keys", "values", "items"].includes(e.m)) return dictView(o, e.m);
      if (o instanceof PyDict && e.m === "get") { arity(e.args, "get", 1, 2); const en = o.m.get(hkey(ev(e.args[0]))); return en ? en.v : e.args[1] ? ev(e.args[1]) : null; }
      if (typeof o === "string" && (e.m === "upper" || e.m === "lower")) return e.m === "upper" ? o.toUpperCase() : o.toLowerCase();
      if (o instanceof PyList && e.m === "copy") return new PyList([...o.items]);
      throw PyErr(`Ici, la méthode .${e.m}() ne peut pas être utilisée à cet endroit.`); }
  }
  throw PyErr("Expression inconnue.");
}
function unknownFn(f) {
  if (f === "print") return PyErr("Dans GOAT NSI, pas besoin de print : regarde directement les boîtes sur l'étagère !");
  if (f === "input") return PyErr("Ici, pas d'input : range directement une valeur dans une boîte.");
  return PyErr(`La fonction « ${f} » n'existe pas. As-tu oublié de l'écrire avec def ? Erreur NameError !`);
}

/* évaluation animée : renvoie { tok, val } */
async function aev(e) {
  switch (e.k) {
    case "lit": { const t = mkTok(e.v); put(t, pos($("src"))); blip(600, .06); await pop(t); return { tok: t, val: e.v }; }
    case "name": {
      const b = lookupBox(e.n); if (!b) lookup(e.n);
      const v = value(b), from = b.kind === "s" ? (b.tok || b.slot) : b.kind === "c" ? b.labs : b.el;
      const t = mkTok(v); put(t, pos(from)); blip(700, .06); await flash(t); return { tok: t, val: v };
    }
    case "index": {
      const bo = e.o.k === "name" ? lookupBox(e.o.n) : null; if (e.o.k === "name" && !bo) lookup(e.o.n);
      const base = bo ? value(bo) : ev(e.o), i = ev(e.i), r = getItem(base, i, e.o.k === "name" ? e.o.n : null);
      let from = $("src"), cell = null;
      if (bo && bo.kind === "c") { cell = cellAt(bo, r.k); from = cell.tok || cell.slot; cell.el.classList.add("hl"); }
      else if (bo && bo.kind === "s") from = bo.tok || bo.slot;
      const t = mkTok(r.v); put(t, pos(from)); blip(700, .06); await flash(t); cell && cell.el.classList.remove("hl");
      const nm = e.o.k === "name" ? `« ${e.o.n} »` : fmt(base);
      notes.push(base instanceof PyDict ? `On ouvre le tiroir ${fmt(i)} de ${nm} et on photocopie son contenu : ${fmt(r.v)}.`
        : typeof base === "string" ? `La lettre n°${r.k} de ${fmt(base)} est ${fmt(r.v)}.`
        : `On photocopie la case n°${r.k} de ${nm}${i < 0 ? ` (l'indice ${i} compte depuis la fin)` : ""} : ${fmt(r.v)}.`);
      return { tok: t, val: r.v };
    }
    case "list": case "tuple": case "dict": {
      const P = await aevParts(e), c = center();
      await Promise.all(P.toks.map(t => fly(t, c, { arc: 20, dur: 320, shrink: true }))); P.toks.forEach(t => t.remove());
      const t = mkTok(P.obj); put(t, c); await pop(t); return { tok: t, val: P.obj };
    }
    case "neg": { const v = ev(e), t = mkTok(v); put(t, pos($("src"))); await pop(t); return { tok: t, val: v }; }
    case "not": { const A = await aev(e.e), v = !truthy(A.val), t = await machine("not", [], [A.tok], v); notes.push(`not inverse : not ${fmt(A.val)} → ${fmt(v)}.`); return { tok: t, val: v }; }
    case "bin": case "logic": {
      const A = await aev(e.l);
      if (e.k === "logic" && (e.op === "and" ? !truthy(A.val) : truthy(A.val))) {
        const t = await machine(e.op, [A.tok], [], A.val);
        notes.push(e.op === "and" ? `and : le côté gauche est déjà faux (${fmt(A.val)}), donc Python ne regarde même pas la droite : le résultat est ${fmt(A.val)}.` : `or : le côté gauche est déjà vrai (${fmt(A.val)}), donc Python ne regarde même pas la droite : le résultat est ${fmt(A.val)}.`);
        return { tok: t, val: A.val };
      }
      await fly(A.tok, simple(e.r) ? pos($("mL")) : { x: pos($("mL")).x, y: pos($("mL")).y - 64 }, { arc: 50, dur: 450 });
      const B = await aev(e.r);
      const v = e.k === "bin" ? binop(e.op, A.val, B.val) : B.val;
      const t = await machine(SYM[e.op] || e.op, [A.tok], [B.tok], v);
      notes.push(describe(e.op, A.val, B.val, v));
      return { tok: t, val: v };
    }
    case "call": {
      const ub = lookupBox(e.f);
      if (ub) { if (ub.kind !== "f") throw PyErr(`« ${e.f} » est une boîte, pas une fonction : on ne peut pas l'appeler avec des parenthèses. Erreur TypeError !`); return callUser(ub.fn, e); }
      if (!BUILTIN[e.f]) throw unknownFn(e.f);
      if (e.f === "range") throw PyErr("range(…) sert à fabriquer le tapis d'une boucle for :  for i in range(4):  Pour en faire une liste : list(range(4)).");
      const A = []; for (const a of e.args) A.push(await aev(a));
      const v = BUILTIN[e.f](A.map(x => x.val));
      const t = await machine(e.f, A.length > 1 ? [A[0].tok] : [], A.length > 1 ? A.slice(1).map(x => x.tok) : A.map(x => x.tok), v);
      notes.push(e.f === "len" ? `len compte les ${A[0].val instanceof PyDict ? "tiroirs" : typeof A[0].val === "string" ? "lettres" : "cases"} : ${v}.` : `${e.f}(${A.map(x => fmt(x.val)).join(", ")}) donne ${fmt(v)}.`);
      return { tok: t, val: v };
    }
    case "method": return method(e, false);
  }
  throw PyErr("Expression inconnue.");
}
async function aevParts(e) {
  const toks = [], n = e.items.length; let obj;
  if (e.k === "dict") {
    obj = new PyDict();
    for (let i = 0; i < n; i++) {
      const k = ev(e.items[i][0]), hk = hkey(k);
      if (obj.m.has(hk)) throw PyErr(`La clé ${fmt(k)} apparaît deux fois : chaque clé doit être unique.`);
      const A = await aev(e.items[i][1]); noNest(A.val); await fly(A.tok, park(i, n), { arc: 40, dur: 320 }); toks.push(A.tok); obj.m.set(hk, { k, v: A.val });
    }
  } else {
    const vals = [];
    for (let i = 0; i < n; i++) { const A = await aev(e.items[i]); noNest(A.val); await fly(A.tok, park(i, n), { arc: 40, dur: 320 }); toks.push(A.tok); vals.push(A.val); }
    obj = e.k === "list" ? new PyList(vals) : new PyTuple(vals);
  }
  return { obj, toks };
}
async function method(e, stmt) {
  const ob = e.o.k === "name" ? lookupBox(e.o.n) : null; if (e.o.k === "name" && !ob) lookup(e.o.n);
  const o = ob ? value(ob) : ev(e.o), nm = e.o.k === "name" ? `« ${e.o.n} »` : fmt(o), m = e.m, box = ob && ob.kind === "c" ? ob : null;
  const alias = () => box && box.refs > 1 ? ` Comme ${[...box.labs.children].map(x => `« ${x.dataset.n} »`).join(" et ")} sont des étiquettes sur la MÊME boîte, toutes voient le changement !` : "";
  if (o instanceof PyList) {
    if (m === "append") {
      if (!stmt) throw PyErr("append modifie la liste mais ne renvoie rien. Écris-le seul sur sa ligne :  liste.append(x)");
      arity(e.args, "append", 1);
      const A = await aev(e.args[0]); noNest(A.val); o.items.push(A.val);
      if (box) { const c = addCell(box, o.items.length - 1); await sleep(150); await fly(A.tok, pos(c.slot), { arc: 80 }); dock(A.tok, c.slot); c.tok = A.tok; blip(990, .08, "sine"); }
      else A.tok.remove();
      notes.push(`append ajoute une case au bout de ${nm} : la case n°${o.items.length - 1} reçoit ${fmt(A.val)}. ${nm} a maintenant ${o.items.length} case${o.items.length > 1 ? "s" : ""}.${alias()}`);
      return { val: null };
    }
    if (m === "pop") {
      arity(e.args, "pop", 0, 1);
      const i = e.args.length ? ev(e.args[0]) : -1;
      if (!o.items.length) throw PyErr(`${nm} est vide : rien à enlever avec pop. Erreur IndexError !`);
      const { v, k } = getItem(o, i, e.o.k === "name" ? e.o.n : null);
      o.items.splice(k, 1);
      let t;
      if (box) { const c = box.cells[k]; t = c.tok || mkTok(v); if (!c.tok) put(t, pos(c.slot)); else undock(t); box.cells.splice(k, 1); await toBin(c.el); box.cells.forEach((x, j) => { const ii = x.el.querySelector("i"); if (ii) ii.textContent = j; }); if (!box.cells.length) box.cellsEl.innerHTML = `<span class="cempty">vide</span>`; }
      else { t = mkTok(v); put(t, pos($("src"))); }
      await flash(t);
      notes.push(`pop enlève la case n°${k} de ${nm} et renvoie son contenu : ${fmt(v)}.${alias()}`);
      return { tok: t, val: v };
    }
    if (m === "copy") { arity(e.args, "copy", 0); const v = new PyList([...o.items]), t = mkTok(v); put(t, pos(box ? box.labs : $("src"))); await flash(t); notes.push(`copy fabrique une NOUVELLE liste avec les mêmes valeurs.`); return { tok: t, val: v }; }
  }
  if (o instanceof PyDict && ["keys", "values", "items", "get"].includes(m)) {
    const v = ev(e), t = mkTok(v); put(t, pos(box ? box.labs : $("src"))); await flash(t);
    notes.push(m === "get" ? `get cherche le tiroir ${fmt(ev(e.args[0]))} : ${fmt(v)}${v === null && e.args.length < 2 ? " (pas de tiroir : None, sans erreur)" : ""}.` : `${m}() donne ${m === "keys" ? "les clés" : m === "values" ? "les valeurs" : "les paires (clé, valeur)"} de ${nm} : ${fmt(v)}.`);
    return { tok: t, val: v };
  }
  if (typeof o === "string" && (m === "upper" || m === "lower")) { const v = ev(e), t = mkTok(v); put(t, pos($("src"))); await pop(t); notes.push(`${m}() donne ${fmt(v)}.`); return { tok: t, val: v }; }
  if (o instanceof PyTuple && ["append", "pop"].includes(m)) throw PyErr(`${nm} est un tuple : il est scellé 🔒, on ne peut ni ajouter ni enlever de case. Erreur AttributeError !`);
  const known = o instanceof PyList ? "append, pop, copy" : o instanceof PyDict ? "keys, values, items, get" : typeof o === "string" ? "upper, lower" : "aucune";
  throw PyErr(`La méthode .${m}() n'existe pas ici pour ${TN[typ(o)]}. Méthodes disponibles : ${known}.`);
}

/* ---------- fonctions ---------- */
async function callUser(fn, e) {
  if (frames.length > 6) throw PyErr("Trop d'appels de fonctions les uns dans les autres. Erreur RecursionError !");
  if (e.args.length !== fn.params.length) throw PyErr(`La fonction ${fn.name} attend ${fn.params.length} valeur${fn.params.length > 1 ? "s" : ""}${fn.params.length ? ` (${fn.params.join(", ")})` : ""}, mais tu lui en donnes ${e.args.length}. Erreur TypeError !`);
  const saved = notes, A = [];
  for (const a of e.args) { notes = []; A.push(await aev(a)); }
  const R = RUN, callerLine = R.cur;
  const el = document.createElement("div"); el.className = "frame";
  el.innerHTML = `<div class="fhead">Atelier de ${esc(fn.name)}(${fn.params.map(esc).join(", ")})</div><div class="fbody"></div>`;
  shelf.querySelector(".empty")?.remove(); shelf.append(el); scrollShelf(el); blip(520, .15, "sine"); await pop(el, .6);
  const fr = { id: ++FID, vars: new Map(), el: el.querySelector(".fbody"), box: el };
  frames.push(fr); R.waits.push(callerLine); linesOf(fn.body).forEach(l => R.skip.delete(l)); paintLines();
  try {
    for (let i = 0; i < fn.params.length; i++) { notes = []; await bind(fn.params[i], A[i].val, A[i].tok); }
    report(`On appelle ${fn.name}(${A.map(a => fmt(a.val)).join(", ")}) : Python ouvre un atelier tout neuf${fn.params.length ? ` et range ${fn.params.map((p, i) => `${fmt(A[i].val)} dans « ${p} »`).join(", ")}` : ""}. Les boîtes de l'atelier sont locales : elles disparaîtront à la fin de l'appel.`);
    let rv = null, rt = null;
    try { await execBlock(fn.body); } catch (x) { if (x && x.ret) { rv = x.val; rt = x.tok; } else throw x; }
    if (!rt) { rt = mkTok(null); put(rt, pos(el.querySelector(".fhead"))); await pop(rt); }
    for (const [, b] of fr.vars) {
      if (b.kind !== "c") continue;
      if (el.contains(b.el)) boxOf.delete(b.obj);
      else { [...b.labs.children].filter(x => x.dataset.f === String(fr.id)).forEach(x => x.remove()); b.refs--; }
    }
    frames.pop(); R.waits.pop(); R.cur = callerLine; paintLines();
    await toBin(el);
    notes = saved;
    notes.push(`${fn.name}(…) renvoie ${fmt(rv)}${rv === null ? " (pas de return : la fonction renvoie None)" : ""}. L'atelier est démonté : ses boîtes locales ont disparu.`);
    return { tok: rt, val: rv };
  } finally {
    if (F() === fr) { frames.pop(); R.waits.pop(); }
  }
}

/* ---------- exécution pas à pas ---------- */
let RUN = null, LAST = null;
function addSkip(body) { const R = RUN; if (R) linesOf(body).forEach(l => R.skip.add(l)); }
function hideVerdict() { $("verdict").hidden = true; }
async function verdict(ok, txt) { const v = $("verdict"); v.hidden = false; v.className = "verdict " + (ok === true ? "t" : ok === false ? "f" : "e"); v.textContent = txt; blip(ok === false ? 240 : 760, .15, "sine"); await pop(v, .5); await sleep(650); }
async function gate(line) {
  const R = RUN; if (!R) throw CANCEL;
  if (++R.steps > 600) throw PyErr("Trop d'étapes pour l'animation (plus de 600). Ta boucle est peut-être infinie, ou trop longue.");
  R.counts[line] = (R.counts[line] || 0) + 1; R.cur = line; R.skip.delete(line); hideVerdict(); paintLines();
  if (R.auto) { await sleep(R.autoDelay); if (RUN !== R) throw CANCEL; return; }
  busy = false; setBtns();
  await new Promise((res, rej) => { R.res = res; R.rej = rej; });
  R.res = R.rej = null; busy = true; setBtns();
  if (RUN !== R) throw CANCEL;
  const a = R.asks.find(x => x.line === line && (x.nth || 1) === R.counts[line]);
  if (a && !R.asked.has(a) && !R.auto) {
    R.asked.add(a); asking = true; const ok = await askQ(a); asking = false;
    R.fb = `<p class="fb ${ok ? "ok" : "ko"}">${ok ? "Bien vu !" : "Pas tout à fait…"} Regarde l'animation pour vérifier.</p>`; if (!ok) R.anyWrong = true;
  }
}
async function execBlock(b) { for (const s of b) await execStmt(s); }
async function execStmt(s) {
  if (s.k === "for") return doFor(s);
  if (s.k === "while") return doWhile(s);
  if (s.k === "if") return doIf(s);
  await gate(s.line); notes = [];
  const R = RUN; let msg = "";
  if (s.k === "assign") msg = await doAssign(s);
  else if (s.k === "expr") msg = await doExpr(s);
  else if (s.k === "def") msg = await doDef(s);
  else if (s.k === "return") return doReturn(s);
  else if (s.k === "print") msg = await doPrint(s);
  else if (s.k === "pass") msg = "pass : cette ligne ne fait rien. Elle sert à remplir un bloc vide.";
  R.visited.add(s.line); report(msg);
}
async function doAssign(s) {
  const t = s.t, e = s.e;
  const pre = s.aug ? `${s.aug} est un raccourci : « ${t.k === "name" ? t.n : "…"} ${s.aug} … » veut dire « ${t.k === "name" ? t.n : "…"} = ${t.k === "name" ? t.n : "…"} ${s.aug[0] === "-" ? "−" : s.aug[0] === "*" ? "×" : "+"} … ». ` : "";
  if (t.k === "tuple") return unpackAssign(t.items.map(x => x.n), e);
  if (t.k === "index") return pre + await setItem(s);
  const n = t.n;
  if (e.k === "list" || e.k === "tuple" || e.k === "dict") {
    const P = await aevParts(e), had = !!F().vars.get(n);
    await unbind(n); await newContainer(n, P.obj, P.toks);
    const ty = typ(P.obj), L = ty === "dict" ? P.obj.m.size : P.obj.items.length;
    return pre + notesTxt() + (ty === "list" ? `On fabrique une liste : une boîte à ${L} case${L > 1 ? "s" : ""}${L ? `, numérotées de 0 à ${L - 1}` : " (vide pour l'instant)"}, avec l'étiquette « ${n} ».`
      : ty === "tuple" ? `On fabrique un tuple de ${L} case${L > 1 ? "s" : ""}, étiqueté « ${n} » : comme une liste, mais scellé 🔒. On ne pourra plus changer ses cases.`
      : `On fabrique un dictionnaire « ${n} » : ${L} tiroir${L > 1 ? "s" : ""}, chacun repéré par une clé (et pas par un numéro).`) + (had ? ` L'ancienne boîte « ${n} » part à la poubelle.` : "");
  }
  const A = await aev(e);
  if (A.val instanceof PyRange) throw PyErr("range(…) sert à fabriquer le tapis d'une boucle for :  for i in range(4):");
  const r = await bind(n, A.val, A.tok);
  let msg = notesTxt();
  if (isCont(A.val)) {
    if (r.alias) msg += e.k === "name" ? `Attention, piège ! ${TN[typ(A.val)].replace(/^un(e)? /, s => s === "une " ? "Une " : "Un ")} ne se photocopie pas : « ${n} » devient une deuxième étiquette collée sur la MÊME boîte que « ${e.n} ». Si on modifie l'une, on modifie l'autre !` : `« ${n} » devient une étiquette de plus sur cette même boîte.`;
    else if (r.same) msg += "Rien ne change.";
    else msg += `Le résultat, ${TN[typ(A.val)]} ${fmt(A.val)}, est rangé dans une nouvelle boîte « ${n} ».`;
    return pre + msg;
  }
  if (e.k === "lit") msg += r.fresh ? `On crée une boîte, on colle l'étiquette « ${n} » et on range ${fmt(A.val)} dedans.` : `On range ${fmt(A.val)} dans « ${n} ».`;
  else if (e.k === "name") msg += `On photocopie le contenu de « ${e.n} » (${fmt(A.val)}) et on range la copie dans « ${n} ». La boîte « ${e.n} » garde son ${fmt(A.val)} !`;
  else if (e.k === "index") msg += `La copie est rangée dans « ${n} ».`;
  else msg += `Le résultat ${fmt(A.val)} est rangé dans « ${n} ».`;
  if (r.hadOld && refs(e, n) && RUN && !RUN.selfSaid) { RUN.selfSaid = true; msg += " Ce n'est pas une équation de maths : Python a d'abord calculé la droite avec l'ancienne valeur, puis rangé le résultat à gauche."; }
  if (r.hadOld) msg += ` L'ancienne valeur ${fmt(r.old)} part à la poubelle.`;
  return pre + msg;
}
async function setItem(s) {
  const n = s.t.o.n, b = lookupBox(n); if (!b) lookup(n);
  const o = value(b);
  if (o instanceof PyTuple) throw PyErr(`« ${n} » est un tuple : il est scellé 🔒, on ne peut pas changer ses cases. Erreur TypeError !`);
  if (typeof o === "string") throw PyErr("Un texte ne peut pas être modifié lettre par lettre. Erreur TypeError !");
  if (!(o instanceof PyList || o instanceof PyDict)) throw PyErr(`« ${n} » n'est ni une liste ni un dictionnaire : pas de crochets [ ] possibles. Erreur TypeError !`);
  const i = ev(s.t.i);
  if (o instanceof PyList) getItem(o, i, n);
  const A = await aev(s.e); noNest(A.val);
  const alias = b.refs > 1 ? ` Comme ${[...b.labs.children].map(x => `« ${x.dataset.n} »`).join(" et ")} sont des étiquettes sur la MÊME boîte, toutes voient le changement !` : "";
  if (o instanceof PyList) {
    const { k } = getItem(o, i, n), c = b.cells[k], old = o.items[k];
    c.el.classList.add("hl"); if (c.tok) { const ot = c.tok; c.tok = null; await trash(ot); }
    await fly(A.tok, pos(c.slot), { arc: 100 }); dock(A.tok, c.slot); c.tok = A.tok; o.items[k] = A.val; blip(990, .08, "sine"); await pop(c.slot, .8); c.el.classList.remove("hl");
    return notesTxt() + `On range ${fmt(A.val)} dans la case n°${k} de « ${n} ». L'ancienne valeur ${fmt(old)} part à la poubelle.${alias}`;
  }
  const hk = hkey(i), had = o.m.has(hk), old = had ? o.m.get(hk).v : undefined;
  let c = b.cells.find(x => hkey(x.key) === hk);
  if (!c) { c = addCell(b, i); await sleep(150); } else if (c.tok) { c.el.classList.add("hl"); const ot = c.tok; c.tok = null; await trash(ot); }
  await fly(A.tok, pos(c.slot), { arc: 100 }); dock(A.tok, c.slot); c.tok = A.tok; o.m.set(hk, { k: had ? o.m.get(hk).k : i, v: A.val }); blip(990, .08, "sine"); await pop(c.slot, .8); c.el.classList.remove("hl");
  return notesTxt() + (had ? `On remplace le contenu du tiroir ${fmt(i)} : ${fmt(old)} part à la poubelle, ${fmt(A.val)} prend sa place.` : `Le tiroir ${fmt(i)} n'existait pas : Python le crée et y range ${fmt(A.val)}.`) + alias;
}
async function unpackAssign(names, e) {
  let parts = [];
  if (e.k === "tuple" || e.k === "list") {
    for (let i = 0; i < e.items.length; i++) { const A = await aev(e.items[i]); await fly(A.tok, park(i, e.items.length), { arc: 40, dur: 380 }); parts.push(A); }
  } else {
    const A = await aev(e), v = A.val;
    if (!(v instanceof PyTuple || v instanceof PyList)) throw PyErr(`Pour remplir ${names.length} boîtes d'un coup, il faut un tuple de ${names.length} valeurs, pas ${TN[typ(v)]}. Erreur TypeError !`);
    const p = pos(A.tok); A.tok.remove();
    parts = v.items.map(x => { const t = mkTok(x); put(t, p); return { tok: t, val: x }; });
    for (let i = 0; i < parts.length; i++) await fly(parts[i].tok, park(i, parts.length), { arc: 30, dur: 320 });
  }
  if (parts.length !== names.length) throw PyErr(`Il y a ${names.length} boîte${names.length > 1 ? "s" : ""} à gauche mais ${parts.length} valeur${parts.length > 1 ? "s" : ""} à droite. Erreur ValueError !`);
  for (let i = 0; i < names.length; i++) await bind(names[i], parts[i].val, parts[i].tok);
  const swap = e.k === "tuple" && e.items.every(x => x.k === "name") && e.items.map(x => x.n).sort().join() === [...names].sort().join() && e.items.some((x, i) => x.n !== names[i]);
  return notesTxt() + `Python prépare d'abord TOUTES les valeurs de droite (${parts.map(p => fmt(p.val)).join(", ")}), puis les range dans l'ordre : ${names.map((n, i) => `« ${n} » ← ${fmt(parts[i].val)}`).join(", ")}.` + (swap ? " C'est l'échange en une ligne : pas besoin de boîte temporaire, car les valeurs sont copiées avant d'être rangées !" : "");
}
async function doExpr(s) {
  const e = s.e;
  if (e.k === "method") { const r = await method(e, true); if (r.tok) { notes.push(`La valeur ${fmt(r.val)} n'est rangée dans aucune boîte : elle part à la poubelle.`); await trash(r.tok); } return notesTxt(); }
  const A = await aev(e);
  notes.push(A.val === null ? "" : `La valeur renvoyée (${fmt(A.val)}) n'est rangée dans aucune boîte : elle est perdue !`);
  await trash(A.tok);
  return notesTxt();
}
/* print (seulement quand la mission l'autorise : M.print) : affiche sur l'écran, comme Python */
const outFmt = (v, top) => typeof v === "string" ? (top ? v : `'${v}'`) : v instanceof PyList || v instanceof PyRange ? "[" + v.items.map(x => outFmt(x)).join(", ") + "]"
  : v instanceof PyTuple ? "(" + v.items.map(x => outFmt(x)).join(", ") + (v.items.length === 1 ? "," : "") + ")"
  : v instanceof PyDict ? "{" + [...v.m.values()].map(e => outFmt(e.k) + ": " + outFmt(e.v)).join(", ") + "}" : fmt(v);
async function doPrint(s) {
  const parts = [];
  for (const a of s.args) { const A = await aev(a); parts.push(outFmt(A.val, true)); if (A.tok) { undock(A.tok); await fly(A.tok, pos($("screen")), { dur: 450, shrink: true }); A.tok.remove(); } }
  const line = parts.join(" "); $("screen").hidden = false; $("out").textContent += ($("out").textContent ? "\n" : "") + line;
  $("out").scrollTop = $("out").scrollHeight; blip(880, .08);
  return `print affiche sur l'écran : ${line || "(une ligne vide)"}`;
}
async function doDef(s) {
  if (F().vars.has(s.name)) await unbind(s.name);
  const el = document.createElement("div"); el.className = "box fbox";
  el.innerHTML = `<div class="fcard"><small>recette</small><b>${esc(s.name)}(${s.params.map(esc).join(", ")})</b></div><div class="lab">${esc(s.name)}</div>`;
  placeIn(el); F().vars.set(s.name, { kind: "f", el, fn: new PyFunc(s.name, s.params, s.body) }); blip(520, .12, "sine"); await pop(el);
  addSkip(s.body);
  return `On range la recette de la fonction « ${s.name} » sur l'étagère${s.params.length ? `, avec ${s.params.length > 1 ? "ses paramètres" : "son paramètre"} ${s.params.join(", ")}` : ""}. Attention : le bloc de la fonction n'est PAS exécuté maintenant ! Il le sera à chaque appel de ${s.name}(…).`;
}
async function doReturn(s) {
  const R = RUN; let v = null, t;
  if (s.e) { const A = await aev(s.e); v = A.val; t = A.tok; } else { t = mkTok(null); put(t, pos($("src"))); await pop(t); }
  const fb = F().box; if (fb) await fly(t, pos(fb.querySelector(".fhead")), { arc: 50, dur: 450 });
  R.visited.add(s.line);
  report(notesTxt() + `return renvoie ${fmt(v)} : la fonction s'arrête immédiatement, et ${fmt(v)} repart vers la ligne qui l'a appelée.`);
  throw { ret: true, val: v, tok: t };
}
async function doFor(s) {
  const R = RUN;
  await gate(s.line); notes = [];
  const itv = ev(s.it);
  let items;
  if (itv instanceof PyRange || itv instanceof PyList || itv instanceof PyTuple) items = [...itv.items];
  else if (itv instanceof PyDict) items = [...itv.m.values()].map(x => x.k);
  else if (typeof itv === "string") items = [...itv];
  else throw PyErr(`On ne peut pas faire une boucle sur ${TN[typ(itv)]} (${fmt(itv)}) : il faut une liste, un texte, un tuple, un dictionnaire ou range(…). Erreur TypeError !`);
  if (items.length > 40) throw PyErr(`Ce tapis a ${items.length} éléments : c'est trop long à animer ici (40 au maximum).`);
  const belt = document.createElement("div"); belt.className = "belt";
  belt.innerHTML = `<div class="belthead"><span>Tapis de la boucle : <code>${esc(s.itSrc)}</code></span><b></b></div><div class="beltrow">${items.length ? items.map(() => `<div class="bi"></div>`).join("") : '<span class="bempty">vide</span>'}</div>`;
  $("belts").append(belt); const bis = [...belt.querySelectorAll(".bi")], head = belt.querySelector(".belthead b"), row = belt.querySelector(".beltrow");
  bis.forEach((b, i) => b.append(mkTok(items[i]))); blip(500, .12, "sine"); await pop(belt, .7);
  const N = items.length, tours = `${N} tour${N > 1 ? "s" : ""}`;
  try {
    if (!N) { R.visited.add(s.line); addSkip(s.body); report("Le tapis est vide : la boucle fait 0 tour. Python saute directement après le bloc."); await sleep(400); return; }
    for (let k = 0; k < N; k++) {
      if (k > 0) await gate(s.line);
      bis.forEach((b, j) => { b.classList.toggle("on", j === k); b.classList.toggle("used", j < k); });
      row.scrollLeft = bis[k].offsetLeft - row.clientWidth / 2; head.textContent = `Tour ${k + 1} / ${N}`;
      const it = items[k], src = bis[k].firstChild;
      let msg = k === 0 ? (itv instanceof PyRange ? `${s.itSrc} fabrique le tapis ${items.map(fmt).join(", ")} : la boucle va faire ${tours}. ` : `La boucle va faire ${tours}, un par élément de ${s.itSrc}. `) : "";
      if (s.vs.length === 1) {
        const t = mkTok(it); put(t, pos(src)); blip(700, .06); await flash(t);
        const r = await bind(s.vs[0], it, t);
        msg += `Tour ${k + 1} : « ${s.vs[0]} » reçoit ${fmt(it)}${r && r.hadOld ? ` (l'ancienne valeur ${fmt(r.old)} part à la poubelle)` : ""}.`;
      } else {
        if (!(it instanceof PyTuple || it instanceof PyList) || it.items.length !== s.vs.length) throw PyErr(`Chaque élément du tapis doit contenir ${s.vs.length} valeurs pour remplir ${s.vs.join(", ")}. Erreur ValueError !`);
        for (let j = 0; j < s.vs.length; j++) { const t = mkTok(it.items[j]); put(t, pos(src)); await bind(s.vs[j], it.items[j], t); }
        msg += `Tour ${k + 1} : on déballe ${fmt(it)} → ${s.vs.map((v, j) => `« ${v} » reçoit ${fmt(it.items[j])}`).join(", ")}.`;
      }
      R.visited.add(s.line); report(msg + " Python exécute maintenant le bloc décalé.");
      await execBlock(s.body);
    }
    await gate(s.line);
    bis.forEach(b => { b.classList.remove("on"); b.classList.add("used"); }); head.textContent = "Terminé";
    report(`Plus rien sur le tapis : la boucle est finie après ${tours}. ${s.vs.length === 1 ? `« ${s.vs[0]} » garde sa dernière valeur (${fmt(items[N - 1])}). ` : ""}Python passe à la ligne qui suit le bloc.`);
    await sleep(300);
  } finally {
    if (belt.isConnected) { if (RM) belt.remove(); else belt.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).finished.then(() => belt.remove()); }
  }
}
async function doWhile(s) {
  const R = RUN; let n = 0;
  for (;;) {
    await gate(s.line); notes = [];
    const C = await aev(s.cond), ok = truthy(C.val);
    await fly(C.tok, center(), { arc: 40, dur: 380 }); C.tok.remove();
    await verdict(ok, ok ? `VRAI → tour ${n + 1}` : "FAUX → on sort"); R.visited.add(s.line);
    if (!ok) { addSkip(s.body); report(notesTxt() + `La condition est fausse : la boucle while s'arrête après ${n} tour${n > 1 ? "s" : ""}. Python passe à la suite.`); break; }
    if (n >= 50) throw PyErr("Déjà 50 tours et la condition est toujours vraie : c'est sans doute une boucle infinie ! Vérifie que le bloc change bien la variable testée dans la condition.");
    n++; report(notesTxt() + `La condition est vraie : Python fait le tour n°${n} du bloc, puis reviendra tester la condition.`);
    await execBlock(s.body);
  }
}
async function doIf(s) {
  const R = RUN;
  for (let bi = 0; bi < s.branches.length; bi++) {
    const br = s.branches[bi];
    await gate(br.line); notes = [];
    const C = await aev(br.cond), ok = truthy(C.val);
    await fly(C.tok, center(), { arc: 40, dur: 380 }); C.tok.remove();
    await verdict(ok, ok ? "VRAI → on entre dans le bloc" : "FAUX → on saute le bloc");
    R.visited.add(br.line);
    let msg = notesTxt();
    if (typeof C.val !== "boolean") msg += `(${fmt(C.val)} n'est pas un booléen ; Python le considère comme ${ok ? "vrai" : "faux"}.) `;
    const later = s.branches.slice(bi + 1);
    if (ok) {
      msg += `La condition est vraie (True) : Python entre dans le bloc décalé${later.length || s.elseBody ? ", et ignorera tous les autres chemins" : ""}.`;
      report(msg);
      later.forEach(b => { R.skip.add(b.line); addSkip(b.body); }); if (s.elseBody) { R.skip.add(s.elseLine); addSkip(s.elseBody); }
      paintLines(); await execBlock(br.body); return;
    }
    msg += `La condition est fausse (False) : Python saute le bloc${later.length ? " et teste la condition suivante (elif)" : s.elseBody ? " et va au else" : ""}.`;
    report(msg); addSkip(br.body); paintLines();
  }
  if (s.elseBody) { await gate(s.elseLine); await verdict(null, "else → le dernier chemin"); R.visited.add(s.elseLine); report("Aucune condition n'était vraie : Python prend le chemin du else."); await execBlock(s.elseBody); }
}
function stopRun() { const R = RUN; RUN = null; if (R && R.rej) R.rej(CANCEL); busy = false; }
async function runProgram(src, o = {}) {
  stopRun(); clearStage();
  LAST = { visited: new Set(), skip: new Set(), waits: [], errLine: -1, cur: -1 };
  let prog;
  try { prog = compile(src); }
  catch (e) { if (!e || !e.py) throw e; LAST.errLine = e.line ?? -1; paintLines(); failFx(); report(`<p class="fb ko">${e.line != null ? `Ligne ${e.line + 1} : ` : ""}${esc(e.msg)}</p>`, true); return { ok: false, err: e }; }
  const R = { auto: !!o.auto, autoDelay: o.autoDelay ?? 160, counts: {}, steps: 0, asks: o.asks || [], asked: new Set(), visited: LAST.visited, skip: LAST.skip, waits: [], errLine: -1, cur: -1, quiet: !!o.quiet, fb: "", selfSaid: false, anyWrong: false };
  LAST = R; RUN = R; busy = true; setBtns();
  try {
    await execBlock(prog);
    if (RUN !== R) return { cancel: true };
    RUN = null; R.cur = -1; busy = false; paintLines(); setBtns(); hideVerdict();
    return { ok: true };
  } catch (e) {
    if (e === CANCEL || RUN !== R) return { cancel: true };
    RUN = null; busy = false;
    if (!e || !e.py) { console.error(e); e = PyErr("Oups, l'animation a rencontré un problème inattendu."); }
    R.errLine = R.cur; R.cur = -1; R.waits = []; paintLines(); setBtns(); hideVerdict(); failFx();
    report(`<p class="fb ko">${R.errLine >= 0 ? `Ligne ${R.errLine + 1} : ` : ""}${esc(e.msg)}</p>`, true);
    return { ok: false, err: e };
  }
}
function failFx() {
  stage.classList.remove("shake"); void stage.offsetWidth; if (!RM) stage.classList.add("shake"); blip(160, .25, "sawtooth");
  setTimeout(() => stage.querySelectorAll(".free").forEach(t => t.remove()), 900);
}
function paintLines() {
  const R = RUN || LAST; if (!R) return;
  document.querySelectorAll("#left .lines .l[data-ln]").forEach(el => {
    const ln = +el.dataset.ln, cur = !!RUN && R.cur === ln;
    el.classList.toggle("cur", cur);
    el.classList.toggle("wait", !cur && R.waits.includes(ln));
    el.classList.toggle("done", !cur && R.visited.has(ln));
    el.classList.toggle("skip", !cur && R.skip.has(ln));
    el.classList.toggle("err", R.errLine === ln);
  });
  const c = document.querySelector("#left .lines .l.cur"), box = c && c.closest(".lines");
  if (c && box && box.scrollHeight > box.clientHeight) box.scrollTop = c.offsetTop - box.clientHeight / 2;
}
function report(msg, raw) {
  const R = RUN || LAST;
  if (R && R.quiet && !raw) return;
  if (!raw && !String(msg).trim()) return;
  say((R && R.fb || "") + (raw ? msg : `<p>${esc(String(msg).trim())}</p>`)); if (R) R.fb = "";
}
/* valeurs JS simples, pour vérifier les exercices */
function plain(v) { if (v instanceof PyList || v instanceof PyTuple || v instanceof PyRange) return v.items.map(plain); if (v instanceof PyDict) return Object.fromEntries([...v.m.values()].map(e => [String(e.k), plain(e.v)])); return v; }
const V = n => { const b = frames[0] && frames[0].vars.get(n); return b ? plain(value(b)) : undefined; };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const T = n => { const b = frames[0] && frames[0].vars.get(n); return b ? typ(value(b)) : undefined; };

/* ---------- confettis ---------- */
function boom() {
  if (RM) return; const r = stage.getBoundingClientRect(), cs = ["#c8f53a", "#ffd23f", "#ff8cc6", "#5a2ee0", "#3ad6ff"];
  for (let i = 0; i < 46; i++) {
    const d = document.createElement("div"); d.className = "conf"; d.style.background = cs[i % 5]; d.style.left = r.left + r.width / 2 + "px"; d.style.top = r.top + r.height / 3 + "px"; document.body.append(d);
    const a = Math.random() * Math.PI * 2, v = 120 + Math.random() * 220;
    d.animate([{ transform: "translate(0,0) rotate(0)", opacity: 1 }, { transform: `translate(${Math.cos(a) * v}px,${Math.sin(a) * v + 160}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }], { duration: 1100 + Math.random() * 500, easing: "cubic-bezier(.2,.7,.4,1)" }).finished.then(() => d.remove());
  }
  [660, 880, 1100].forEach((f, i) => setTimeout(() => blip(f, .1, "sine"), i * 90));
}

/* ---------- interface ---------- */
const CH = M.chapters, DEF = M.defis || [], DND = M.dnd || [];
let ci = 0, pi = 0, di = 0, dk = 0, stars = new Array(DEF.length).fill(null), dstars = new Array(DND.length).fill(null), pick = [], dst = DND.map(() => []), selT = null, dragged = false;
let SB = (CH.find(c => c.sandbox) || {}).examples?.[0]?.c || "";
function say(html) { bub.innerHTML = html; }
const codeLines = src => `<div class="lines">${src.split("\n").map((l, i) => `<div class="l" data-ln="${i}"><i></i><span>${esc(l) || " "}</span></div>`).join("")}</div>`;
function setBtns() { const w = !!RUN && !busy; ["exe", "all"].forEach(id => { const b = $(id); if (b) b.disabled = !w; }); }
function save() { try { localStorage.setItem(M.key, JSON.stringify({ stars, dstars, ci })); } catch (e) {} }
function renderNav() {
  $("nav").innerHTML = CH.map((c, i) => `<button type="button" data-i="${i}" aria-current="${i === ci}">${esc(c.t)}</button>`).join("");
  const n = stars.filter(Boolean).length + dstars.filter(Boolean).length; $("stars").textContent = `★ ${n} / ${DEF.length + DND.length}`; save();
  const cb = $("nav").querySelector("[aria-current=true]"); if (cb) $("nav").scrollLeft = cb.offsetLeft - 24;
}
const PHONE = matchMedia("(max-width:600px)");
function renderLesson() { const c = CH[ci]; $("lesson").innerHTML = `<h2>${esc(c.h)}</h2><details ${PHONE.matches ? "" : "open"}><summary>Lire l'explication ▾</summary>${c.p.map(x => `<p>${x}</p>`).join("")}</details><div class="memo">${esc(c.memo)}</div>`; }
function loadCh(i) {
  if (busy && !asking) return; asking = false; stopRun(); ci = i; renderNav(); renderLesson();
  const c = CH[i];
  if (c.defis) return loadDefi(di); if (c.dnd) return loadDnd(dk); if (c.sandbox) return loadSandbox(); loadProg(0);
}
function askQ(a) {
  return new Promise(res => {
    say(`<p class="q">${esc(a.q)}</p><div class="opts">${a.o.map((o, i) => `<button type="button" data-o="${i}">${esc(o)}</button>`).join("")}</div>`);
    bub.querySelectorAll("[data-o]").forEach(b => b.onclick = () => {
      const k = +b.dataset.o, ok = k === a.a;
      bub.querySelectorAll("[data-o]").forEach(x => { x.disabled = true; if (+x.dataset.o === a.a) x.classList.add("ok"); });
      if (!ok) b.classList.add("ko");
      bub.insertAdjacentHTML("beforeend", `<p class="fb ${ok ? "ok" : "ko"}">${ok ? "Bien vu !" : "Pas tout à fait…"}</p>`);
      blip(ok ? 880 : 180, ok ? .12 : .2, ok ? "sine" : "sawtooth");
      setTimeout(() => res(ok), RM ? 0 : 900);
    });
  });
}
function stepBtns(extra = "") { return `<div class="ctl"><button type="button" class="go" id="exe" disabled>Exécuter la ligne ▶</button><button type="button" class="soft" id="all" disabled>Tout jouer ⏩</button>${extra}</div>`; }
function wireStep() {
  $("exe").onclick = () => { if (RUN && RUN.res && !busy) RUN.res(); };
  $("all").onclick = () => { if (RUN && RUN.res && !busy) { RUN.auto = true; RUN.res(); } };
}
async function loadProg(p) {
  stopRun(); pi = p; const c = CH[ci], pr = c.progs[p];
  $("left").innerHTML = (c.progs.length > 1 ? `<div class="tabs">${c.progs.map((x, i) => `<button type="button" data-p="${i}" aria-pressed="${i === p}">${esc(x.n)}</button>`).join("")}</div>` : "")
    + `<h3>Le code</h3>${codeLines(pr.code)}` + stepBtns(`<button type="button" class="soft" id="again">Rejouer</button><span id="nextwrap" style="display:contents"></span>`);
  wireStep(); $("again").onclick = () => { if (!busy || asking) { asking = false; loadProg(pi); } };
  $("left").querySelectorAll("[data-p]").forEach(b => b.onclick = () => { if (!busy || asking) { asking = false; loadProg(+b.dataset.p); } });
  say("Clique sur <b>Exécuter la ligne ▶</b> pour lancer la première ligne.");
  const myCh = ci, r = await runProgram(pr.code, { asks: pr.asks });
  if (r.cancel || myCh !== ci) return;
  if (r.ok && pr.end) { bub.insertAdjacentHTML("beforeend", `<p class="fb ok">${esc(pr.end)}</p>`); if (!LAST.anyWrong) boom(); }
  if (!r.ok && pr.end) bub.insertAdjacentHTML("beforeend", `<p>${esc(pr.end)}</p>`);
  const nw = $("nextwrap");
  if (nw) nw.innerHTML = (p < c.progs.length - 1 ? `<button type="button" class="soft" id="nextp">Programme suivant →</button>` : ci < CH.length - 1 ? `<button type="button" class="soft" id="nextch">Chapitre suivant →</button>` : "");
  if ($("nextp")) $("nextp").onclick = () => { if (!busy) loadProg(p + 1); };
  if ($("nextch")) $("nextch").onclick = () => loadCh(ci + 1);
}

/* défis */
function loadDefi(k) {
  stopRun(); clearStage(); di = k; pick = []; const d = DEF[k];
  const nav = `<div class="tabs">${DEF.map((x, i) => `<button type="button" data-d="${i}" aria-pressed="${i === k}">Défi ${i + 1}${stars[i] ? " ★" : ""}</button>`).join("")}</div>`;
  const next = k < DEF.length - 1 ? `<button type="button" class="soft" id="nd">Défi suivant →</button>` : "";
  if (d.order) {
    $("left").innerHTML = nav + `<h3>Le puzzle</h3><div id="built"></div><p class="small">Clique les cartes dans l'ordre où tu veux les exécuter :</p><div class="cards" id="cards"></div>
     <div class="ctl"><button type="button" class="go" id="test" disabled>Tester mon programme ▶</button><button type="button" class="soft" id="undo">Effacer</button>${next}</div>`;
    const pre = d.pre || [];
    const draw = () => {
      $("cards").innerHTML = d.cards.map((c, i) => pick.includes(i) ? "" : `<button type="button" data-c="${i}">${esc(c)}</button>`).join("");
      $("cards").querySelectorAll("[data-c]").forEach(b => b.onclick = () => { if (busy) return; pick.push(+b.dataset.c); blip(500, .05); draw(); });
      $("built").innerHTML = codeLines([...pre, ...pick.map(i => d.cards[i])].join("\n") || " ");
      $("test").disabled = pick.length < d.cards.length;
    };
    draw();
    $("undo").onclick = () => { if (busy) return; pick = []; clearStage(); draw(); };
    $("test").onclick = async () => {
      if (busy) return; $("test").disabled = true;
      const r = await runProgram([...pre, ...pick.map(i => d.cards[i])].join("\n"), { auto: true });
      if (r.cancel) return;
      const ok = r.ok && !!d.check(V, same, T);
      if (ok) { if (stars[k] === null) stars[k] = true; boom(); } else if (stars[k] === null) stars[k] = false;
      bub.insertAdjacentHTML("beforeend", `<p class="fb ${ok ? "ok" : "ko"}">${ok ? "Réussi ! ★" : "Raté… Clique sur Effacer et réessaie."}</p><p>${esc(d.why)}</p>`);
      $("test").disabled = false; renderNav(); $("left").querySelector(`[data-d="${k}"]`)?.replaceChildren(`Défi ${k + 1}${stars[k] ? " ★" : ""}`);
    };
    say(esc(d.q));
  } else {
    $("left").innerHTML = nav + `<h3>Défi ${k + 1}</h3>${codeLines(d.code)}<div class="ctl">${next}</div>`;
    askQ(d).then(async ok => {
      if (DEF[di] !== d || CH[ci].defis !== true) return;
      if (stars[k] === null) stars[k] = ok; renderNav();
      const r = await runProgram(d.code, { auto: true, quiet: true });
      if (r.cancel) return;
      bub.insertAdjacentHTML("beforeend", `<p>${esc(d.why)}</p>`); if (ok) boom();
    });
  }
  if ($("nd")) $("nd").onclick = () => { if (!busy) loadDefi(k + 1); };
  $("left").querySelectorAll("[data-d]").forEach(b => b.onclick = () => { if (!busy) loadDefi(+b.dataset.d); });
}

/* glisser-déposer */
const kind = t => /^-?\d+$/.test(t) ? "" : /^["']/.test(t) ? "st" : /^([+\-*%<>]|==|!=|<=|>=|\/\/|and|or|not)$/.test(t) ? "op" : /[ :(]/.test(t.trim()) && !/^[\p{L}_][\p{L}\p{N}_]*\(.*\)$/u.test(t.trim()) ? "ln" : "nm";
function loadDnd(k) { stopRun(); dk = k; selT = null; clearStage(); renderDnd(); say(esc(DND[k].goal) + "<br>Glisse une pièce dans une case vide, ou touche une pièce puis une case."); }
function dndLines(e) { const pre = e.pre || []; return [...pre.map(c => [c]), ...e.lines]; }
function renderDnd() {
  const e = DND[dk], st = dst[dk]; let bi = 0;
  const nav = `<div class="tabs">${DND.map((x, i) => `<button type="button" data-k="${i}" aria-pressed="${i === dk}">${i + 1}. ${esc(x.t)}${dstars[i] ? " ★" : ""}</button>`).join("")}</div>`;
  const blank = wide => { const i = bi++, t = st[i]; return `<button type="button" class="blank${t != null ? " f" : ""}${wide ? " wide" : ""}" data-b="${i}" aria-label="Case vide ${i + 1}">${t != null ? esc(e.tok[t]) : "&nbsp;"}</button>`; };
  $("left").innerHTML = nav + `<div class="goal">${esc(e.goal)}</div><div class="lines">${dndLines(e).map((ps, li) => `<div class="l${li < (e.pre || []).length ? " done" : ""}" data-ln="${li}"><i></i><span>${ps.map(p => p === null ? blank(ps.length === 1) : esc(p)).join("")}</span></div>`).join("")}</div>
   <div class="pal" aria-label="Pièces à placer">${e.tok.map((t, i) => e.once && st.includes(i) ? "" : `<button type="button" class="pc ${kind(t)}${selT === i ? " sel" : ""}" data-t="${i}" style="white-space:pre">${esc(t)}</button>`).join("") || '<span class="small" style="margin:0">Toutes les pièces sont placées.</span>'}</div>
   <div class="ctl"><button type="button" class="go" id="dtest">Tester ▶</button><button type="button" class="soft" id="dclr">Tout effacer</button>${dk < DND.length - 1 ? `<button type="button" class="soft" id="dnext">Exercice suivant →</button>` : ""}</div>`;
  $("left").querySelectorAll("[data-k]").forEach(b => b.onclick = () => { if (!busy) loadDnd(+b.dataset.k); });
  $("dclr").onclick = () => { if (busy) return; dst[dk] = []; selT = null; clearStage(); renderDnd(); };
  if ($("dnext")) $("dnext").onclick = () => { if (!busy) loadDnd(dk + 1); };
  $("dtest").onclick = testDnd;
  $("left").querySelectorAll(".blank").forEach(b => b.onclick = () => {
    if (busy) return; const i = +b.dataset.b;
    if (selT != null) { fill(i, selT); selT = null; }
    else if (dst[dk][i] != null) { dst[dk][i] = null; blip(300, .06); renderDnd(); }
    else say("Choisis d'abord une pièce en dessous, puis touche cette case.");
  });
  $("left").querySelectorAll(".pc").forEach(c => {
    const t = +c.dataset.t;
    c.onclick = () => { if (dragged) { dragged = false; return; } if (busy) return; selT = selT === t ? null : t; blip(500, .04); renderDnd(); if (selT != null) say("Touche maintenant une case vide du code."); };
    c.onpointerdown = ev => {
      if (busy || ev.button > 0) return; const sx = ev.clientX, sy = ev.clientY; let g = null, over = null;
      try { c.setPointerCapture(ev.pointerId); } catch (x) {}
      c.onpointermove = m => {
        if (!g && Math.hypot(m.clientX - sx, m.clientY - sy) > 6) { g = c.cloneNode(true); g.classList.add("ghost"); g.classList.remove("sel"); document.body.append(g); blip(600, .04); }
        if (!g) return; g.style.left = m.clientX + "px"; g.style.top = m.clientY + "px";
        const b = document.elementFromPoint(m.clientX, m.clientY)?.closest(".blank"); if (b !== over) { over?.classList.remove("over"); over = b; over?.classList.add("over"); }
      };
      const end = u => { c.onpointermove = c.onpointerup = c.onpointercancel = null; if (g) { g.remove(); dragged = true; setTimeout(() => dragged = false, 350); if (over && u.type === "pointerup") fill(+over.dataset.b, t); } };
      c.onpointerup = end; c.onpointercancel = end;
    };
  });
}
function fill(i, t) { const st = dst[dk]; if (DND[dk].once) { const j = st.indexOf(t); if (j >= 0) st[j] = null; } st[i] = t; blip(760, .07, "sine"); renderDnd(); const b = $("left").querySelector(`[data-b="${i}"]`); if (b) pop(b, .6); }
async function testDnd() {
  if (busy) return; const e = DND[dk], st = dst[dk];
  const n = e.lines.flat().filter(p => p === null).length;
  if (st.filter(x => x != null).length < n) { say('<p class="fb ko">Il reste des cases vides ! Remplis toutes les cases avant de tester.</p>'); blip(180, .2, "sawtooth"); return; }
  let bi = 0; const src = dndLines(e).map(ps => ps.map(p => p === null ? e.tok[st[bi++]] : p).join("")).join("\n");
  const r = await runProgram(src, { auto: true });
  if (r.cancel) return;
  if (!r.ok) { bub.insertAdjacentHTML("beforeend", `<p class="fb ko">Ton code s'arrête sur une erreur. Change une pièce et reteste !</p>`); return; }
  let ok = false; try { ok = !!e.ok(V, same, T); } catch (x) { ok = false; }
  if (ok) { dstars[dk] = true; renderNav(); renderDnd(); boom(); say(`<p class="fb ok">Objectif atteint ! ★</p><p>${esc(e.why || "")}</p>`); paintLines(); }
  else { const etat = [...frames[0].vars].filter(([, b]) => b.kind !== "f").map(([k, b]) => `${k} = ${fmt(value(b))}`).join(" ; "); say(`<p class="fb ko">Pas encore… À la fin : ${esc(etat || "aucune boîte")}.</p><p>${esc(e.goal)} Change une pièce et reteste.</p>`); }
}

/* atelier */
function loadSandbox(edit = true) {
  stopRun(); const c = CH[ci];
  if (edit) {
    clearStage();
    $("left").innerHTML = `<h3>Ton code</h3><textarea id="ta" class="code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Ton code Python">${esc(SB)}</textarea>
     <div class="keys" aria-label="Touches rapides">${["⇥", ":", "=", "==", "( )", "[ ]", "{ }", '" "', "#"].map(k => `<button type="button" class="soft" data-key="${esc(k)}">${esc(k === "⇥" ? "⇥ 4 espaces" : k)}</button>`).join("")}</div>
     <div class="ctl"><button type="button" class="go" id="sbstep">Pas à pas ▶</button><button type="button" class="soft" id="sball">Tout exécuter ⏩</button><button type="button" class="soft" id="sbclr">Effacer</button></div>
     <p class="small">Exemples à charger :</p><div class="chips">${(c.examples || []).map((x, i) => `<button type="button" class="soft" data-ex="${i}">${esc(x.n)}</button>`).join("")}</div>`;
    const ta = $("ta");
    const ins = (txt, back = 0) => { const s = ta.selectionStart, e = ta.selectionEnd; ta.setRangeText(txt, s, e, "end"); ta.selectionStart = ta.selectionEnd = s + txt.length - back; SB = ta.value; ta.focus(); };
    ta.addEventListener("input", () => SB = ta.value);
    ta.addEventListener("keydown", ev => {
      if (ev.key === "Tab") { ev.preventDefault(); ins("    "); }
      else if (ev.key === "Enter") { ev.preventDefault(); const before = ta.value.slice(0, ta.selectionStart), line = before.split("\n").pop(), ind = line.match(/^ */)[0] + (/:\s*$/.test(line) ? "    " : ""); ins("\n" + ind); }
    });
    $("left").querySelectorAll("[data-key]").forEach(b => b.onclick = () => { const k = b.dataset.key; if (k === "⇥") ins("    "); else if (k.length === 3 && k[1] === " ") ins(k[0] + k[2], 1); else ins(k === "=" || k === "==" ? ` ${k} ` : k); });
    $("left").querySelectorAll("[data-ex]").forEach(b => b.onclick = () => { SB = c.examples[+b.dataset.ex].c; ta.value = SB; clearStage(); say("Exemple chargé. Clique sur <b>Pas à pas ▶</b> ou <b>Tout exécuter ⏩</b>."); });
    $("sbstep").onclick = () => runSandbox(false); $("sball").onclick = () => runSandbox(true);
    $("sbclr").onclick = () => { SB = ""; ta.value = ""; clearStage(); ta.focus(); };
    say(esc(c.memo));
  }
}
async function runSandbox(auto) {
  if (busy) return; SB = $("ta").value; if (!SB.trim()) { say("Écris d'abord quelques lignes de code !"); return; }
  $("left").innerHTML = `<h3>Ton code</h3>${codeLines(SB)}` + stepBtns(`<button type="button" class="soft" id="sbedit">✎ Modifier</button>`);
  wireStep(); $("sbedit").onclick = () => { if (!busy) loadSandbox(true); };
  if (!auto) say("Clique sur <b>Exécuter la ligne ▶</b>.");
  const r = await runProgram(SB, { auto, autoDelay: 120 });
  if (r.ok) bub.insertAdjacentHTML("beforeend", `<p class="fb ok">Programme terminé ! Clique sur ✎ Modifier pour changer ton code.</p>`);
}

/* ---------- démarrage ---------- */
$("nav").addEventListener("click", e => { const b = e.target.closest("button"); if (b) loadCh(+b.dataset.i); });
$("snd").onclick = () => { SOUND = !SOUND; $("snd").textContent = "Son : " + (SOUND ? "oui" : "non"); $("snd").setAttribute("aria-pressed", SOUND); };
$("spd").onclick = () => { SPD = SPD === 1 ? .45 : SPD === .45 ? 1.8 : 1; $("spd").textContent = "Vitesse : " + (SPD === 1 ? "normale" : SPD < 1 ? "rapide" : "lente"); $("spd").setAttribute("aria-pressed", SPD !== 1); };
clearStage();
let start = 0;
try { const sv = JSON.parse(localStorage.getItem(M.key) || "null"); if (sv) { if (Array.isArray(sv.stars) && sv.stars.length === DEF.length) stars = sv.stars; if (Array.isArray(sv.dstars) && sv.dstars.length === DND.length) dstars = sv.dstars; if (sv.ci >= 0 && sv.ci < CH.length) start = sv.ci; } } catch (e) {}
// #code=... : ouvre l'atelier avec ce code et le lance pas à pas (bouton « Voir l'animation » du parcours)
let HC = "";
try { if (location.hash.startsWith("#code=")) HC = decodeURIComponent(location.hash.slice(6)); } catch (e) {}
if (HC) { const si = CH.findIndex(c => c.sandbox); if (si >= 0) { SB = HC; start = si; } else HC = ""; }
// #chap=N : ouvre directement le chapitre N (1 = le premier), par exemple depuis la recherche de l'accueil
{ const mc = location.hash.match(/^#chap=(\d+)$/); if (mc && CH[+mc[1] - 1]) start = +mc[1] - 1; }
loadCh(start);
if (HC) { document.body.classList.add("replay"); if (window.top !== window) document.querySelector(".goatback").hidden = true; runSandbox(false); }
if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("/sw.js");
window.GOAT = { runProgram, V, T, compile, get busy() { return busy; }, get last() { return LAST; } }; // pour les tests
})();
