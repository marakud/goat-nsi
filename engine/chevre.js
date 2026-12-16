/* GOAT NSI : la chèvre, mascotte qu'on habille.
   GOAT_CHEVRE.svg(expr)  → la chèvre en SVG (expr : "normal", "joie", "oups"), avec les accessoires choisis
   GOAT_CHEVRE.ouvrir()   → la fenêtre « Ma chèvre » (choisir les accessoires)
   GOAT_CHEVRE.coffre()   → tire le contenu d'un coffre surprise (accessoire rare, XP ou joker)
   Tout reste sur l'appareil : localStorage["chevre"] = { on: { tete, yeux, cou, oreilles, fond }, a: [accessoires gagnés au coffre] } */
(() => {
"use strict";
const KEY = "chevre";
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || "null") || d; } catch (e) { return d; } };
let C = Object.assign({ on: {}, a: [] }, read(KEY, {}));
C.on = Object.assign({ tete: "couronne", yeux: "", cou: "", oreilles: "", fond: "violet" }, C.on);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(C)); } catch (e) {} };

/* ---------- conditions pour débloquer ---------- */
const P = () => Object.assign({ xp: 0, done: {}, best: 0, streak: 0, perfect: 0, defis: 0 }, read("parcours", {}));
const badge = id => !!(window.GOAT_BADGES && GOAT_BADGES.list().some(b => b.id === id && b.ok));
const xp = n => [p => p.xp >= n, `Gagne ${n} XP`];
const B = (id, t) => [() => badge(id), t];
const COFFRE = [p => false, "Dans un coffre surprise 🎁"];

/* ---------- le catalogue : [emplacement, id, emoji, nom, dessin SVG, condition] ---------- */
const ITEMS = [
  ["tete", "", "🚫", "Rien", "", null],
  ["tete", "couronne", "👑", "Couronne", `<path d="M210 142 L214 92 L236 118 L256 82 L276 118 L298 92 L302 142 Z" fill="#c8f53a" stroke="#22124f" stroke-width="6" stroke-linejoin="round"/>`, null],
  ["tete", "casquette", "🧢", "Casquette", `<path d="M174 168 Q256 76 338 168 Z" fill="#e5484d" stroke="#22124f" stroke-width="6"/><path d="M300 160 Q376 150 404 176 Q350 188 300 176 Z" fill="#b3261e" stroke="#22124f" stroke-width="6"/><circle cx="256" cy="104" r="9" fill="#22124f"/>`, xp(50)],
  ["tete", "bonnet", "🧶", "Bonnet", `<path d="M176 170 Q256 58 336 170 Z" fill="#1f9d55" stroke="#22124f" stroke-width="6"/><path d="M200 128 L312 128 M190 148 L322 148" stroke="#c8f53a" stroke-width="8"/><rect x="170" y="156" width="172" height="26" rx="13" fill="#fff" stroke="#22124f" stroke-width="6"/><circle cx="256" cy="76" r="22" fill="#fff" stroke="#22124f" stroke-width="6"/>`, B("serie3", "Fais une leçon 3 jours d'affilée")],
  ["tete", "magicien", "🎩", "Chapeau de magicien", `<path d="M196 160 L262 24 L318 160 Z" fill="#22124f" stroke="#5a2ee0" stroke-width="6"/><ellipse cx="256" cy="160" rx="88" ry="16" fill="#22124f"/><path d="M246 90 l6 12 l13 2 l-10 9 l3 13 l-12 -7 l-12 7 l3 -13 l-10 -9 l13 -2 z" fill="#ffd23f"/><circle cx="282" cy="130" r="5" fill="#c8f53a"/><circle cx="232" cy="136" r="4" fill="#ff8fc7"/>`, B("defi", "Réussis un défi du jour")],
  ["tete", "toque", "👨‍🍳", "Toque de chef", `<rect x="204" y="112" width="104" height="52" rx="10" fill="#fff" stroke="#22124f" stroke-width="6"/><circle cx="218" cy="100" r="30" fill="#fff" stroke="#22124f" stroke-width="6"/><circle cx="294" cy="100" r="30" fill="#fff" stroke="#22124f" stroke-width="6"/><circle cx="256" cy="84" r="36" fill="#fff" stroke="#22124f" stroke-width="6"/><rect x="207" y="110" width="98" height="20" fill="#fff"/>`, B("u-fonc", "Termine l'étape « Les fonctions »")],
  ["tete", "aureole", "😇", "Auréole", `<ellipse cx="256" cy="74" rx="80" ry="18" fill="none" stroke="#ffd23f" stroke-width="12"/>`, B("sansfaute", "Termine une leçon sans erreur")],
  ["tete", "pirate", "🏴‍☠️", "Chapeau de pirate", `<path d="M150 168 Q256 40 362 168 Q256 132 150 168 Z" fill="#22124f" stroke="#ffd23f" stroke-width="6"/><circle cx="256" cy="118" r="14" fill="#fff"/><path d="M246 136 l20 10 M266 136 l-20 10" stroke="#fff" stroke-width="5"/>`, COFFRE],
  ["tete", "or", "🏆", "Couronne d'or", `<path d="M196 148 L200 70 L232 108 L256 56 L280 108 L312 70 L316 148 Z" fill="#ffd23f" stroke="#7a5a00" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="122" r="10" fill="#e5484d"/><circle cx="222" cy="128" r="7" fill="#7fd8ff"/><circle cx="290" cy="128" r="7" fill="#c8f53a"/>`, xp(1000)],
  ["yeux", "", "🚫", "Rien", "", null],
  ["yeux", "rondes", "🤓", "Lunettes d'intello", `<g fill="rgba(200,235,255,.35)" stroke="#22124f" stroke-width="7"><circle cx="222" cy="236" r="28"/><circle cx="290" cy="236" r="28"/></g><path d="M250 236 h12 M194 232 l-26 -8 M318 232 l26 -8" stroke="#22124f" stroke-width="7" stroke-linecap="round"/>`, [p => Object.keys(p.done || {}).length >= 1, "Termine ta première leçon"]],
  ["yeux", "soleil", "😎", "Lunettes de soleil", `<g fill="#22124f"><rect x="186" y="214" width="64" height="42" rx="16"/><rect x="262" y="214" width="64" height="42" rx="16"/><rect x="244" y="222" width="24" height="9"/></g><path d="M198 224 l14 0 M274 224 l14 0" stroke="#7fd8ff" stroke-width="6" stroke-linecap="round"/>`, xp(100)],
  ["yeux", "pixel", "🕶️", "Lunettes pixel", `<g fill="#111"><rect x="178" y="218" width="156" height="12"/><rect x="188" y="230" width="56" height="26"/><rect x="268" y="230" width="56" height="26"/><rect x="200" y="256" width="32" height="8"/><rect x="280" y="256" width="32" height="8"/></g><g fill="#fff"><rect x="196" y="236" width="12" height="9"/><rect x="276" y="236" width="12" height="9"/></g>`, COFFRE],
  ["yeux", "monocle", "🧐", "Monocle", `<circle cx="290" cy="236" r="26" fill="rgba(200,235,255,.3)" stroke="#c9a20f" stroke-width="7"/><path d="M308 256 Q322 300 300 330" stroke="#c9a20f" stroke-width="4" fill="none"/>`, COFFRE],
  ["cou", "", "🚫", "Rien", "", null],
  ["cou", "cloche", "🔔", "Cloche", `<path d="M222 372 Q256 392 290 372" stroke="#e5484d" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M238 412 Q236 382 256 380 Q276 382 274 412 L284 420 L228 420 Z" fill="#ffd23f" stroke="#7a5a00" stroke-width="5" stroke-linejoin="round"/><circle cx="256" cy="426" r="7" fill="#7a5a00"/>`, xp(30)],
  ["cou", "noeud", "🎀", "Nœud papillon", `<g fill="#e5484d" stroke="#22124f" stroke-width="5" stroke-linejoin="round"><path d="M256 394 L208 370 L208 418 Z"/><path d="M256 394 L304 370 L304 418 Z"/><circle cx="256" cy="394" r="12"/></g>`, xp(200)],
  ["cou", "medaille", "🥇", "Médaille", `<path d="M224 360 L256 412 L288 360" stroke="#5a2ee0" stroke-width="14" fill="none"/><circle cx="256" cy="420" r="24" fill="#ffd23f" stroke="#7a5a00" stroke-width="5"/><text x="256" y="429" text-anchor="middle" font-size="24" font-weight="800" font-family="sans-serif" fill="#7a5a00">1</text>`, B("defi7", "Réussis 7 défis du jour")],
  ["cou", "echarpe", "🧣", "Écharpe", `<path d="M178 350 Q256 404 334 350 L338 382 Q256 440 174 382 Z" fill="#ff8fc7" stroke="#22124f" stroke-width="6"/><path d="M292 392 L300 460 L332 454 L318 382 Z" fill="#ff8fc7" stroke="#22124f" stroke-width="6"/><path d="M200 372 l0 22 M232 384 l0 24 M266 386 l0 24" stroke="#fff" stroke-width="7"/>`, COFFRE],
  ["oreilles", "", "🚫", "Rien", "", null],
  ["oreilles", "casque", "🎧", "Casque audio", `<path d="M150 244 Q148 110 256 110 Q364 110 362 244" fill="none" stroke="#22124f" stroke-width="18"/><rect x="126" y="206" width="44" height="70" rx="18" fill="#e5484d" stroke="#22124f" stroke-width="6"/><rect x="342" y="206" width="44" height="70" rx="18" fill="#e5484d" stroke="#22124f" stroke-width="6"/>`, COFFRE],
  ["oreilles", "fleur", "🌼", "Fleur", `<g transform="translate(372 196)"><g fill="#fff" stroke="#22124f" stroke-width="4"><circle cx="0" cy="-22" r="14"/><circle cx="21" cy="-7" r="14"/><circle cx="13" cy="18" r="14"/><circle cx="-13" cy="18" r="14"/><circle cx="-21" cy="-7" r="14"/></g><circle r="12" fill="#ffd23f" stroke="#22124f" stroke-width="4"/></g>`, xp(300)],
  ["fond", "violet", "🟪", "Violet", "#5a2ee0", null],
  ["fond", "menthe", "🟩", "Menthe", "#0d7a6b", xp(150)],
  ["fond", "rose", "🩷", "Rose", "#b0287a", B("revision", "Termine une révision de tes erreurs")],
  ["fond", "orange", "🟧", "Orange", "#d9661f", COFFRE],
  ["fond", "nuit", "🌌", "Nuit étoilée", "#140a33", B("serie7", "Fais une leçon 7 jours d'affilée")],
  ["fond", "dore", "🟨", "Doré", "#b8860b", B("goat", "Termine tout le parcours")]
];
const SLOTS = [["tete", "Sur la tête"], ["yeux", "Les yeux"], ["cou", "Autour du cou"], ["oreilles", "Les oreilles"], ["fond", "Le fond"]];
const item = (slot, id) => ITEMS.find(x => x[0] === slot && x[1] === id);
function dispo(it, p = P()) {
  if (!it[5]) return true;
  if (C.a.includes(it[0] + ":" + it[1])) return true;
  return !!it[5][0](p);
}

/* ---------- le dessin ---------- */
function svg(expr = "normal", look = C.on, cls = "") {
  const get = s => { const it = item(s, look[s] || ""); return it ? it[4] : ""; };
  const fond = get("fond") || "#5a2ee0";
  const etoiles = look.fond === "nuit" ? `<g fill="#fff"><circle cx="80" cy="90" r="5"/><circle cx="430" cy="140" r="4"/><circle cx="120" cy="400" r="4"/><circle cx="420" cy="420" r="6"/><circle cx="60" cy="260" r="3"/><circle cx="460" cy="290" r="3"/></g>` : "";
  const yeux = expr === "joie"
    ? `<path d="M205 242 Q222 220 239 242 M273 242 Q290 220 307 242" stroke="#22124f" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="196" cy="276" r="13" fill="#ff8fc7" opacity=".7"/><circle cx="316" cy="276" r="13" fill="#ff8fc7" opacity=".7"/>`
    : expr === "oups"
      ? `<circle cx="222" cy="240" r="12" fill="#22124f"/><circle cx="290" cy="240" r="12" fill="#22124f"/><path d="M200 208 L238 218 M312 208 L274 218" stroke="#22124f" stroke-width="8" stroke-linecap="round"/><path d="M344 176 Q356 196 344 206 Q332 196 344 176 Z" fill="#7fd8ff" stroke="#22124f" stroke-width="3"/>`
      : `<circle cx="222" cy="236" r="15" fill="#22124f"/><circle cx="290" cy="236" r="15" fill="#22124f"/><circle cx="227" cy="231" r="5" fill="#fff"/><circle cx="295" cy="231" r="5" fill="#fff"/>`;
  const bouche = expr === "joie" ? `<path d="M232 352 Q256 376 280 352" stroke="#8a6b4a" stroke-width="8" fill="none" stroke-linecap="round"/>`
    : expr === "oups" ? `<ellipse cx="256" cy="358" rx="9" ry="11" fill="#8a6b4a"/>` : "";
  return `<svg class="goat-chevre ${cls}" viewBox="0 0 512 512" aria-hidden="true" focusable="false"><rect width="512" height="512" rx="112" fill="${fond}"/>${etoiles}
<path d="M206 176 C180 120 150 96 104 92 M306 176 C332 120 362 96 408 92" fill="none" stroke="#3a1c9e" stroke-width="34" stroke-linecap="round"/>
<path d="M206 176 C180 120 150 96 104 92 M306 176 C332 120 362 96 408 92" fill="none" stroke="#c9b8ff" stroke-width="16" stroke-linecap="round"/>
<ellipse cx="146" cy="232" rx="54" ry="24" fill="#e9dcc2" transform="rotate(20 146 232)"/><ellipse cx="366" cy="232" rx="54" ry="24" fill="#e9dcc2" transform="rotate(-20 366 232)"/>
<ellipse cx="256" cy="250" rx="86" ry="100" fill="#f7f0e1"/><ellipse cx="256" cy="330" rx="56" ry="48" fill="#eadcc0"/>
${yeux}<ellipse cx="240" cy="330" rx="7" ry="5" fill="#8a6b4a"/><ellipse cx="272" cy="330" rx="7" ry="5" fill="#8a6b4a"/>${bouche}
<path d="M234 372 L278 372 L256 446 Z" fill="#f7f0e1"/>${get("yeux")}${get("cou")}${get("oreilles")}${get("tete")}</svg>`;
}

/* ---------- le coffre surprise : un accessoire rare (s'il en reste), sinon des XP ou un joker ---------- */
function coffre(rnd = Math.random) {
  const rares = ITEMS.filter(it => it[5] === COFFRE && !C.a.includes(it[0] + ":" + it[1]));
  if (rares.length && rnd() < .6) { const it = rares[Math.floor(rnd() * rares.length)]; C.a.push(it[0] + ":" + it[1]); save(); return { type: "acc", slot: it[0], id: it[1], e: it[2], t: it[3] }; }
  if (rnd() < .3) return { type: "gel" };
  return { type: "xp", n: 10 + 5 * Math.floor(rnd() * 4) };
}
function porter(slot, id) { C.on[slot] = id; save(); document.dispatchEvent(new CustomEvent("goat-chevre")); }

/* ---------- la fenêtre « Ma chèvre » ---------- */
let dlg = null;
function ouvrir() {
  if (!dlg) {
    const st = document.createElement("style");
    st.textContent = `
dialog.goat-ch{border:0;border-radius:24px;padding:0;width:min(520px,calc(100vw - 20px));max-height:calc(100dvh - 24px);overflow:auto;overscroll-behavior:contain;background:light-dark(#f4f0ff,#140a33);color:light-dark(#22124f,#f3eeff);box-shadow:0 20px 60px rgba(0,0,0,.4);font:400 16px/1.4 Nunito,system-ui,sans-serif}
dialog.goat-ch::backdrop{background:rgba(20,10,51,.6)}
.goat-ch .in{padding:16px}
.goat-ch h2{font:800 24px/1.1 "Baloo 2",Nunito,sans-serif;margin:0;display:flex;align-items:center;gap:8px}
.goat-ch h2 button{margin-left:auto;width:44px;height:44px;border-radius:50%;border:0;background:light-dark(#efe8ff,#3a2a7a);color:inherit;font-size:20px;cursor:pointer}
.goat-ch .pv{display:flex;justify-content:center;margin:8px 0}
.goat-ch .pv svg{width:150px;height:150px;animation:goat-hop .5s ease-out}
.goat-ch h3{font:800 16px Nunito,sans-serif;margin:12px 0 6px}
.goat-ch .row{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}
.goat-ch .row button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:76px;padding:6px 4px;border-radius:14px;border:3px solid light-dark(#ddd2ff,#45358a);background:light-dark(#fff,#2a1a63);color:inherit;font:800 12.5px/1.15 Nunito,sans-serif;cursor:pointer;text-align:center}
.goat-ch .row button i{font-style:normal;font-size:26px;line-height:1.1}
.goat-ch .row button[aria-pressed=true]{border-color:#5a2ee0;background:light-dark(#efe8ff,#3b2a85);box-shadow:0 0 0 2px #c8f53a}
.goat-ch .row button.off{border-style:dashed;background:transparent}
.goat-ch .row button.off i{filter:grayscale(1);opacity:.6}
.goat-ch .row small{font-weight:700;font-size:11px;color:light-dark(#5e5287,#c4b8ef)}
.goat-ch .ok{display:block;width:100%;margin-top:14px;min-height:52px;border:0;border-radius:16px;background:#c8f53a;color:#22124f;font:800 17px Nunito,sans-serif;box-shadow:0 5px 0 #6f8f12;cursor:pointer}
.goat-ch .msg{min-height:1.4em;text-align:center;font-weight:800;margin:0}
.goat-ch button:focus-visible{outline:3px solid #c8f53a;outline-offset:2px}
@keyframes goat-hop{40%{transform:translateY(-14px) scale(1.04)}}
@media(prefers-reduced-motion:reduce){.goat-ch .pv svg{animation:none}}
html.calme .goat-ch .pv svg{animation:none}`;
    document.head.appendChild(st);
    dlg = document.createElement("dialog"); dlg.className = "goat-ch"; dlg.setAttribute("aria-labelledby", "goat-ch-t");
    document.body.appendChild(dlg);
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  }
  const p = P();
  const draw = (msg = "", focus) => {
    dlg.innerHTML = `<div class="in"><h2 id="goat-ch-t">🐐 Ma chèvre <button type="button" data-x aria-label="Fermer">✕</button></h2>
      <div class="pv">${svg("joie")}</div><p class="msg" role="status">${msg}</p>
      ${SLOTS.map(([s, t]) => `<h3>${t}</h3><div class="row">${ITEMS.filter(it => it[0] === s).map(it => {
        const ok = dispo(it, p), on = (C.on[s] || "") === it[1];
        return `<button type="button" data-s="${s}" data-i="${it[1]}" class="${ok ? "" : "off"}" aria-pressed="${on}" aria-label="${it[3]}${ok ? "" : " : verrouillé. " + it[5][1]}"><i aria-hidden="true">${ok ? it[2] : "🔒"}</i>${it[3]}${ok ? "" : `<small>${it[5][1]}</small>`}</button>`;
      }).join("")}</div>`).join("")}
      <p class="msg" style="margin-top:10px;font-weight:700;font-size:14px">Débloque des accessoires avec tes XP, tes badges et les coffres surprises 🎁 de fin d'étape.</p>
      <button type="button" class="ok" data-x>C'est bon</button></div>`;
    dlg.querySelectorAll("[data-x]").forEach(b => b.onclick = () => dlg.close());
    dlg.querySelectorAll("[data-s]").forEach(b => b.onclick = () => {
      const it = item(b.dataset.s, b.dataset.i);
      if (!dispo(it, p)) { draw(`🔒 ${it[3]} : ${it[5][1].toLowerCase()}.`, b.dataset.s + b.dataset.i); return; }
      porter(it[0], it[1]); draw(it[1] ? `${it[2]} ${it[3]} : trop la classe !` : "", b.dataset.s + b.dataset.i);
    });
    if (focus) { const f = [...dlg.querySelectorAll("[data-s]")].find(b => b.dataset.s + b.dataset.i === focus); if (f) f.focus({ preventScroll: true }); }
  };
  draw(); if (!dlg.open) dlg.showModal();
}

/* nombre d'accessoires disponibles (pour le bouton « Ma chèvre ») */
function compte() { const p = P(); const vrais = ITEMS.filter(it => it[1] && it[0] !== "fond" || (it[0] === "fond" && it[1] !== "violet")); return { ok: vrais.filter(it => dispo(it, p)).length, n: vrais.length }; }

window.GOAT_CHEVRE = { svg, ouvrir, coffre, porter, compte, items: ITEMS, get look() { return Object.assign({}, C.on); } };
})();
