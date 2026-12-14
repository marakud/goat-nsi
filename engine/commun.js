/* GOAT NSI : ce fichier est chargé dans le <head> de toutes les pages.
   1. Réglages d'accessibilité (taille du texte, thème, animations réduites, intro) appliqués avant l'affichage.
   2. Service worker (hors connexion) + bandeau « Nouvelle version » quand l'appli a été mise à jour.
   3. GOAT_REGLAGES.open() : la fenêtre de réglages (boutons ⚙️ de l'accueil et du parcours). */
(() => {
"use strict";
const KEY = "reglages";
const DEF = { taille: 1, theme: "auto", calme: false, intro: true };
let R = Object.assign({}, DEF);
try { Object.assign(R, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const root = document.documentElement;

function apply() {
  if (R.taille === 1) { delete root.dataset.taille; root.style.removeProperty("--goat-z"); } else { root.dataset.taille = R.taille; root.style.setProperty("--goat-z", R.taille); }
  root.style.colorScheme = R.theme === "auto" ? "" : R.theme;
  root.dataset.theme = R.theme;
  root.classList.toggle("calme", !!R.calme);
}
apply();
const css = document.createElement("style");
css.textContent = `
html[data-taille] body>:not(dialog):not(.goat-maj):not(script):not(style){zoom:var(--goat-z)}
html.calme *,html.calme *::before,html.calme *::after{animation-duration:0s!important;animation-iteration-count:1!important;transition:none!important;scroll-behavior:auto!important}
.goat-maj{position:fixed;left:50%;bottom:max(env(safe-area-inset-bottom),16px);transform:translateX(-50%);z-index:2147483000;display:flex;align-items:center;gap:8px;width:min(440px,calc(100vw - 24px));background:#22124f;color:#fff;border:3px solid #c8f53a;border-radius:18px;padding:10px 10px 10px 16px;font:800 15px/1.3 Nunito,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35)}
.goat-maj span{flex:1}
.goat-maj button{font:800 15px Nunito,system-ui,sans-serif;border:0;border-radius:12px;padding:10px 14px;background:#c8f53a;color:#22124f;cursor:pointer;white-space:nowrap}
.goat-maj button.x{background:transparent;color:#c4b8ef;padding:10px 8px}
dialog.goat-reg{border:0;border-radius:24px;padding:0;width:min(460px,calc(100vw - 24px));max-height:calc(100dvh - 32px);overflow:auto;background:light-dark(#f4f0ff,#140a33);color:light-dark(#22124f,#f3eeff);box-shadow:0 20px 60px rgba(0,0,0,.4);font:400 17px/1.5 Nunito,system-ui,sans-serif}
dialog.goat-reg::backdrop{background:rgba(20,10,51,.6)}
.goat-reg .in{padding:18px 18px 16px;display:flex;flex-direction:column;gap:14px}
.goat-reg h2{font:800 24px/1.1 "Baloo 2",Nunito,sans-serif;margin:0;display:flex;align-items:center;gap:8px}
.goat-reg h2 button{margin-left:auto;width:40px;height:40px;border-radius:50%;border:0;background:light-dark(#efe8ff,#3a2a7a);color:inherit;font-size:20px;cursor:pointer}
.goat-reg fieldset{border:0;margin:0;padding:0}
.goat-reg legend{font-weight:800;margin-bottom:6px}
.goat-reg .seg{display:flex;flex-wrap:wrap;gap:8px}
.goat-reg .seg button{flex:1 1 auto;min-height:46px;border-radius:14px;border:3px solid light-dark(#ddd2ff,#45358a);background:light-dark(#fff,#2a1a63);color:inherit;font:800 15px Nunito,system-ui,sans-serif;cursor:pointer;padding:6px 10px}
.goat-reg .seg button[aria-pressed=true]{border-color:#5a2ee0;background:#5a2ee0;color:#fff}
.goat-reg p.n{margin:0;font-size:14px;font-weight:700;color:light-dark(#5e5287,#c4b8ef)}
.goat-reg .ok{text-align:center;min-height:52px;border:0;border-radius:16px;background:#c8f53a;color:#22124f;font:800 17px Nunito,system-ui,sans-serif;cursor:pointer;box-shadow:0 5px 0 #6f8f12}
.goat-reg button:focus-visible,.goat-maj button:focus-visible{outline:3px solid #c8f53a;outline-offset:3px}
`;
(document.head || root).appendChild(css);

function save() { try { localStorage.setItem(KEY, JSON.stringify(R)); } catch (e) {} apply(); }

/* ---------- fenêtre de réglages ---------- */
const OPTS = [
  ["taille", "Taille du texte", [[1, "Normale"], [1.15, "Grande"], [1.3, "Très grande"]]],
  ["theme", "Couleurs", [["auto", "Comme l'appareil"], ["light", "Clair"], ["dark", "Sombre"]]],
  ["calme", "Animations", [[false, "Normales"], [true, "Réduites"]], "« Réduites » coupe les effets qui bougent (confettis, rebonds, intro)."],
  ["intro", "Intro au démarrage", [[true, "Oui, une fois par jour"], [false, "Non"]]]
];
let dlg = null;
function open() {
  if (!dlg) {
    dlg = document.createElement("dialog"); dlg.className = "goat-reg"; dlg.setAttribute("aria-labelledby", "goat-reg-t");
    document.body.appendChild(dlg);
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  }
  const draw = () => {
    dlg.innerHTML = `<div class="in"><h2 id="goat-reg-t">⚙️ Réglages <button type="button" data-close aria-label="Fermer">✕</button></h2>`
      + OPTS.map(([k, label, vals, note]) => `<fieldset><legend>${label}</legend><div class="seg">${vals.map(([v, t]) => `<button type="button" data-k="${k}" data-v='${JSON.stringify(v)}' aria-pressed="${R[k] === v}">${t}</button>`).join("")}</div>${note ? `<p class="n">${note}</p>` : ""}</fieldset>`).join("")
      + `<p class="n">Ces réglages restent sur cet appareil.</p><button type="button" class="ok" data-close>C'est bon</button></div>`;
    dlg.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { R[b.dataset.k] = JSON.parse(b.dataset.v); save(); draw(); dlg.querySelector(`[data-k="${b.dataset.k}"][aria-pressed=true]`).focus(); });
    dlg.querySelectorAll("[data-close]").forEach(b => b.onclick = () => dlg.close());
  };
  draw(); dlg.showModal();
}
window.GOAT_REGLAGES = { open, get: () => Object.assign({}, R), calme: () => !!R.calme || matchMedia("(prefers-reduced-motion: reduce)").matches };

/* ---------- mise à jour de l'appli ---------- */
function toast() {
  if (document.querySelector(".goat-maj")) return;
  const t = document.createElement("div"); t.className = "goat-maj"; t.setAttribute("role", "status");
  t.innerHTML = `<span>✨ Nouvelle version de GOAT NSI</span><button type="button" class="go">Mettre à jour</button><button type="button" class="x" aria-label="Plus tard">✕</button>`;
  document.body.appendChild(t);
  t.querySelector(".go").onclick = () => location.reload();
  t.querySelector(".x").onclick = () => t.remove();
}
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  const hadSW = !!navigator.serviceWorker.controller;   // un ancien service worker gérait déjà la page
  let shown = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadSW || shown) return; shown = true;
    if (document.body) toast(); else addEventListener("DOMContentLoaded", toast);
  });
  addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").then(reg => {
      // vérifier s'il y a une nouvelle version quand on revient sur l'appli
      document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
    }).catch(() => {});
  });
}
})();
