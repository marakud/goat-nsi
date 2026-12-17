/* GOAT NSI : recherche par mots-clés dans toute l'appli, avec résultats affichés pendant la frappe.
   S'installe dans <div id="recherche"></div>. Le contenu est lu dans les fichiers de l'appli (missions, parcours,
   cartes mentales) au premier usage : rien à mettre à jour à la main quand on ajoute une leçon ou un chapitre. */
(() => {
"use strict";
const host = document.getElementById("recherche");
if (!host) return;
const MISSIONS = [["/variables/", "📦", 1], ["/boucle-for/", "🔄", 1], ["/conditions/", "🔀"], ["/boucle-while/", "⏳"], ["/listes/", "📋"], ["/tuples/", "🔒"], ["/dictionnaires/", "🗂️"], ["/fonctions/", "🧑‍🍳"], ["/conversion/", "💡", 1]]; // 1 : mission écrite dans la page elle-même (pas de mission.js)
const ALGOS = [
  ["selection", "Tri par sélection", "trier minimum échange invariant barres animées tri_selection"],
  ["insertion", "Tri par insertion", "trier cartes décaler insérer invariant tri_insertion"],
  ["cout", "Le coût d'un tri", "complexité quadratique n² comparaisons temps sort sorted"],
  ["dicho", "Recherche dichotomique", "chercher tableau trié milieu variant terminaison nombre mystère g d m"],
  ["glouton", "Algorithmes gloutons", "rendu de monnaie pièces sac à dos optimal valeur masse"],
  ["knn", "k plus proches voisins", "kppv distance voisins vote classe prédiction intelligence artificielle apprentissage"]
];
const TABLES = [
  ["csv", "Du fichier à la table", "csv fichier split en-tête descripteur enregistrement dictionnaire DictReader int conversion"],
  ["selection", "Sélectionner, projeter", "requête sélection filtre condition projection colonne compréhension moyenne"],
  ["tri", "Trier une table", "sorted key lambda reverse tri stable colonne classement"],
  ["fusion", "Fusionner deux tables", "jointure fusion colonne commune identifiant doublon concaténer"]
];
const ARCHI = [
  ["portes", "Portes logiques", "porte ET OU NON XOR booléen table de vérité circuit transistor demi-additionneur retenue"],
  ["machine", "La machine de von Neumann", "processeur CPU UAL unité de commande registre mémoire bus assembleur langage machine LDR STR ADD CMP compteur de programme cycle"],
  ["terminal", "Le terminal Linux", "système d'exploitation commande shell ls cd pwd mkdir mv cp rm chmod droits permissions arborescence chemin absolu relatif root"],
  ["reseau", "Paquets et protocoles", "réseau paquet routeur adresse IP TCP HTTP encapsulation couches bit alterné accusé ACK trame perte DNS MAC"]
];
const WEB = [
  ["html", "HTML et CSS en direct", "page web balise attribut h1 p a lien img image alt ul li liste CSS sélecteur classe id couleur DOM arbre"],
  ["js", "Les événements", "JavaScript événement click input change keydown mouseover addEventListener bouton champ case à cocher curseur textContent style classList"],
  ["http", "Client et serveur", "client serveur requête réponse HTTP HTTPS GET code 200 404 403 500 URL en-tête chiffrement cadenas certificat espion"],
  ["formulaire", "Formulaires GET et POST", "formulaire form action method name input password GET POST paramètres URL encodage mot de passe sécurité"]
];
const HIST = [
  ["frise", "La frise chronologique", "histoire dates Pascal Pascaline Jacquard Babbage Ada Lovelace Boole Turing Shannon Zuse ENIAC von Neumann transistor Grace Hopper FORTRAN Dreyfus Moore ARPANET Hamilton UNIX microprocesseur Pouzin Cyclades Gernelle Micral TCP/IP Minitel Stallman GNU Berners-Lee Web Linux Torvalds Python van Rossum Google iPhone IA"],
  ["ordre", "Remets dans l'ordre", "jeu dates chronologie ordre événements"],
  ["qui", "Qui a fait quoi ?", "jeu inventeurs protagonistes personnes pionnières"],
  ["roles", "Matériel et logiciel", "évolution rôles matériel logiciel programme enregistré langages système d'exploitation logiciel libre cloud"]
];
const PAGES = [
  { i: "▶", t: "Le parcours", u: "/parcours/", x: "leçons XP vies série jours révision exercices" },
  { i: "⭐", t: "Défi du jour", u: "/parcours/?defi", x: "défi quotidien 3 questions XP" },
  { i: "📝", t: "Évaluation blanche", u: "/parcours/?eval", x: "contrôle examen note sur 20 chrono entraînement sommative" },
  { i: "🔁", t: "Révision des erreurs", u: "/parcours/", x: "réviser erreurs ratées" },
  { i: "🏅", t: "Mes badges", u: "/parcours/", x: "badges récompenses trophées" },
  { i: "📊", t: "Mon bilan", u: "/bilan/", x: "progression statistiques résultats image envoyer professeur" },
  { i: "💾", t: "Codes du cours", u: "/codes/", x: "codes cours classe programmes corrigé correction séance fonctions somme moyenne pondérée occurrences maximum max tri copier tester" },
  { i: "🐍", t: "Python, bac à sable", u: "/python/", x: "console éditeur écrire lancer exécuter programme code tester input print projet devoirs" },
  { i: "📄", t: "Fiches de révision", u: "/fiches/", x: "fiche résumé imprimer pdf réviser contrôle DS quiz erreurs essentiel cours" },
  { i: "🧠", t: "Cartes mentales", u: "/cartes/", x: "carte mentale résumé fiche révision vue d'ensemble" },
  { i: "⚙️", t: "Réglages", u: "#reglages", x: "taille du texte sombre clair thème animations réduites calme intro" },
  { i: "🎬", t: "Revoir l'intro", u: "/intro/", x: "introduction animation démarrage" },
  { i: "🧑‍🏫", t: "Espace prof", u: "/prof/", x: "professeur enseignant liens QR code séance classe" }
];

// texte sans accents ni majuscules, de même longueur que l'original (pour surligner au bon endroit)
const fold = s => { let o = ""; for (const ch of String(s)) { const f = ch.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); o += f.length === 1 ? f : ch.toLowerCase().slice(0, 1) || " "; } return o; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const strip = s => String(s || "").replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

host.innerHTML = `<style>
.rch{position:relative;margin:0 0 22px}
.rch [hidden]{display:none!important}
.rch label{display:block;font:800 15px Nunito,system-ui,sans-serif;margin:0 0 6px}
.rch .box{display:flex;align-items:center;gap:8px;background:light-dark(#fff,#2a1a63);border:3px solid light-dark(#ddd2ff,#45358a);border-radius:18px;padding:4px 6px 4px 14px}
.rch .box:focus-within{border-color:#5a2ee0;box-shadow:0 0 0 4px rgba(200,245,58,.6)}
.rch input{flex:1;min-height:46px;border:0;background:transparent;color:inherit;font:700 18px Nunito,system-ui,sans-serif;outline:none}
.rch input::-webkit-search-cancel-button{-webkit-appearance:none;display:none}
.rch input::placeholder{color:light-dark(#6b5f96,#b5a8e6)}
.rch .clr{width:44px;height:44px;border-radius:12px;border:0;background:light-dark(#efe8ff,#3a2a7a);color:inherit;font-size:18px;cursor:pointer}
.rch .sug{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0}
.rch .sug button{min-height:44px;min-width:44px;padding:2px 12px;border-radius:999px;border:2px solid light-dark(#ddd2ff,#45358a);background:transparent;color:inherit;font:800 14px Nunito,system-ui,sans-serif;cursor:pointer}
.rch .res{margin:10px 0 0;background:light-dark(#fff,#2a1a63);border:3px solid light-dark(#ddd2ff,#45358a);border-radius:18px;padding:6px;max-height:min(70dvh,640px);overflow:auto}
.rch .res h3{font:800 13px Nunito,system-ui,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:light-dark(#5e5287,#c4b8ef);margin:10px 10px 4px}
.rch .res a{display:flex;gap:10px;align-items:flex-start;padding:8px 10px;border-radius:12px;color:inherit;text-decoration:none;animation:rchIn .25s ease-out backwards}
.rch .res a:hover,.rch .res a:focus-visible,.rch .res a.on{background:light-dark(#efe8ff,#3a2a7a);outline:none}
.rch .res a .ic{flex:none;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;font-size:18px;background:var(--rc,#5a2ee0);color:#fff}
.rch .res a b{display:block;font:800 16px/1.25 Nunito,system-ui,sans-serif}
.rch .res a small{display:block;font-weight:700;font-size:13px;color:light-dark(#5e5287,#c4b8ef)}
.rch .res a span.sn{display:block;font-size:14px;line-height:1.35;margin-top:2px;overflow-wrap:anywhere}
.rch mark{background:#ffd23f;color:#22124f;border-radius:4px;padding:0 2px}
.rch .none{padding:12px;font-weight:700}
.rch .count{font-weight:800;font-size:14px;margin:6px 4px 0;color:light-dark(#5e5287,#c4b8ef)}
@keyframes rchIn{from{opacity:0;transform:translateY(6px)}}
@media(prefers-reduced-motion:reduce){.rch .res a{animation:none}}
html.calme .rch .res a{animation:none}
</style>
<div class="rch" role="search">
 <label for="rq">🔍 Chercher dans GOAT NSI</label>
 <div class="box"><input id="rq" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Un mot-clé : append, tri, binaire, while…" aria-controls="rres" aria-describedby="rcount"><button type="button" class="clr" id="rclr" aria-label="Effacer la recherche" hidden>✕</button></div>
 <div class="sug" id="rsug" aria-label="Idées de recherche">${["boucle", "dictionnaire", "tri", "binaire", "IndexError", "return", "dichotomie", "compréhension"].map(w => `<button type="button">${w}</button>`).join("")}</div>
 <p class="count" id="rcount" role="status" aria-live="polite"></p>
 <div class="res" id="rres" hidden></div>
</div>`;

const q = document.getElementById("rq"), res = document.getElementById("rres"), cnt = document.getElementById("rcount"), clr = document.getElementById("rclr");
let INDEX = null, loading = null;

async function load(path, name) {
  try { const r = await fetch(path); if (!r.ok) return null; const w = {}; new Function("window", await r.text())(w); return w[name] ? w : null; } catch (e) { return null; }
}
// Missions écrites directement dans leur page (variables, boucle for, conversion) : on lit la page elle-même.
async function loadPage(p) {
  try {
    const r = await fetch(p); if (!r.ok) return null; const html = await r.text();
    const k = html.indexOf("window.MISSION");
    if (k >= 0) { const w = {}; new Function("window", html.slice(k, html.indexOf("</script>", k)))(w); return w; }
    const a = html.search(/const CH\s*=\s*\[/); if (a < 0) return null;
    const block = html.slice(a, html.indexOf("\n];", a) + 1), str = c => [...c.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(m => m[1].replace(/\\(.)/g, "$1"));
    const chapters = block.split(/\n\s*\{\s*t\s*:/).slice(1).map(c => { const S = str(c); const hm = c.match(/\bh\s*:\s*"((?:[^"\\]|\\.)*)"/); return { t: S[0], h: hm ? hm[1] : S[0], p: S.slice(1) }; });
    const title = (html.match(/<title>([^<]*)<\/title>/) || [, p])[1].replace(/ · GOAT NSI$/, "");
    return { MISSION: { title, subtitle: "", chapters } };
  } catch (e) { return null; }
}
function add(list, o) { o.ft = fold(o.t); o.fx = fold(o.x); list.push(o); }
async function build() {
  const list = [];
  const ms = await Promise.all(MISSIONS.map(([p, , inPage]) => inPage ? loadPage(p) : load(p + "mission.js", "MISSION")));
  ms.forEach((w, k) => {
    if (!w) return; const M = w.MISSION, [p, ic] = MISSIONS[k], col = M.theme || ({ "/variables/": "#5a2ee0", "/conversion/": "#7a3fc8" })[p] || "#5a2ee0";
    add(list, { g: "Missions", i: ic, c: col, t: M.title, s: "Mission animée", x: strip(M.subtitle), u: p });
    M.chapters.forEach((c, n) => {
      const parts = [c.t, c.h, ...(c.p || []), c.memo, ...(c.progs || []).flatMap(pr => [pr.n, pr.code, pr.end, ...(pr.asks || []).map(a => a.q)]), ...(c.examples || []).flatMap(e => [e.n, e.c])];
      if (c.defis) parts.push(...(M.defis || []).flatMap(d => [d.q, d.code, d.why, ...(d.cards || [])]));
      if (c.dnd) parts.push(...(M.dnd || []).flatMap(d => [d.t, d.goal, d.why]));
      add(list, { g: "Missions", i: ic, c: col, t: `${c.t} : ${strip(c.h)}`, s: `${M.title} · chapitre ${n + 1}`, x: strip(parts.filter(Boolean).join(" · ")), u: `${p}#chap=${n + 1}` });
    });
  });
  TABLES.forEach(([id, t, x], n) => add(list, { g: "Données en tables", i: "📊", c: "#1d6b4f", t, s: `Les données en tables · chapitre ${n + 1}`, x, u: `/tables/#${id}` }));
  ARCHI.forEach(([id, t, x], n) => add(list, { g: "Architecture et systèmes", i: "🖥️", c: "#0a5c7a", t, s: `Architecture et systèmes · chapitre ${n + 1}`, x, u: `/archi/#${id}` }));
  WEB.forEach(([id, t, x], n) => add(list, { g: "Le Web", i: "🌐", c: "#a23b72", t, s: `Le Web · chapitre ${n + 1}`, x, u: `/web/#${id}` }));
  HIST.forEach(([id, t, x], n) => add(list, { g: "Histoire", i: "📜", c: "#7a4a2a", t, s: `Histoire de l'informatique · chapitre ${n + 1}`, x, u: `/histoire/#${id}` }));
  ALGOS.forEach(([id, t, x], n) => add(list, { g: "Algorithmes", i: "⚙️", c: "#b3261e", t, s: `Les algorithmes · chapitre ${n + 1}`, x, u: `/algos/#${id}` }));
  const P = await load("/parcours/lecons.js", "PARCOURS");
  if (P) P.PARCOURS.units.forEach((u, ui) => {
    add(list, { g: "Parcours", i: "🎓", c: u.color, t: u.title, s: `Parcours · étape ${ui + 1}`, x: u.lessons.map(l => l.title).join(" · "), u: `/parcours/#u-${u.id}` });
    u.lessons.forEach((l, li) => {
      const x = l.ex.flatMap(e => [e.q, e.enonce, e.code, ...(e.o || []), ...(e.lines || []), ...(e.pre || []), ...(e.bank || []), e.sol, e.why, ...(e.pairs || []).flat(), ...(e.cols || [])]).filter(Boolean).join(" · ");
      add(list, { g: "Parcours", i: "✏️", c: u.color, t: l.title, s: `${u.title} · leçon ${li + 1} (${l.ex.length} exercices)`, x: strip(x), u: `/parcours/?lecon=${u.id}-${li + 1}` });
    });
  });
  const C = await load("/cartes/cartes.js", "CARTES");
  if (C && P) Object.entries(C.CARTES).forEach(([id, B]) => {
    const u = P.PARCOURS.units.find(x => x.id === id); if (!u) return;
    add(list, { g: "Cartes mentales", i: "🧠", c: u.color, t: `Carte : ${u.title}`, s: "Carte mentale animée", x: B.flatMap(b => [b.t, ...b.f, b.code]).filter(Boolean).join(" · "), u: `/cartes/#${id}` });
  });
  PAGES.forEach(p => add(list, { g: "Pages", i: p.i, c: "#5a2ee0", t: p.t, s: "Page de l'appli", x: p.x, u: p.u }));
  return list;
}
const ready = () => loading || (loading = build().then(l => (INDEX = l)));

function snippet(o, words) {
  let at = -1, w0 = "";
  for (const w of words) { const k = o.fx.indexOf(w); if (k >= 0 && (at < 0 || k < at)) { at = k; w0 = w; } }
  if (at < 0) return "";
  const a = Math.max(0, at - 40), b = Math.min(o.x.length, at + w0.length + 70);
  return (a ? "… " : "") + mark(o.x.slice(a, b), o.fx.slice(a, b), words) + (b < o.x.length ? " …" : "");
}
function mark(txt, ftxt, words) {
  const hit = new Array(txt.length).fill(false);
  for (const w of words) { let k = ftxt.indexOf(w); while (k >= 0) { for (let j = k; j < k + w.length; j++) hit[j] = true; k = ftxt.indexOf(w, k + 1); } }
  let out = "", on = false;
  for (let j = 0; j < txt.length; j++) { if (hit[j] !== on) { out += hit[j] ? "<mark>" : "</mark>"; on = hit[j]; } out += esc(txt[j]); }
  return out + (on ? "</mark>" : "");
}
const GROUPS = ["Missions", "Algorithmes", "Données en tables", "Architecture et systèmes", "Le Web", "Histoire", "Parcours", "Cartes mentales", "Pages"];
function search() {
  const raw = q.value.trim(); clr.hidden = !raw; document.getElementById("rsug").hidden = !!raw;
  if (raw.length < 2) { res.hidden = true; res.innerHTML = ""; cnt.textContent = raw ? "Tape au moins 2 lettres." : ""; return; }
  if (!INDEX) { cnt.textContent = "Chargement…"; ready().then(search); return; }
  const words = fold(raw).split(/[\s,;]+/).filter(w => w.length > 0);
  const found = [];
  for (const o of INDEX) {
    let sc = 0, ok = true;
    for (const w of words) {
      const it = o.ft.indexOf(w), ix = o.fx.indexOf(w);
      if (it < 0 && ix < 0) { ok = false; break; }
      if (it >= 0) sc += it === 0 || /[\s:'(·]/.test(o.ft[it - 1]) ? 12 : 8;
      if (ix >= 0) sc += 1 + Math.min(4, o.fx.split(w).length - 2);
    }
    if (ok) found.push({ o, sc: sc + (o.g === "Missions" && !o.u.includes("#") ? 3 : 0) });
  }
  found.sort((a, b) => b.sc - a.sc);
  const n = found.length;
  cnt.textContent = n ? `${n} résultat${n > 1 ? "s" : ""} pour « ${raw} »` : "";
  if (!n) { res.hidden = false; res.innerHTML = `<p class="none">Rien trouvé pour « ${esc(raw)} ». Essaie un autre mot, par exemple « liste » ou « boucle ».</p>`; return; }
  let h = "", shown = 0;
  for (const g of GROUPS) {
    const items = found.filter(f => f.o.g === g).slice(0, 6);
    if (!items.length) continue;
    h += `<h3>${g}</h3>` + items.map(({ o }, k) => `<a href="${o.u}" style="--rc:${o.c};animation-delay:${Math.min(shown++, 12) * 25}ms"><span class="ic" aria-hidden="true">${o.i}</span><span><b>${mark(o.t, o.ft, words)}</b><small>${esc(o.s)}</small>${o.ft.includes(words[0]) && words.length === 1 ? "" : `<span class="sn">${snippet(o, words)}</span>`}</span></a>`).join("");
  }
  res.hidden = false; res.innerHTML = h;
  res.querySelectorAll('a[href="#reglages"]').forEach(a => a.onclick = ev => { ev.preventDefault(); if (window.GOAT_REGLAGES) GOAT_REGLAGES.open(); });
}
let tm = null;
q.addEventListener("input", () => { clearTimeout(tm); tm = setTimeout(search, 80); });
q.addEventListener("focus", ready, { once: true });
q.addEventListener("keydown", ev => {
  const links = [...res.querySelectorAll("a")]; if (!links.length) return;
  if (ev.key === "ArrowDown") { ev.preventDefault(); links[0].focus(); }
  else if (ev.key === "Enter") { ev.preventDefault(); links[0].click(); }
  else if (ev.key === "Escape") { q.value = ""; search(); }
});
res.addEventListener("keydown", ev => {
  const links = [...res.querySelectorAll("a")], k = links.indexOf(document.activeElement);
  if (ev.key === "ArrowDown" && k < links.length - 1) { ev.preventDefault(); links[k + 1].focus(); }
  else if (ev.key === "ArrowUp") { ev.preventDefault(); (k > 0 ? links[k - 1] : q).focus(); }
  else if (ev.key === "Escape") { q.focus(); }
});
clr.onclick = () => { q.value = ""; search(); q.focus(); };
document.getElementById("rsug").querySelectorAll("button").forEach(b => b.onclick = () => { q.value = b.textContent; search(); q.focus(); });
window.GOAT_RECHERCHE = { ready, get index() { return INDEX; } }; // pour les tests
})();
