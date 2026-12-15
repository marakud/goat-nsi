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
html[data-taille] body>:not(dialog):not(.goat-maj):not(.goat-nav):not(script):not(style){zoom:var(--goat-z)}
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
.chap-h{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 10px;margin:18px 0 0;color:#fff}
.chap-h span{font:800 18px Nunito,system-ui,sans-serif}
.chap-h b{color:#c8f53a}
.chap-h small{font:700 14px Nunito,system-ui,sans-serif;opacity:.9}
nav#nav{margin-top:8px!important}
nav#nav>button{border:2px solid rgba(255,255,255,.55)!important}
nav#nav>button[aria-current=true]{border-color:#c8f53a!important;box-shadow:0 4px 0 rgba(0,0,0,.25)}
nav#nav.more{-webkit-mask-image:linear-gradient(90deg,#000 80%,transparent);mask-image:linear-gradient(90deg,#000 80%,transparent)}
.chap-next{margin:22px 0 8px;text-align:center}
.chap-next button,.chap-next a{display:inline-flex;align-items:center;justify-content:center;width:min(100%,560px);min-height:56px;border:0;border-radius:18px;background:#c8f53a;color:#22124f;font:800 18px Nunito,system-ui,sans-serif;box-shadow:0 5px 0 #6f8f12;cursor:pointer;text-decoration:none;padding:8px 16px}
.chap-next p{color:#fff;font:800 17px Nunito,system-ui,sans-serif;margin:0 0 10px}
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

/* ---------- chapitres des missions : titre, numéros, ✓, bouton « Chapitre suivant » ----------
   Toutes les missions ont une barre <nav id="nav"> de chapitres. On la rend plus lisible sans toucher aux pages. */
const VUS = "chap-vus:" + location.pathname;
function chapitres() {
  const nav = document.getElementById("nav");
  if (!nav || nav.dataset.goat) return;
  nav.dataset.goat = "1";
  const head = document.createElement("div"); head.className = "chap-h"; head.setAttribute("aria-live", "polite");
  nav.before(head);
  const main = document.querySelector("main");
  const next = document.createElement("div"); next.className = "chap-next";
  if (main) main.append(next);
  let vus = []; try { vus = JSON.parse(localStorage.getItem(VUS) || "[]"); } catch (e) {}
  let busy = false;
  const deco = () => {
    if (busy) return; busy = true;
    const bs = [...nav.querySelectorAll(":scope > button")], n = bs.length, i = bs.findIndex(b => b.getAttribute("aria-current") === "true");
    if (i >= 0 && !vus.includes(i)) { vus.push(i); try { localStorage.setItem(VUS, JSON.stringify(vus)); } catch (e) {} }
    bs.forEach((b, k) => {
      if (!b.dataset.t) b.dataset.t = b.textContent.trim();
      const t = `${k + 1}. ${b.dataset.t}${vus.includes(k) && k !== i ? " ✓" : ""}`;
      if (b.textContent !== t) b.textContent = t;
      b.classList.toggle("vu", vus.includes(k));
    });
    head.innerHTML = `<span>📚 Chapitre <b>${i + 1}</b> sur ${n}</span><small>Touche un chapitre${nav.scrollWidth > nav.clientWidth + 4 ? ", ou glisse pour voir la suite ➜" : ""}</small>`;
    nav.classList.toggle("more", nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 8);
    if (i >= 0 && i < n - 1) next.innerHTML = `<button type="button">Chapitre suivant : ${bs[i + 1].dataset.t} ➜</button>`;
    else next.innerHTML = `<p>🏁 C'est le dernier chapitre de cette mission !</p><a href="/parcours/">Continuer dans le parcours ➜</a>`;
    const nb = next.querySelector("button");
    if (nb) nb.onclick = () => { bs[i + 1].click(); (head.scrollIntoView ? head : nav).scrollIntoView({ block: "start", behavior: R.calme ? "auto" : "smooth" }); };
    busy = false;
  };
  new MutationObserver(deco).observe(nav, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-current"] });
  nav.addEventListener("scroll", () => nav.classList.toggle("more", nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 8), { passive: true });
  addEventListener("resize", deco);
  deco();
}
if (document.readyState === "loading") addEventListener("DOMContentLoaded", chapitres); else chapitres();

/* ---------- barre de navigation du bas, la même sur toutes les pages élèves ----------
   Cachée dans l'Espace prof, l'intro, les animations intégrées, pendant une leçon (body.en-lecon) et quand le clavier est ouvert. */
const NAV = [["/", "🏠", "Accueil", p => p === "/" || p === "/index.html"], ["/parcours/", "▶️", "Parcours", p => p.startsWith("/parcours")],
  ["/cartes/", "🧠", "Cartes", p => p.startsWith("/cartes")], ["/bilan/", "📊", "Bilan", p => p.startsWith("/bilan")], ["/?nointro=1&chercher=1", "🔎", "Chercher", () => false]];
function barre() {
  const p = location.pathname;
  if (window.top !== window || /^\/(prof|intro|anim)\//.test(p) || document.querySelector(".goat-nav")) return;
  const st = document.createElement("style");
  st.textContent = `
.goat-nav,.goat-nav *{box-sizing:border-box}
.goat-nav{display:block!important;margin:0!important;width:auto;flex-wrap:nowrap;position:fixed;left:0;right:0;bottom:0;z-index:40;background:light-dark(#fff,#1d0f47);border-top:3px solid light-dark(#ddd2ff,#45358a);padding:4px max(6px,env(safe-area-inset-left)) max(env(safe-area-inset-bottom),4px) max(6px,env(safe-area-inset-right));box-shadow:0 -6px 20px rgba(20,10,51,.12)}
.goat-nav ul{list-style:none;margin:0 auto;padding:0;width:100%;max-width:560px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px}
.goat-nav li{margin:0;padding:0}
.goat-nav a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;min-height:54px;border-radius:14px;color:light-dark(#5e5287,#c4b8ef);text-decoration:none;font:800 12.5px/1.15 Nunito,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.goat-nav a span{font-size:22px;line-height:1.2}
.goat-nav a[aria-current=page]{color:light-dark(#5a2ee0,#c8f53a);background:light-dark(#efe8ff,#2a1a63)}
.goat-nav a:active{transform:scale(.94)}
.goat-nav a:focus-visible{outline:3px solid #c8f53a;outline-offset:-3px}
a.home,a.goatback{min-height:44px;display:inline-flex;align-items:center}
.goat-nav-sp{height:calc(72px + env(safe-area-inset-bottom))}
:root{--goat-nav:calc(65px + env(safe-area-inset-bottom))}
body.en-lecon .goat-nav,body.en-lecon .goat-nav-sp{display:none!important}
html.clavier .goat-nav{display:none!important}
.goat-maj{bottom:calc(var(--goat-nav) + 12px)}
@media print{.goat-nav,.goat-nav-sp{display:none!important}}`;
  document.head.appendChild(st);
  const n = document.createElement("nav"); n.className = "goat-nav"; n.setAttribute("aria-label", "Navigation principale");
  n.innerHTML = `<ul>${NAV.map(([h, e, t, m]) => `<li><a href="${h}"${m(p) ? ' aria-current="page"' : ""}><span aria-hidden="true">${e}</span>${t}</a></li>`).join("")}</ul>`;
  const sp = document.createElement("div"); sp.className = "goat-nav-sp"; sp.setAttribute("aria-hidden", "true");
  document.body.append(sp, n);
  // « Chercher » : sur l'accueil, on va directement dans la barre de recherche
  const chercher = () => { const q = document.getElementById("rq"); if (!q) return false; q.scrollIntoView({ block: "center", behavior: R.calme ? "auto" : "smooth" }); q.focus({ preventScroll: true }); return true; };
  n.querySelector('a[href*="chercher"]').addEventListener("click", e => { if (chercher()) e.preventDefault(); });
  // la barre ne se cache que si le clavier du téléphone est vraiment ouvert (l'écran visible rétrécit),
  // pas simplement parce qu'un champ a le focus : sur ordinateur, ou avant que le clavier sorte, elle reste là.
  const vv = window.visualViewport;
  if (vv) {
    let haut = vv.height;
    const maj = () => { haut = Math.max(haut, vv.height); root.classList.toggle("clavier", vv.height < haut - 150); };
    vv.addEventListener("resize", maj);
    addEventListener("orientationchange", () => { haut = 0; setTimeout(maj, 400); });
  }
  if (/chercher/.test(location.search)) { history.replaceState(null, "", location.pathname + location.hash); setTimeout(chercher, 150); }
}
if (document.readyState === "loading") addEventListener("DOMContentLoaded", barre); else barre();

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

/* ---------- inviter à installer l'appli sur l'écran d'accueil ----------
   Seulement sur l'accueil et le parcours, après une première leçon, hors appli installée, et pas plus d'une fois tous les 10 jours. */
const installee = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
function peutInviter() {
  if (installee() || !/^\/(index\.html|parcours\/?(index\.html)?)?$/.test(location.pathname)) return false;
  try {
    const P = JSON.parse(localStorage.getItem("parcours") || "{}");
    if (!Object.keys(P.done || {}).length) return false;
    return Date.now() - Number(localStorage.getItem("install-non") || 0) > 10 * 864e5;
  } catch (e) { return false; }
}
function inviter(texte, bouton, action) {
  if (document.querySelector(".goat-maj") || document.querySelector("dialog[open]")) return;
  const t = document.createElement("div"); t.className = "goat-maj goat-inst"; t.setAttribute("role", "status");
  t.innerHTML = `<span>${texte}</span><button type="button" class="go">${bouton}</button><button type="button" class="x" aria-label="Plus tard">✕</button>`;
  document.body.appendChild(t);
  const fin = () => { try { localStorage.setItem("install-non", String(Date.now())); } catch (e) {} t.remove(); };
  t.querySelector(".go").onclick = () => { action(); fin(); };
  t.querySelector(".x").onclick = fin;
}
let demande = null;
addEventListener("beforeinstallprompt", e => {   // Android, Chrome, Edge
  e.preventDefault(); demande = e;
  if (peutInviter()) setTimeout(() => inviter("📲 Installe GOAT NSI sur ton téléphone : une icône, et ça marche même sans Internet.", "Installer", () => demande.prompt()), 4000);
});
addEventListener("load", () => {   // iPhone / iPad (Safari) : pas de bouton possible, on explique le geste
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (ios && peutInviter()) setTimeout(() => inviter("📲 Mets GOAT NSI sur ton écran d'accueil : touche <b>Partager</b> ⬆️ puis <b>« Sur l'écran d'accueil »</b>.", "Compris", () => {}), 4000);
});
})();
