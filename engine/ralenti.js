/* GOAT NSI : « Au ralenti » : un programme Python rejoué ligne par ligne, avec ses variables et ce qu'il affiche.
   Le vrai Python de l'appli (engine/python.js, mode trace) note chaque étape ; cette fenêtre les fait défiler.
   GOAT_RALENTI.open(code, { inputs, titre }) : ouvre la fenêtre (il faut charger engine/python.js avant). */
(() => {
"use strict";
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const CSS = `
dialog.goat-ral{border:0;padding:0;margin:0;width:100%;max-width:100%;height:100%;max-height:100%;background:var(--page,#f4f0ff);color:var(--ink,#22124f);font:400 16px/1.45 Nunito,system-ui,sans-serif}
@media (min-width:800px){dialog.goat-ral{width:760px;height:min(94dvh,900px);margin:auto;border-radius:22px;box-shadow:0 10px 40px rgba(0,0,0,.35)}}
dialog.goat-ral::backdrop{background:rgba(20,10,51,.6)}
.goat-ral .rw{display:flex;flex-direction:column;height:100%}
.goat-ral .rh{display:flex;align-items:center;gap:10px;background:#5a2ee0;color:#fff;padding:max(env(safe-area-inset-top),10px) 14px 10px}
.goat-ral .rh h2{font:800 20px "Baloo 2",sans-serif;margin:0;flex:1}
.goat-ral .rh button{min-height:44px;min-width:44px;border:0;border-radius:12px;background:rgba(255,255,255,.18);color:#fff;font:800 15px Nunito,sans-serif;padding:0 12px;cursor:pointer}
.goat-ral .rb{flex:1;overflow:auto;padding:10px 14px 14px;overscroll-behavior:contain}
.goat-ral .rcode{margin:0;background:#1b1240;color:#efe9ff;border-radius:14px;padding:8px 0;font:600 14.5px/1.55 "JetBrains Mono",monospace;overflow:auto;max-height:38dvh}
.goat-ral .rcode div{display:grid;grid-template-columns:2.4em 1.6em 1fr;white-space:pre;padding-right:10px}
.goat-ral .rcode .n{color:#8f83c4;text-align:right;padding-right:4px;user-select:none}
.goat-ral .rcode .m{text-align:center;font-weight:800}
.goat-ral .rcode .cur{background:#4a2fb0}.goat-ral .rcode .cur .m{color:#c8f53a}
.goat-ral .rcode .prev{background:#2a1d63}.goat-ral .rcode .prev .m{color:#b9a6ff}
.goat-ral .rcode .bad{background:#6b1f2e}
.goat-ral .rst{margin:10px 0 8px;padding:10px 12px;border-radius:14px;background:var(--panel,#fff);box-shadow:0 3px 0 var(--line,#ddd2ff);font-weight:800}
.goat-ral .rst small{display:block;font-weight:700;color:var(--mute,#5e5287);font-size:14px}
.goat-ral .rst.err{background:light-dark(#fde8e8,#4a1d2a)}
.goat-ral h3{font:800 16px "Baloo 2",sans-serif;margin:10px 0 4px}
.goat-ral .fr{background:var(--panel,#fff);border-radius:14px;border:2px solid var(--line,#ddd2ff);padding:6px 10px;margin:0 0 6px}
.goat-ral .fr.act{border-color:#5a2ee0;border-width:3px}
.goat-ral .fr b{display:block;font-size:14px}
.goat-ral .fr table{border-collapse:collapse;width:100%;font:600 14.5px "JetBrains Mono",monospace}
.goat-ral .fr td{padding:3px 6px;border-top:1px solid var(--soft,#efe8ff);vertical-align:top;overflow-wrap:anywhere}
.goat-ral .fr td:first-child{width:30%;font-weight:800}
.goat-ral .fr tr.ch td{background:light-dark(#e9fbb8,#3d4a14)}
.goat-ral .fr tr.ch td:last-child::after{content:"  ← change";font:800 12.5px Nunito,sans-serif;color:light-dark(#3b5200,#d9ff7a)}
.goat-ral .fr tr.nw td:last-child::after{content:"  ← nouvelle";font:800 12.5px Nunito,sans-serif;color:light-dark(#3b5200,#d9ff7a)}
.goat-ral .fr .vide{font:700 14px Nunito,sans-serif;color:var(--mute,#5e5287)}
.goat-ral .ecr{margin:0;min-height:2.2em;background:var(--panel,#fff);border:2px solid var(--line,#ddd2ff);border-radius:14px;padding:8px 10px;font:600 14.5px/1.45 "JetBrains Mono",monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.goat-ral .rf{padding:8px 14px max(env(safe-area-inset-bottom),10px);background:var(--panel,#fff);box-shadow:0 -3px 0 var(--line,#ddd2ff)}
.goat-ral .rf input{width:100%;margin:0 0 6px;accent-color:#5a2ee0;min-height:28px}
.goat-ral .ctl{display:grid;grid-template-columns:1fr 1fr 2fr 1fr 1fr;gap:6px}
.goat-ral .ctl button{min-height:48px;padding:0 4px;border:0;border-radius:14px;background:var(--soft,#efe8ff);color:var(--ink,#22124f);font:800 17px Nunito,sans-serif;cursor:pointer}
.goat-ral .ctl button.go{background:#c8f53a;color:#22124f;box-shadow:0 4px 0 #6f8f12}
.goat-ral .ctl button:disabled{opacity:.45}
.goat-ral button:focus-visible,.goat-ral input:focus-visible{outline:3px solid #c8f53a;outline-offset:2px}
.goat-ral .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
`;
let dlg, S = null, play = null;
function build() {
  if (dlg) return;
  const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  dlg = document.createElement("dialog"); dlg.className = "goat-ral"; dlg.setAttribute("aria-labelledby", "ralt");
  dlg.innerHTML = `<div class="rw"><div class="rh"><h2 id="ralt">🐢 Au ralenti</h2><button type="button" data-r="x">Fermer</button></div>
   <div class="rb"><pre class="rcode" aria-label="Le code"></pre><div class="rst" role="status" aria-live="polite"></div>
   <h3>📦 Les variables</h3><div class="rvars"></div><h3>🖥️ Ce qui s'affiche</h3><pre class="ecr"></pre></div>
   <div class="rf"><label class="sr" for="ralr">Étape</label><input type="range" id="ralr" min="0" value="0">
   <div class="ctl"><button type="button" data-r="0" aria-label="Début">⏮</button><button type="button" data-r="-1" aria-label="Étape précédente">◀</button><button type="button" class="go" data-r="1">Suivant ▶</button><button type="button" data-r="p">Auto</button><button type="button" data-r="9" aria-label="Fin">⏭</button></div></div></div>`;
  document.body.appendChild(dlg);
  dlg.addEventListener("click", ev => {
    const b = ev.target.closest("button[data-r]"); if (!b || !S) { if (b && b.dataset.r === "x") dlg.close(); return; }
    const r = b.dataset.r;
    if (r === "x") return dlg.close();
    if (r === "p") return toggle();
    stop();
    go(r === "0" ? 0 : r === "9" ? S.v.length - 1 : S.i + +r);
  });
  dlg.querySelector("#ralr").oninput = ev => { stop(); go(+ev.target.value); };
  dlg.addEventListener("keydown", ev => {
    if (!S || ev.target.tagName === "INPUT") return;
    if (ev.key === "ArrowRight") { ev.preventDefault(); stop(); go(S.i + 1); }
    else if (ev.key === "ArrowLeft") { ev.preventDefault(); stop(); go(S.i - 1); }
  });
  dlg.addEventListener("close", () => { stop(); S = null; if (dlg._ret && dlg._ret.focus) dlg._ret.focus({ preventScroll: true }); });
}
function stop() { clearInterval(play); play = null; if (dlg) { dlg.querySelector('[data-r="p"]').textContent = "Auto"; } }
function toggle() {
  if (play) return stop();
  if (S.i >= S.v.length - 1) go(0);
  dlg.querySelector('[data-r="p"]').textContent = "Pause";
  play = setInterval(() => { if (!S || S.i >= S.v.length - 1) return stop(); go(S.i + 1); }, 900);
}
// une phrase pour dire ce que fait la ligne qui va s'exécuter
function explique(txt) {
  const t = txt.trim();
  if (/^def\s/.test(t)) return "Python retient la fonction. Il ne l'exécute pas encore : il attend qu'on l'appelle.";
  if (/^for\s/.test(t)) return "La boucle for passe à la valeur suivante (ou s'arrête s'il n'y en a plus).";
  if (/^while\s/.test(t)) return "Python teste la condition du while : si elle est vraie, il refait un tour.";
  if (/^(if|elif)\s/.test(t)) return "Python teste la condition : la prochaine étape montre le chemin choisi.";
  if (/^else\s*:/.test(t)) return "La condition était fausse : on passe dans le else.";
  if (/^return\b/.test(t)) return "La fonction calcule ce qu'elle va renvoyer.";
  if (/^print\s*\(/.test(t)) return "print affiche une ligne à l'écran.";
  if (/^assert\b/.test(t)) return "assert vérifie une condition : si elle est fausse, le programme s'arrête.";
  if (/^[A-Za-z_]\w*(\[.*\])?\s*([-+*/%]|\/\/)?=[^=]/.test(t)) return "Python calcule la partie de droite, puis la range dans la variable de gauche.";
  return "";
}
function prepare(src, r) {
  const raw = r.steps.filter(s => !(s[0] === "exception" && s[4] === "_Trop")), v = [];
  let vuErr = false;
  for (const s of raw) {
    const [ev, line, n, st, rv] = s, top = st[st.length - 1] || ["<module>", line, []];
    if (ev === "exception") { if (vuErr) continue; vuErr = true; }
    if (ev === "return" && vuErr && top[0] === "<module>") continue;
    v.push({ ev, line, n, st, rv, fn: top[0] });
  }
  if (!r.ok && r.err) v.push({ ev: "err", line: r.line, n: (r.out || "").length, st: v.length ? v[v.length - 1].st : [], fn: "" });
  if (r.trop) v.push({ ev: "trop", line: -1, n: (r.out || "").length, st: v.length ? v[v.length - 1].st : [], fn: "" });
  return { src, lines: src.split("\n"), out: r.out || "", r, v, i: 0 };
}
function go(i) {
  if (!S) return;
  S.i = Math.max(0, Math.min(S.v.length - 1, i));
  const s = S.v[S.i], p = S.i > 0 ? S.v[S.i - 1] : null, r = S.r;
  const prevLine = p && p.ev === "line" && p.st.length === s.st.length ? p.line : -1;
  dlg.querySelector(".rcode").innerHTML = S.lines.map((l, k) => {
    const n = k + 1, c = (s.ev === "err" || s.ev === "exception") && n === s.line ? "bad" : n === s.line && s.ev === "line" ? "cur" : n === s.line && s.ev === "return" ? "prev" : n === prevLine ? "prev" : "";
    return `<div class="${c}"><span class="n">${n}</span><span class="m">${c === "cur" ? "▶" : c === "prev" ? "✓" : c === "bad" ? "💥" : ""}</span><span>${esc(l) || " "}</span></div>`;
  }).join("");
  const cl = dlg.querySelector(".rcode .cur,.rcode .bad"); if (cl) cl.scrollIntoView({ block: "nearest" });
  const st = dlg.querySelector(".rst"); st.className = "rst" + (s.ev === "err" ? " err" : "");
  const num = `Étape ${S.i + 1} / ${S.v.length}`;
  if (s.ev === "line") { const e = explique(S.lines[s.line - 1] || ""); st.innerHTML = `${num} · la ligne ${s.line} va s'exécuter${s.fn !== "<module>" ? ` (dans ${esc(s.fn)})` : ""}${e ? `<small>${esc(e)}</small>` : ""}`; }
  else if (s.ev === "return" && s.fn !== "<module>") st.innerHTML = `${num} · ${esc(s.fn)} renvoie ${esc(s.rv)}<small>L'appel est terminé : on revient là où la fonction a été appelée.</small>`;
  else if (s.ev === "return") st.innerHTML = `${num} · ✅ Fin du programme`;
  else if (s.ev === "exception") st.innerHTML = `${num} · 💥 Erreur ${esc(s.rv)} à la ligne ${s.line}`;
  else if (s.ev === "err") st.innerHTML = `${num} · 💥 Le programme s'arrête : ${esc(r.err)}${s.line > 0 ? ` (ligne ${s.line})` : ""}<small>${esc(r.msg)}</small>`;
  else st.innerHTML = `${num} · ⏹️ Arrêt : plus de ${S.v.length - 1} étapes<small>Le programme est très long, ou une boucle ne s'arrête jamais.</small>`;
  // variables : comparées à l'étape d'avant, dans le même appel
  dlg.querySelector(".rvars").innerHTML = s.st.length ? s.st.map((f, k) => {
    const pf = p && p.st[k] && p.st[k][0] === f[0] ? new Map(p.st[k][2]) : null, act = k === s.st.length - 1;
    const rows = f[2].map(([nm, val]) => `<tr class="${pf ? (!pf.has(nm) ? "nw" : pf.get(nm) !== val ? "ch" : "") : ""}"><td>${esc(nm)}</td><td>${esc(val)}</td></tr>`).join("");
    return `<div class="fr${act ? " act" : ""}"><b>${f[0] === "<module>" ? "Programme principal" : `Appel de ${esc(f[0])}`}</b>${rows ? `<table>${rows}</table>` : `<span class="vide">Pas encore de variable.</span>`}</div>`;
  }).join("") : `<div class="fr"><span class="vide">Pas encore de variable.</span></div>`;
  dlg.querySelector(".ecr").textContent = S.out.slice(0, s.n);
  const rg = dlg.querySelector("#ralr"); rg.max = S.v.length - 1; rg.value = S.i; rg.setAttribute("aria-valuetext", num);
  dlg.querySelector('[data-r="-1"]').disabled = dlg.querySelector('[data-r="0"]').disabled = S.i === 0;
  dlg.querySelector('[data-r="1"]').disabled = dlg.querySelector('[data-r="9"]').disabled = S.i >= S.v.length - 1;
}
async function open(src, opt = {}) {
  build(); stop(); S = null;
  dlg._ret = document.activeElement;
  dlg.querySelector("#ralt").textContent = "🐢 " + (opt.titre || "Au ralenti");
  dlg.querySelector(".rcode").innerHTML = src.split("\n").map((l, k) => `<div><span class="n">${k + 1}</span><span class="m"></span><span>${esc(l) || " "}</span></div>`).join("");
  dlg.querySelector(".rst").className = "rst"; dlg.querySelector(".rst").textContent = "Python prépare le ralenti…";
  dlg.querySelector(".rvars").innerHTML = ""; dlg.querySelector(".ecr").textContent = "";
  if (!dlg.open) dlg.showModal();
  dlg.querySelector('[data-r="1"]').focus();
  const r = await GOAT_PY.trace(src, { inputs: opt.inputs });
  if (!dlg.open) return;
  if (!r.steps.length) {
    const st = dlg.querySelector(".rst"); st.className = "rst err";
    st.innerHTML = `💥 ${esc(r.err || "Erreur")}${r.line > 0 ? ` (ligne ${r.line})` : ""}<small>${esc(r.msg || "Le programme n'a pas pu démarrer.")}</small>`;
    return;
  }
  S = prepare(src, r); go(0);
}
window.GOAT_RALENTI = { open };
})();
