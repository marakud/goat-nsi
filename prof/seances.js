/* GOAT NSI · Espace prof : onglets, séances (préparer, projeter, imprimer, cahier de textes),
   dossier d'inspection et sauvegarde des données.
   Chargé après le script de prof/index.html : utilise U, $, esc, BASE, DATE, today, toast, loadS, fN, renderProg et window.AV. */
"use strict";
(() => {
const P = window.GOAT_PROGRAMME || [], NO = window.GOAT_NOTIONS || {}, TH = (window.GOAT_THEMES || []).filter(t => !t.soon);
const SKEY = "prof-seances", IKEY = "prof-ident";
const BLOCS = { accroche: "🎬 Accroche", cours: "📖 Cours", exos: "✍️ Exercices", projet: "🛠️ Projet", eval: "📝 Évaluation", bilan: "🏁 Bilan" };
const lire = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const txt = (v, n) => String(v ?? "").slice(0, n);
const nb = (v, max) => Math.max(0, Math.min(max, Math.round(Number(v)) || 0));
const chemin = p => typeof p === "string" && /^\/(?!\/)/.test(p) ? p.slice(0, 300) : null;   // seulement des liens internes à l'appli
const uOf = id => U.find(u => u.id === id);
const thOf = id => TH.find(t => t.units.includes(id));
// notions précises d'une étape (engine/notions.js) : identifiants « étape.numéro »
const notionsDe = uid => (NO[uid] || []).map((_, j) => uid + "." + j);
const uDe = id => id.slice(0, id.lastIndexOf("."));
const notTxt = id => typeof id === "string" ? (NO[uDe(id)] || [])[+id.slice(id.lastIndexOf(".") + 1)] || "" : "";
const notionsOrd = s => s.u.flatMap(notionsDe).filter(x => s.n.includes(x));   // dans l'ordre des étapes
const titresU = L => L.map(uOf).filter(Boolean).map(u => u.title).join(" + ");
// tout ce qui est lu (y compris d'un fichier importé) est remis au bon type
function propre(s) {
  if (!s || typeof s !== "object" || !DATE.test(s.date)) return null;
  return {
    id: txt(s.id, 12).replace(/[^a-z0-9]/gi, "") || id6(), date: s.date, h: /^\d\d:\d\d$/.test(s.h) ? s.h : "",
    duree: nb(s.duree, 600) || 60, titre: txt(s.titre, 120), u: (Array.isArray(s.u) ? s.u : []).filter((id, i, a) => uOf(id) && a.indexOf(id) === i).slice(0, 6),
    c: (Array.isArray(s.c) ? s.c : []).map(Number).filter(i => Number.isInteger(i) && P[i]),
    n: Array.isArray(s.n) ? [...new Set(s.n.filter(id => notTxt(id) && (s.u || []).includes(uDe(id))))].slice(0, 120) : null,
    k: Array.isArray(s.k) ? s.k.filter(id => typeof id === "string" && /^\d+\.\d+$/.test(id) && capTxt(id)).slice(0, 80) : null,
    blocs: (Array.isArray(s.blocs) ? s.blocs : []).slice(0, 20).map(b => ({ k: BLOCS[b && b.k] ? b.k : "cours", m: nb(b && b.m, 600), t: txt(b && b.t, 1500),
      r: (Array.isArray(b && b.r) ? b.r : []).slice(0, 12).map(r => Array.isArray(r) && chemin(r[1]) ? [txt(r[0], 120), chemin(r[1])] : null).filter(Boolean) })),
    afaire: txt(s.afaire, 1500), fin: !!s.fin, fait: !!s.fait,
    codes: (Array.isArray(s.codes) ? s.codes : []).slice(0, 20).map(x => Array.isArray(x) ? [txt(x[0], 120), txt(x[1], 8000)] : null).filter(Boolean)
  };
}
const fixK = s => { if (s && !s.k) s.k = capsDe(s.c); if (s && !s.n) s.n = s.u.flatMap(notionsDe); return s; };   // séances plus anciennes : tout ce qui va avec leurs étapes
const loadSe = () => { const L = lire(SKEY, []); return (Array.isArray(L) ? L : []).map(propre).filter(Boolean).map(fixK); };
const saveSe = L => ecrire(SKEY, L);
const trie = L => L.sort((a, b) => (a.date + a.h).localeCompare(b.date + b.h));
const jour = s => { const t = new Date(s + "T12:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }); return t[0].toUpperCase() + t.slice(1); };
const jourC = s => new Date(s + "T12:00").toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
const hm = m => m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? String(m % 60).padStart(2, "0") : ""}` : `${m} min`;
const id6 = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), b => "abcdefghjkmnpqrstuvwxyz23456789"[b % 31]).join("");
const minProjet = s => s.blocs.filter(b => b.k === "projet").reduce((a, b) => a + b.m, 0);
const plusJours = (s, n) => { const d = new Date(s + "T12:00"); d.setDate(d.getDate() + n); return AV.iso(d); };

// ================= ONGLETS =================
const TABS = ["classe", "seances", "avance", "ressources"];
window.onglet = (t, focus) => {
  if (!TABS.includes(t)) t = "classe";
  TABS.forEach(x => { const on = x === t, b = $("t-" + x); b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; $("p-" + x).hidden = !on; });
  ecrire("prof-onglet", t);
  if (t === "avance") renderDossier();
  if (t === "seances") renderSeances();
  if (focus) $("t-" + t).focus();
};
const tabs = document.querySelector(".tabs");
tabs.addEventListener("click", e => {
  const b = e.target.closest("[data-tab]"); if (!b) return;
  onglet(b.dataset.tab);
  const y = tabs.getBoundingClientRect().top + scrollY - document.querySelector(".top").offsetHeight - 6;
  if (scrollY > y) scrollTo({ top: y });
});
tabs.addEventListener("keydown", e => {
  const i = TABS.indexOf(document.activeElement.dataset.tab); if (i < 0) return;
  const d = { ArrowRight: 1, ArrowLeft: -1, Home: -i, End: TABS.length - 1 - i }[e.key]; if (d === undefined) return;
  e.preventDefault(); onglet(TABS[(i + d + TABS.length) % TABS.length], true);
});
const toph = () => document.documentElement.style.setProperty("--toph", document.querySelector(".top").offsetHeight + "px");
toph(); addEventListener("resize", toph);

// ================= RESSOURCES DE L'APPLI =================
function ideesClasse() {
  const ID = window.GOAT_IDEES || {}, T = {};
  Object.values(loadS()).forEach(x => Object.keys(x.o.i || {}).forEach(k => T[k] = (T[k] || 0) + 1));
  return Object.entries(T).filter(([k]) => ID[k]).sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ k, n, t: ID[k].t, v: ID[k].v }));
}
function ressources(s) {
  const R = [];
  s.u.map(uOf).filter(Boolean).forEach(u => {
    u.lessons.forEach((l, li) => R.push([`Leçon ${li + 1} : ${l.title}`, `/parcours/?lecon=${u.id}-${li + 1}`]));
    if (u.mission) R.push([`Animation : ${u.title}`, u.mission]);
    R.push([`Carte mentale : ${u.title}`, `/cartes/#${u.id}`], [`Fiche de révision : ${u.title}`, `/fiches/#${u.id}`],
      [`Veille de DS : ${u.title}`, `/parcours/?veille=${u.id}`], [`Évaluation blanche : ${u.title}`, `/parcours/?eval=${s.id}&etapes=${u.id}`]);
  });
  ideesClasse().slice(0, 8).forEach(x => R.push([`Idée fausse : « ${x.t} »`, `/parcours/?idee=${x.k}`]));
  R.push(["⭐ Défi du jour", "/parcours/?defi"], ["🐍 Python (bac à sable)", "/python/"], ["📊 Mon bilan (code de suivi)", "/bilan/"]);
  return R;
}
const contenusDe = uid => P.map((x, i) => x.u.includes(uid) ? i : -1).filter(i => i >= 0);
const capsDe = c => c.flatMap(i => (P[i].k || []).map((_, j) => `${i}.${j}`));     // capacités attendues : « contenu.capacité »
const capTxt = id => { const [i, j] = id.split(".").map(Number); return (P[i] && P[i].k || [])[j] || ""; };

// ================= LA SÉANCE SUIVANTE, PROPOSÉE =================
function suivante() {
  const A = AV.etat(), L = trie(loadSe()), der = L[L.length - 1], t = today();
  let uid = der && der.u[0] && !der.fin && !A.fait[der.u[0]] ? der.u[0] : null;
  if (!uid) {
    const reste = U.filter(u => !A.fait[u.id] && !L.some(s => s.fin && s.u.includes(u.id)));
    reste.sort((a, b) => (A.plan[a.id] || "9999") < (A.plan[b.id] || "9999") ? -1 : (A.plan[a.id] || "9999") > (A.plan[b.id] || "9999") ? 1 : U.indexOf(a) - U.indexOf(b));
    uid = (reste[0] || U[0]).id;
  }
  const u = uOf(uid), duree = der ? der.duree : 120, long = duree >= 90;
  const avant = L.filter(s => s.u.includes(uid));
  const vus = new Set(avant.flatMap(s => s.blocs.flatMap(b => b.r.map(r => r[1]))));
  const lec = u.lessons.map((l, li) => [`Leçon ${li + 1} : ${l.title}`, `/parcours/?lecon=${u.id}-${li + 1}`]).filter(r => !vus.has(r[1]));
  const prises = lec.slice(0, long ? 3 : 2), apres = lec.slice(prises.length);
  const id = id6(), idee = ideesClasse()[0], dernier = der && der.date >= t ? plusJours(der.date, 1) : t;
  const blocs = [];
  blocs.push({ k: "accroche", m: long ? 10 : 5, t: idee ? `Question flash sur une erreur fréquente de la classe : « ${idee.t} ». Ce qui est vrai : ${idee.v}` : avant.length ? `Rappel de la séance précédente : ${avant[avant.length - 1].titre}.` : `Pourquoi apprendre « ${u.title} » ? Une situation concrète pour lancer le chapitre.`, r: idee ? [[`Idée fausse : « ${idee.t} »`, `/parcours/?idee=${idee.k}`]] : [] });
  if (prises.length) {
    blocs.push({ k: "cours", m: long ? 25 : 15, t: avant.length ? "Reprise des notions, puis nouvelle notion avec l'animation. Trace écrite à partir de la carte mentale." : "Découverte avec l'animation projetée, puis trace écrite à partir de la carte mentale.", r: [u.mission ? [`Animation : ${u.title}`, u.mission] : null, [`Carte mentale : ${u.title}`, `/cartes/#${u.id}`]].filter(Boolean) });
    blocs.push({ k: "exos", m: long ? 45 : 35, t: "Leçons de l'appli en autonomie (QR codes au tableau). Aide individualisée pour ceux qui bloquent ; les plus rapides prennent la leçon suivante.", r: prises });
  } else {
    blocs.push({ k: "exos", m: long ? 30 : 25, t: "Révision de l'étape : veille de DS (les erreurs de chacun d'abord).", r: [[`Veille de DS : ${u.title}`, `/parcours/?veille=${u.id}`], [`Fiche de révision : ${u.title}`, `/fiches/#${u.id}`]] });
    blocs.push({ k: "eval", m: long ? 40 : 25, t: "Évaluation blanche sur l'étape (même sujet pour toute la classe, note sur 20).", r: [[`Évaluation blanche : ${u.title}`, `/parcours/?eval=${id}&etapes=${u.id}`]] });
  }
  if (long) blocs.push({ k: "projet", m: 30, t: "Projet en binôme : avancement, point d'étape avec chaque groupe.", r: [] });
  blocs.push({ k: "bilan", m: 5 + (long ? 5 : 0), t: "Ce qu'il faut retenir (3 phrases au tableau). Travail à faire annoncé.", r: [] });
  const s = propre({ id, date: dernier, duree, titre: u.title + (avant.length ? " (suite)" : ""), u: [uid], n: notionsDe(uid), c: contenusDe(uid), k: capsDe(contenusDe(uid)), blocs,
    afaire: apres.length ? `Faire dans GOAT NSI : ${apres.slice(0, 2).map(r => r[0]).join(" ; ")}.` : `Réviser avec la fiche de l'étape « ${u.title} ».`, fin: !apres.length && !prises.length });
  return fixK(s);
}

// ================= LISTE DES SÉANCES =================
function carte(s) {
  const u = uOf(s.u[0]), passe = !s.fait && s.date < today(), tot = s.blocs.reduce((a, b) => a + b.m, 0);
  return `<article class="sc${s.fait ? " fait" : ""}" style="--c:${u ? u.color : "var(--violet)"}" aria-label="Séance du ${jourC(s.date)} : ${esc(s.titre || "sans titre")}">
    <div class="sh"><b>${esc(s.titre || "Séance sans titre")}</b><span class="sd">${jour(s.date)}${s.h ? " · " + s.h : ""} · ${hm(s.duree)}</span>${s.fait ? '<span class="pill ok">✅ Faite</span>' : passe ? '<span class="pill re">Date passée : faite ?</span>' : ""}${s.fin ? '<span class="pill">🏁 Fin du chapitre</span>' : ""}</div>
    ${s.blocs.length ? `<ol>${s.blocs.map(b => `<li>${BLOCS[b.k]} · ${b.m} min${b.r.length ? ` · ${b.r.length} ressource${b.r.length > 1 ? "s" : ""}` : ""}</li>`).join("")}</ol>` : ""}
    ${tot && tot !== s.duree ? `<p style="margin:0;font-size:14px;font-weight:700" class="ko">Le déroulé fait ${hm(tot)} pour une séance de ${hm(s.duree)}.</p>` : ""}
    <div class="sbar"><button type="button" class="sbtn go" data-s="tab" data-id="${s.id}">▶ Projeter</button><button type="button" data-s="edit" data-id="${s.id}">✏️ Modifier</button><button type="button" data-s="fiche" data-id="${s.id}">🖨️ Fiche</button>${s.fait ? "" : `<button type="button" data-s="ann" data-id="${s.id}">📣 Message aux élèves</button>`}<button type="button" data-s="cdt" data-id="${s.id}">📋 Texte Pronote</button>${codesOk(s).length ? `<button type="button" data-s="codes" data-id="${s.id}">💾 Lien des codes</button>` : ""}${s.fait ? `<button type="button" data-s="defait" data-id="${s.id}">↩ Pas faite</button>` : `<button type="button" data-s="fait" data-id="${s.id}">✅ Faite</button>`}<button type="button" data-s="dup" data-id="${s.id}">⧉ Dupliquer</button></div></article>`;
}
function renderSeances() {
  const L = trie(loadSe()), avenir = L.filter(s => !s.fait), faites = L.filter(s => s.fait).reverse();
  const h = faites.reduce((a, s) => a + s.duree, 0), last = lire("prof-sauve", "");
  $("slist").innerHTML = (avenir.length ? `<h3 class="sgrp">À venir (${avenir.length})</h3>${avenir.map(carte).join("")}`
      : `<p style="font-weight:700;margin:8px 0">Aucune séance prévue. Touche <b>✨ Préparer la séance suivante</b> : l'appli te propose un déroulé à partir de ton avancement et des erreurs de ta classe. Tu modifies ce que tu veux.</p>`)
    + (faites.length ? `<details class="sfaites"><summary class="sgrp" style="cursor:pointer;min-height:44px;display:flex;align-items:center">Faites (${faites.length}) · ${hm(h)}</summary>${faites.map(carte).join("")}</details>` : "")
    + (L.length && (!last || (Date.now() - new Date(last + "T12:00")) / 864e5 > 30) ? `<p style="font-weight:700;margin:10px 0 0">💾 ${last ? "Dernière sauvegarde il y a plus d'un mois." : "Tes séances ne sont pas encore sauvegardées."} <button type="button" class="sbtn" id="gosauve">Sauvegarder</button></p>` : "");
  const g = $("gosauve"); if (g) g.onclick = () => { onglet("ressources"); $("bexp").focus(); };
}
$("slist").addEventListener("click", e => {
  const b = e.target.closest("[data-s]"); if (!b) return;
  const L = loadSe(), s = L.find(x => x.id === b.dataset.id); if (!s) return;
  const a = b.dataset.s;
  if (a === "edit") editer(s);
  else if (a === "tab") tableau(s);
  else if (a === "fiche") imprimer(ficheHtml(s));
  else if (a === "cdt") montrerCdt(s);
  else if (a === "ann") montrerAnnonce(s);
  else if (a === "codes") lienCodes(s).then(async l => { try { await navigator.clipboard.writeText(l); toast("Lien des codes copié ✅ À coller dans Pronote"); } catch (e) { montrerCdt(s); } });
  else if (a === "dup") { const c = fixK(propre(Object.assign({}, s, { id: id6(), date: today() > s.date ? today() : plusJours(s.date, 7), fait: false }))); editer(c, true); }
  else if (a === "fait" || a === "defait") {
    s.fait = a === "fait"; saveSe(L);
    if (s.fait && s.fin && s.u.length) { const A = AV.etat(), nv = s.u.filter(id => !A.fait[id]); if (nv.length) { nv.forEach(id => A.fait[id] = s.date); AV.save(A); AV.render(); toast(`✅ Séance faite · « ${titresU(nv).replace(/ \+ /g, " », « ")} » coché${nv.length > 1 ? "es" : ""} dans ton avancement`); } else toast("✅ Séance faite"); }
    else toast(s.fait ? "✅ Séance faite" : "Séance remise à faire");
    renderSeances(); renderProg(); const n = $("slist").querySelector(`[data-id="${s.id}"][data-s="${s.fait ? "defait" : "fait"}"]`); if (n) n.focus();
    if (s.fait) montrerCdt(s);   // séance terminée : le texte pour Pronote, prêt à copier
  }
});
$("snext").onclick = () => editer(suivante(), true);
$("snew").onclick = () => { const L = trie(loadSe()), d = L.length ? L[L.length - 1].duree : 120, bl = MODELES.cours[1].map(([k, m, t]) => ({ k, m, t, r: [] })); echelle(bl, d); editer(fixK(propre({ id: id6(), date: today(), duree: d, blocs: bl })), true); };

// ================= ÉDITEUR DE SÉANCE =================
// Une seule fenêtre qui défile, avec en bas (toujours visible) la frise du déroulé, le total et « Enregistrer ».
const BCOL = { accroche: "#f08c00", cours: "#5a2ee0", exos: "#12946a", projet: "#d6336c", eval: "#b08900", bilan: "#1c7ed6" };
const DUREES = [55, 60, 90, 120, 180];
const MODELES = {
  cours: ["📖 Cours + exos", [["accroche", 10, "Rappel de la séance précédente ou question flash."], ["cours", 35, "Nouvelle notion avec l'animation projetée, trace écrite à partir de la carte mentale."], ["exos", 45, "Leçons de l'appli en autonomie (QR codes au tableau)."], ["bilan", 10, "Ce qu'il faut retenir (3 phrases au tableau). Travail à faire annoncé."]]],
  tp: ["✍️ Sur l'appli", [["accroche", 5, "Objectif de la séance au tableau."], ["exos", 85, "Leçons de l'appli en autonomie. Aide individualisée ; les plus rapides prennent la leçon suivante."], ["bilan", 10, "Correction collective des erreurs les plus fréquentes."]]],
  eval: ["📝 Évaluation", [["accroche", 10, "Rappel des consignes et questions de dernière minute."], ["eval", 80, "Évaluation sur l'étape."], ["bilan", 10, "Premiers retours, correction d'un exercice."]]],
  projet: ["🛠️ Projet", [["accroche", 5, "Objectif de la séance pour chaque groupe."], ["projet", 85, "Projet en binôme : point d'étape avec chaque groupe."], ["bilan", 10, "Chaque groupe dit où il en est et ce qu'il fait la prochaine fois."]]]
};
document.body.insertAdjacentHTML("beforeend", `<dialog class="ed" id="sed" aria-labelledby="sedt"><div class="sedh"><h2 id="sedt">Séance</h2><button type="button" id="fx" aria-label="Fermer l'éditeur">✕</button></div><div id="sedb"></div><div class="sfoot" id="sedf"></div></dialog>
<dialog class="ed" id="cdtd" aria-labelledby="cdtt"><h2 id="cdtt">📋 Pronote</h2><p id="cdta" style="margin:0 0 6px;font-weight:700"></p><label for="cdtx" class="sr">Texte à copier</label><textarea id="cdtx" style="width:100%;min-height:260px;font:600 15px/1.45 Nunito,sans-serif;padding:10px;border-radius:12px;border:2px solid var(--line);background:var(--panel);color:var(--ink)"></textarea><div class="sbar" style="justify-content:flex-end"><button type="button" id="cdtx2">Fermer</button><button type="button" class="go" id="cdtc">Copier</button></div></dialog>`);
let D = null, D0 = "", neuve = false, tout = false, modOuv = false, OUV = new Set();
const somme = () => D.blocs.reduce((a, b) => a + nb(b.m, 600), 0);
// remet les minutes des phases à l'échelle d'une durée (par pas de 5 min, le reste sur la plus longue phase)
function echelle(blocs, duree) {
  const t = blocs.reduce((a, b) => a + b.m, 0); if (!blocs.length || duree <= 0) return;
  blocs.forEach(b => b.m = t ? Math.max(5, Math.round(b.m * duree / t / 5) * 5) : Math.max(5, Math.round(duree / blocs.length / 5) * 5));
  const r = duree - blocs.reduce((a, b) => a + b.m, 0), g = blocs.reduce((a, b) => b.m > a.m ? b : a, blocs[0]);
  g.m = Math.max(0, g.m + r);
}
function editer(s, nouvelle) {
  D = JSON.parse(JSON.stringify(s)); D0 = JSON.stringify(D); neuve = !!nouvelle; tout = false; modOuv = false; OUV = new Set();
  $("sedt").textContent = nouvelle ? "Nouvelle séance" : "Modifier la séance";
  formulaire(); $("sed").showModal(); $("sed").scrollTop = 0;
}
function quitter() { if (JSON.stringify(D) !== D0 && !confirm("Fermer sans enregistrer ? Tes changements seront perdus.")) return; $("sed").close(); }
$("fx").onclick = quitter;
$("sed").addEventListener("cancel", e => { e.preventDefault(); quitter(); });
$("sed").addEventListener("keydown", e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); enregistrer(); } });
function optUnites(pris) {
  return `<option value="">${pris.length ? "+ Ajouter une autre étape…" : "Choisir une étape…"}</option>` + TH.map(t => { const L = t.units.map(uOf).filter(u => u && !pris.includes(u.id)); return L.length ? `<optgroup label="${esc(t.t)}">${L.map(u => `<option value="${u.id}">Étape ${U.indexOf(u) + 1} · ${esc(u.title)}</option>`).join("")}</optgroup>` : ""; }).join("");
}
function chipsDuree() {
  return DUREES.map(m => `<button type="button" class="chip" data-dur="${m}" aria-pressed="${D.duree === m}">${hm(m)}</button>`).join("");
}
function formulaire() {
  $("sedb").innerHTML = `
    <section class="ez" aria-labelledby="fq"><h3 class="sgrp" id="fq"><span class="no" aria-hidden="true">1</span>Quand ?</h3>
    <div class="sf"><label>Date<input type="date" id="fdate" value="${D.date}" required></label>
    <label>Heure<input type="time" id="fh" value="${D.h}"></label></div>
    <div class="dur" role="group" aria-labelledby="fdl"><span id="fdl" class="lab">Durée</span><span id="fdc">${chipsDuree()}</span><label class="autre"><span class="sr">Durée en minutes</span><input type="number" id="fdur" min="15" max="600" step="5" value="${D.duree}" inputmode="numeric"> min</label></div></section>
    <section class="ez" aria-labelledby="fqq"><h3 class="sgrp" id="fqq"><span class="no" aria-hidden="true">2</span>Quoi ?</h3>
    <div class="sf"><div class="w etp" role="group" aria-labelledby="ful"><span class="lab" id="ful">Étapes du parcours travaillées</span><div id="fu" class="ucs"></div><label><span class="sr">Ajouter une étape</span><select id="funit"></select></label></div>
    <label class="w">Titre<input id="ftit" maxlength="120" value="${esc(D.titre)}" placeholder="ex. Les listes (suite)"></label></div>
    <div class="comp notions"><h4 id="fnol">🎯 Notions travaillées</h4><p class="aide">Cochées toutes seules d'après les étapes choisies. Décoche ce que tu n'as pas fait pendant la séance.</p><div id="fno" role="group" aria-labelledby="fnol"></div></div>
    <div class="comp"><h4 id="fbol">📘 Programme officiel couvert</h4><p class="aide">Les lignes du programme officiel (BO) que touche la séance. Elles servent à la page « Couverture du programme » et au dossier d'inspection.</p><div id="fres"></div>
    <details id="fmod"${modOuv ? " open" : ""}><summary>✏️ Modifier la liste (facultatif)</summary><p class="aide">Décoche ce qui n'est pas travaillé, ou ajoute un autre contenu du programme.</p><div class="bo" id="fbo" role="group" aria-labelledby="fbol"></div></details></div></section>
    <section class="ez" aria-labelledby="fqd"><h3 class="sgrp" id="fqd"><span class="no" aria-hidden="true">3</span>Déroulé</h3>
    <div class="mods" role="group" aria-labelledby="fml"><span id="fml" class="lab">Partir d'un modèle :</span>${Object.entries(MODELES).map(([k, [t]]) => `<button type="button" class="chip" data-mod="${k}">${t}</button>`).join("")}</div>
    <div id="fblk"></div>
    <div class="adds" role="group" aria-labelledby="fal"><span id="fal" class="lab">+ Ajouter une phase :</span>${Object.entries(BLOCS).map(([k, t]) => `<button type="button" class="chip" data-add="${k}" style="--bc:${BCOL[k]}">${t}</button>`).join("")}</div></section>
    <section class="ez" aria-labelledby="fqc"><h3 class="sgrp" id="fqc"><span class="no" aria-hidden="true">4</span>Codes faits en classe</h3>
    <p class="aide">Colle ici les programmes écrits pendant la séance. Les élèves les retrouvent dans « Codes du cours » grâce au lien ajouté au cahier de textes.</p>
    <div id="fcodes"></div><div class="sbar"><button type="button" id="fcadd">+ Ajouter un code</button></div></section>
    <section class="ez" aria-labelledby="fqa"><h3 class="sgrp" id="fqa"><span class="no" aria-hidden="true">5</span>Après la séance</h3>
    <div class="sf"><label class="w">Travail à faire<textarea id="faf" maxlength="1500">${esc(D.afaire)}</textarea></label>
    <label class="w chk"><input type="checkbox" id="ffin"${D.fin ? " checked" : ""}> Le chapitre est terminé à la fin de cette séance</label></div>
    ${neuve ? "" : `<div class="sbar" style="margin-top:14px"><button type="button" id="fdel">🗑 Supprimer la séance</button></div>`}</section>`;
  $("sedf").innerHTML = `<div class="tl" id="ftl" aria-hidden="true"></div><div class="fr"><p class="tot" id="ftot" role="status"></p><button type="button" class="sbtn" id="fadj" hidden>Ajuster</button></div>
    <div class="sbar fr2"><button type="button" id="fann">Annuler</button><button type="button" class="go" id="fok">Enregistrer</button></div>`;
  formU(); formNo(); formBo(); formBlocs(); formCodes();
  $("fcadd").onclick = () => { D.codes.push(["", ""]); formCodes(); const z = $("fcodes").querySelectorAll("input"); z[z.length - 1].focus(); };
  $("fdate").onchange = e => D.date = e.target.value;
  $("fh").onchange = e => D.h = e.target.value;
  const duree = m => { const avant = D.duree; if (somme() === avant && m > 0) echelle(D.blocs, m); D.duree = m; $("fdc").innerHTML = chipsDuree(); formBlocs(); };
  $("fdur").onchange = e => duree(nb(e.target.value, 600));
  $("fdc").onclick = e => { const b = e.target.closest("[data-dur]"); if (!b) return; duree(+b.dataset.dur); $("fdur").value = D.duree; $("fdc").querySelector(`[data-dur="${D.duree}"]`).focus(); };
  $("ftit").oninput = e => D.titre = e.target.value;
  $("faf").oninput = e => D.afaire = e.target.value;
  $("ffin").onchange = e => D.fin = e.target.checked;
  $("funit").onchange = e => { if (e.target.value) { setUnits([...D.u, e.target.value]); $("funit").focus(); } };
  $("fu").onclick = e => { const b = e.target.closest("[data-ux]"); if (!b) return; setUnits(D.u.filter(x => x !== b.dataset.ux)); $("funit").focus(); };
  $("fno").onchange = e => { const id = e.target.dataset.no; if (!id) return; D.n = e.target.checked ? [...new Set([...D.n, id])] : D.n.filter(x => x !== id); formNo(); const n = $("fno").querySelector(`[data-no="${id}"]`); if (n) n.focus(); };
  $("fno").onclick = e => { const b = e.target.closest("[data-nall]"); if (!b) return; const ids = notionsDe(b.dataset.nall), tous = ids.every(x => D.n.includes(x));
    D.n = tous ? D.n.filter(x => !ids.includes(x)) : [...new Set([...D.n, ...ids])]; formNo(); $("fno").querySelector(`[data-nall="${b.dataset.nall}"]`).focus(); };
  document.querySelector("#sedb .mods").onclick = e => {
    const b = e.target.closest("[data-mod]"); if (!b) return;
    if (D.blocs.some(x => x.t.trim() || x.r.length) && !confirm("Remplacer le déroulé actuel par ce modèle ?")) return;
    D.blocs = MODELES[b.dataset.mod][1].map(([k, m, t]) => ({ k, m, t, r: [] })); echelle(D.blocs, D.duree); OUV = new Set(); formBlocs();
    toast(`Modèle « ${b.textContent.replace(/^[^\p{L}\d]+\s*/u, "")} » appliqué`);
  };
  document.querySelector("#sedb .adds").onclick = e => {
    const b = e.target.closest("[data-add]"); if (!b) return;
    const reste = D.duree - somme(), n = { k: b.dataset.add, m: reste > 0 ? Math.min(reste, 60) : 10, t: "", r: [] };
    D.blocs.push(n); OUV.add(n); formBlocs();
    const z = $("fblk").querySelectorAll("textarea[data-f=t]"); z[z.length - 1].focus();
  };
  $("fadj").onclick = () => { echelle(D.blocs, D.duree); formBlocs(); toast("Déroulé ajusté à la durée de la séance"); $("fok").focus(); };
  $("fann").onclick = quitter;
  if ($("fdel")) $("fdel").onclick = () => { if (!confirm("Supprimer cette séance ?")) return; saveSe(loadSe().filter(x => x.id !== D.id)); $("sed").close(); renderSeances(); renderProg(); toast("Séance supprimée"); };
  $("fok").onclick = enregistrer;
}
// changer les étapes : leurs notions et les lignes du programme suivent ; les choix faits à la main sur les autres étapes restent
function setUnits(nu) {
  const avant = D.u, auto = titresU(avant), add = nu.filter(x => !avant.includes(x)), rm = avant.filter(x => !nu.includes(x));
  D.u = nu;
  D.n = [...D.n.filter(id => nu.includes(uDe(id))), ...add.flatMap(notionsDe)];
  const garde = new Set(nu.flatMap(contenusDe)), rmC = new Set(rm.flatMap(contenusDe).filter(i => !garde.has(i)));
  D.c = D.c.filter(i => !rmC.has(i)); D.k = D.k.filter(id => !rmC.has(+id.split(".")[0]));
  const addC = [...new Set(add.flatMap(contenusDe))].filter(i => !D.c.includes(i));
  D.c = [...D.c, ...addC]; D.k = [...new Set([...D.k, ...capsDe(addC)])];
  if (!D.titre.trim()) D.titre = titresU(nu);
  else if (auto && D.titre.startsWith(auto)) D.titre = titresU(nu) + D.titre.slice(auto.length);
  $("ftit").value = D.titre;
  formU(); formNo(); formBo(); formBlocs();
}
function formU() {
  $("fu").innerHTML = D.u.map(id => { const u = uOf(id); return `<span class="uc" style="--c:${u.color}">Étape ${U.indexOf(u) + 1} · ${esc(u.title)}<button type="button" data-ux="${id}" aria-label="Retirer l'étape ${esc(u.title)}">✕</button></span>`; }).join("");
  $("funit").innerHTML = optUnites(D.u); $("funit").disabled = D.u.length >= 6;
}
function formNo() {
  $("fno").innerHTML = D.u.length ? D.u.map(id => { const u = uOf(id), ids = notionsDe(id), on = ids.filter(x => D.n.includes(x)).length;
    return `<div class="ng"><p class="ngt"><b>Étape ${U.indexOf(u) + 1} · ${esc(u.title)}</b> <span class="nc">${on} / ${ids.length}</span></p>${ids.map(x => `<label><input type="checkbox" data-no="${x}"${D.n.includes(x) ? " checked" : ""}><span>${esc(notTxt(x))}</span></label>`).join("")}
      ${ids.length ? `<button type="button" class="sbtn plus" data-nall="${id}">${on === ids.length ? "Tout décocher" : "Tout cocher"}</button>` : ""}</div>`; }).join("")
    : `<p class="vide">Choisis une étape ci-dessus : ses notions se cochent toutes seules.</p>`;
}
function enregistrer() {
  if (!DATE.test(D.date)) { $("fdate").focus(); toast("Indique la date de la séance."); return; }
  const s = fixK(propre(D)), L = loadSe(), i = L.findIndex(x => x.id === s.id);
  if (i >= 0) L[i] = s; else L.push(s);
  saveSe(L); D0 = JSON.stringify(D); $("sed").close(); renderSeances(); renderProg(); toast("Séance enregistrée ✅");
  const n = $("slist").querySelector(`[data-id="${s.id}"][data-s="edit"]`); if (n) n.focus();
  if (i < 0 && !s.fait) montrerAnnonce(s);   // nouvelle séance : le message aux élèves, prêt à envoyer
}
function resume() {
  const tu = titresU(D.u), cs = D.c.filter(i => D.k.some(id => id.startsWith(i + ".")));
  $("fres").innerHTML = !cs.length
    ? `<p class="vide">${tu ? "Aucune ligne du programme officiel retenue pour cette séance. Ouvre « Modifier la liste » pour en ajouter." : "Choisis une étape du parcours ci-dessus : les lignes du programme officiel se remplissent toutes seules."}</p>`
    : (tu ? `<p class="auto">Remplies automatiquement d'après ${D.u.length > 1 ? "les étapes" : "l'étape"} « ${esc(tu).replace(/ \+ /g, " », « ")} ».</p>` : "")
      + cs.map(i => `<div class="rc"><b>${esc(P[i].c)}</b><ul>${D.k.filter(id => id.startsWith(i + ".")).map(id => `<li>${esc(capTxt(id))}</li>`).join("")}</ul></div>`).join("");
}
function formCodes() {
  $("fcodes").innerHTML = D.codes.map((x, i) => `<div class="cod" data-c="${i}"><div class="r1"><label class="w">Code ${i + 1} : titre<input data-cf="0" maxlength="120" value="${esc(x[0])}" placeholder="ex. Moyenne pondérée"></label><button type="button" data-cx="${i}" aria-label="Retirer le code ${i + 1}">✕</button></div>
    <label>Programme Python<textarea data-cf="1" maxlength="8000" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" placeholder="def moyenne(liste):&#10;    ...">${esc(x[1])}</textarea></label></div>`).join("")
    || `<p class="aide" style="margin:0">Aucun code pour cette séance.</p>`;
}
function formBo() {
  resume();
  $("fmod").ontoggle = () => modOuv = $("fmod").open;
  const uid = D.u.length, inU = i => D.u.some(id => P[i].u.includes(id)), ths = D.u.map(thOf).filter(Boolean).map(t => t.id);
  const ordre = P.map((x, i) => i).sort((a, b) => (uid ? (inU(b) - inU(a)) || (ths.includes(P[b].th) - ths.includes(P[a].th)) : 0) || a - b);
  const vis = i => tout || !uid || D.c.includes(i) || inU(i), cache = ordre.filter(i => !vis(i)).length;
  $("fbo").innerHTML = ordre.filter(vis).map(i => `<label><input type="checkbox" value="${i}"${D.c.includes(i) ? " checked" : ""}><span><b>${esc(P[i].c)}</b>${uid && inU(i) ? ` <span class="et">${uid > 1 ? "dans ces étapes" : "dans cette étape"}</span>` : ""}</span></label>`
    + (D.c.includes(i) ? `<div class="caps" role="group" aria-label="Capacités attendues : ${esc(P[i].c)}">${(P[i].k || []).map((t, j) => `<label><input type="checkbox" data-cap="${i}.${j}"${D.k.includes(`${i}.${j}`) ? " checked" : ""}><span>${esc(t)}</span></label>`).join("")}</div>` : "")).join("")
    + (uid && (cache || tout) ? `<button type="button" class="sbtn plus" id="ftout" aria-expanded="${tout}">${tout ? "Masquer les autres contenus" : `+ Autres contenus du programme (${cache})`}</button>` : "");
  const bt = $("ftout"); if (bt) bt.onclick = () => { tout = !tout; formBo(); $("ftout").focus(); };
  $("fbo").onchange = e => {
    const el = e.target;
    if (el.dataset.cap) { D.k = el.checked ? [...new Set([...D.k, el.dataset.cap])] : D.k.filter(x => x !== el.dataset.cap); resume(); return; }
    const i = +el.value, ks = capsDe([i]);
    if (el.checked) { D.c = [...new Set([...D.c, i])]; D.k = [...new Set([...D.k, ...ks])]; } else { D.c = D.c.filter(x => x !== i); D.k = D.k.filter(x => !ks.includes(x)); }
    formBo(); const n = $("fbo").querySelector(`input[value="${i}"]`); if (n) n.focus();
  };
}
function total() {
  const t = somme(), ok = t === D.duree;
  $("ftot").innerHTML = `<b>${hm(t)}</b> sur ${hm(D.duree)}${ok ? " ✅" : ` · ${t < D.duree ? "il reste " + hm(D.duree - t) : "dépasse de " + hm(t - D.duree)}`}`;
  $("ftot").className = "tot" + (ok ? "" : " ko");
  $("fadj").hidden = ok || !D.blocs.length;
  const base = Math.max(t, D.duree) || 1;
  $("ftl").innerHTML = D.blocs.map(b => `<span style="flex:${nb(b.m, 600)} 1 0;background:${BCOL[b.k]}"></span>`).join("") + (t < D.duree ? `<span class="vide" style="flex:${D.duree - t} 1 0"></span>` : "");
  $("ftl").style.setProperty("--trop", t > D.duree ? (D.duree / base * 100) + "%" : "");
  $("ftl").classList.toggle("trop", t > D.duree);
}
function formBlocs() {
  const R = ressources(D);
  $("fblk").innerHTML = D.blocs.map((b, i) => { const on = OUV.has(b); return `<div class="blk${on ? " on" : ""}" data-i="${i}" style="--bc:${BCOL[b.k]}">
    <div class="r1"><span class="ty">${BLOCS[b.k]}<span class="sr"> · phase ${i + 1}</span></span>
    <span class="mn" role="group" aria-label="Durée de la phase ${i + 1}"><button type="button" data-a="m-" aria-label="5 minutes de moins">−</button><label><span class="sr">Minutes</span><input type="number" data-f="m" min="0" max="600" step="5" value="${b.m}" inputmode="numeric"></label><span class="u" aria-hidden="true">min</span><button type="button" data-a="m+" aria-label="5 minutes de plus">+</button></span>
    <button type="button" class="tog" data-a="tog" aria-expanded="${on}" aria-controls="bd${i}" aria-label="Détails de la phase ${i + 1}">${on ? "▴" : "▾"}</button></div>
    ${on ? `<div class="bd" id="bd${i}"><label>Type de phase<select data-f="k">${Object.entries(BLOCS).map(([k, t]) => `<option value="${k}"${k === b.k ? " selected" : ""}>${t}</option>`).join("")}</select></label><label>Activité, consigne<textarea data-f="t" maxlength="1500">${esc(b.t)}</textarea></label>
    <div class="res">${b.r.map((r, j) => `<span>${esc(r[0])}<button type="button" data-a="rr" data-j="${j}" aria-label="Retirer ${esc(r[0])}">✕</button></span>`).join("")}
    <select data-a="add" aria-label="Ajouter une ressource de l'appli à la phase ${i + 1}"><option value="">+ Ressource de l'appli (QR au tableau)…</option>${R.filter(r => !b.r.some(x => x[1] === r[1])).map(r => `<option value="${esc(r[1])}">${esc(r[0])}</option>`).join("")}</select></div>
    <div class="mv"><button type="button" data-a="up" aria-label="Monter la phase ${i + 1}"${i ? "" : " disabled"}>↑ Monter</button><button type="button" data-a="down" aria-label="Descendre la phase ${i + 1}"${i < D.blocs.length - 1 ? "" : " disabled"}>↓ Descendre</button><button type="button" data-a="rm" aria-label="Supprimer la phase ${i + 1}">✕ Supprimer</button></div></div>`
    : `<p class="pv" data-a="tog">${b.t ? esc(b.t) : '<i>Pas encore de consigne</i>'}${b.r.length ? ` <span class="nr">· ${b.r.length} ressource${b.r.length > 1 ? "s" : ""}</span>` : ""}</p>`}</div>`; }).join("")
    || `<p style="font-weight:700;margin:0 0 8px">Aucune phase : pars d'un modèle ou ajoute la première ci-dessous.</p>`;
  total();
}
$("sedb").addEventListener("input", e => { const el = e.target, c = el.closest(".cod"); if (c && el.dataset.cf) D.codes[+c.dataset.c][+el.dataset.cf] = el.value; });
$("sedb").addEventListener("click", e => { const b = e.target.closest("[data-cx]"); if (!b) return; const i = +b.dataset.cx; if ((D.codes[i][1] || "").trim() && !confirm("Retirer ce code ?")) return; D.codes.splice(i, 1); formCodes(); $("fcadd").focus(); });
$("sedb").addEventListener("input", e => { const el = e.target, blk = el.closest(".blk"); if (!blk || !el.dataset.f) return; const b = D.blocs[+blk.dataset.i]; if (el.dataset.f === "m") { b.m = nb(el.value, 600); total(); } else if (el.dataset.f === "t") b.t = el.value; });
$("sedb").addEventListener("change", e => {
  const el = e.target, blk = el.closest(".blk"); if (!blk) return; const i = +blk.dataset.i, b = D.blocs[i];
  if (el.dataset.f === "k") { b.k = el.value; formBlocs(); $("fblk").querySelector(`[data-i="${i}"] select[data-f=k]`).focus(); }
  if (el.dataset.a === "add" && el.value) { const r = ressources(D).find(x => x[1] === el.value); if (r) b.r.push(r); formBlocs(); const s = $("fblk").querySelector(`[data-i="${i}"] select[data-a=add]`); if (s) s.focus(); }
});
$("sedb").addEventListener("click", e => {
  const el = e.target.closest("[data-a]"); if (!el || el.tagName === "SELECT") return; const blk = el.closest(".blk"); if (!blk) return; const i = +blk.dataset.i, b = D.blocs[i];
  const a = el.dataset.a; let f = null;
  if (a === "m-" || a === "m+") { b.m = nb(b.m + (a === "m+" ? 5 : -5), 600); blk.querySelector("input[data-f=m]").value = b.m; total(); return; }
  if (a === "tog") { if (OUV.has(b)) OUV.delete(b); else OUV.add(b); f = `[data-i="${i}"] .tog`; }
  else if (a === "rm") { D.blocs.splice(i, 1); OUV.delete(b); f = `[data-i="${Math.max(0, i - 1)}"] .tog`; }
  else if (a === "up" && i) { [D.blocs[i - 1], D.blocs[i]] = [D.blocs[i], D.blocs[i - 1]]; f = `[data-i="${i - 1}"] [data-a=up]`; }
  else if (a === "down" && i < D.blocs.length - 1) { [D.blocs[i + 1], D.blocs[i]] = [D.blocs[i], D.blocs[i + 1]]; f = `[data-i="${i + 1}"] [data-a=down]`; }
  else if (a === "rr") { b.r.splice(+el.dataset.j, 1); f = `[data-i="${i}"] select[data-a=add]`; }
  else return;
  formBlocs(); let n = f && $("fblk").querySelector(f); if (n && n.disabled) n = $("fblk").querySelector(`[data-i="${i - (a === "up" ? 1 : -1)}"] .tog`);
  (n || document.querySelector("#sedb .adds .chip")).focus();
});

// ================= CAHIER DE TEXTES =================
const sansIco = t => t.replace(/^[^\p{L}\d]+\s*/u, "");
const ph = (s, k) => s.blocs.filter(b => b.k === k);
// 📣 AVANT : ce qui sera fait au prochain cours et ce qu'il faut regarder avant (message aux élèves)
function annonce(s) {
  const L = trie(loadSe()).filter(x => x.id !== s.id && (x.date + x.h) < (s.date + s.h)), prec = L[L.length - 1];
  const us = s.u.map(uOf).filter(Boolean), nn = notionsOrd(s), ev = ph(s, "eval"), pj = ph(s, "projet");
  const l = [`📣 NSI · Prochain cours : ${jour(s.date).toLowerCase()}${s.h ? " à " + s.h : ""}`, s.titre || titresU(s.u) || "Séance", ""];
  if (ev.length) l.push(`⚠️ Évaluation pendant ce cours${ev[0].t ? " : " + ev[0].t : ""}.`, "");
  if (nn.length) l.push("Au programme :", ...nn.map(id => "- " + notTxt(id)), "");
  else if (s.blocs.some(b => b.t)) l.push("Au programme :", ...s.blocs.filter(b => b.t).map(b => `- ${sansIco(BLOCS[b.k])} : ${b.t}`), "");
  if (pj.length) l.push("🛠️ Temps de projet en binôme : venez avec votre projet à jour.", "");
  const av = [];
  us.forEach(u => {
    const deja = L.some(x => x.u.includes(u.id));
    if (ev.length || deja) av.push(`Fiche de révision « ${u.title} » : ${BASE}/fiches/#${u.id}`);
    if (!deja && u.mission) av.push(`Animation « ${u.title} » (découverte, 10 min) : ${BASE}${u.mission}`);
    av.push(`Carte mentale « ${u.title} » : ${BASE}/cartes/#${u.id}`);
    if (ev.length) av.push(`Veille de DS « ${u.title} » (tes erreurs d'abord) : ${BASE}/parcours/?veille=${u.id}`);
    else if (!deja) av.push(`Première leçon « ${u.lessons[0].title} » dans GOAT NSI : ${BASE}/parcours/?lecon=${u.id}-1`);
  });
  if (av.length) l.push("👀 À regarder avant le cours :", ...av.map(x => "- " + x), "");
  if (prec && prec.afaire.trim()) l.push("✍️ À faire pour ce cours : " + prec.afaire.trim(), "");
  l.push("Des questions ? Posez-les au début du cours.");
  return l.join("\n");
}
// 📋 APRÈS : contenu de la séance du jour, pour Pronote (cahier de textes)
function cdt(s, lien) {
  const nn = notionsOrd(s), l = [`${jour(s.date)}${s.h ? " à " + s.h : ""} · NSI`, s.titre || titresU(s.u) || "Séance", ""];
  if (s.blocs.length) l.push("Ce que nous avons fait :", ...s.blocs.map(b => `- ${sansIco(BLOCS[b.k])}${b.t ? " : " + b.t : ""}`), "");
  if (nn.length) l.push("Notions vues :", ...nn.map(id => "- " + notTxt(id)), "");
  const liens = [...new Map(s.blocs.flatMap(b => b.r).map(r => [r[1], r])).values()];
  s.u.map(uOf).filter(Boolean).forEach(u => { const f = [`Fiche de révision : ${u.title}`, `/fiches/#${u.id}`]; if (!liens.some(r => r[1] === f[1])) liens.push(f); });
  if (liens.length) l.push("Pour revoir (GOAT NSI) :", ...liens.map(r => `- ${r[0]} : ${BASE}${r[1]}`), "");
  if (lien) l.push(`Codes du cours (${codesOk(s).length} programme${codesOk(s).length > 1 ? "s" : ""} à relire et tester) : ${lien}`, "");
  if (s.afaire.trim()) l.push("Travail à faire : " + s.afaire.trim(), "");
  if (s.c.length) l.push("Programme officiel : " + s.c.map(i => P[i].c).join(" ; ") + ".");
  return l.join("\n").trim();
}
const codesOk = s => (s.codes || []).filter(x => x[1].trim());
// lien vers /codes/ qui contient lui-même les programmes de la séance (aucun serveur)
async function lienCodes(s) { return BASE + "/codes/#s=" + await GOAT_CODES_LIEN.encode({ d: s.date, t: s.titre || "Séance", p: codesOk(s).map((x, i) => [x[0].trim() || `Programme ${i + 1}`, x[1]]) }); }
function montrerTexte(t, aide, v) { $("cdtt").textContent = t; $("cdta").textContent = aide; $("cdtx").value = v; $("cdtd").showModal(); }
async function montrerCdt(s) { montrerTexte("📋 Pronote : contenu de la séance", "À coller dans Pronote, cahier de textes, contenu de la séance du jour. Modifie-le si besoin avant de copier.", cdt(s, codesOk(s).length && window.GOAT_CODES_LIEN ? await lienCodes(s) : "")); }
function montrerAnnonce(s) { montrerTexte("📣 Message aux élèves", "À envoyer avant le cours (Pronote : travail à faire pour la séance, ou messagerie). Modifie-le si besoin avant de copier.", annonce(s)); }
$("cdtx2").onclick = () => $("cdtd").close();
$("cdtc").onclick = async () => { try { await navigator.clipboard.writeText($("cdtx").value); toast("Texte copié ✅"); } catch (e) { $("cdtx").select(); toast("Sélectionne le texte et copie-le."); } };

// ================= MODE TABLEAU (vidéoprojecteur) =================
let T = null;
function dessineQR(cv, url) {
  const qr = qrcode(0, "M"); qr.addData(url); qr.make();
  const n = qr.getModuleCount(), g = cv.getContext("2d"), cell = Math.floor(cv.width / (n + 8)), off = Math.floor((cv.width - cell * n) / 2);
  g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); g.fillStyle = "#22124f";
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (qr.isDark(r, k)) g.fillRect(off + k * cell, off + r * cell, cell, cell);
}
const mmss = x => `${x < 0 ? "-" : ""}${Math.floor(Math.abs(x) / 60)}:${String(Math.abs(x) % 60).padStart(2, "0")}`;
function tableau(s) {
  if (!s.blocs.length) { toast("Ajoute d'abord des phases à la séance."); return; }
  T = { s, i: 0, reste: s.blocs[0].m * 60, run: false, h: 0, retour: document.activeElement };
  const d = document.createElement("div"); d.id = "tableau"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", "Mode tableau : " + (s.titre || "séance"));
  document.body.append(d); document.body.style.overflow = "hidden";
  try { if (d.requestFullscreen) d.requestFullscreen().catch(() => {}); } catch (e) {}
  phase(0);
}
function phase(i) {
  const s = T.s, b = s.blocs[i]; T.i = i; T.reste = b.m * 60; T.run = false; clearInterval(T.h);
  const d = $("tableau");
  d.innerHTML = `<div class="tt"><h2>${esc(s.titre || "Séance")}</h2><button type="button" id="tprev" aria-label="Phase précédente"${i ? "" : " disabled"}>◀</button><button type="button" class="go" id="tgo">▶ Démarrer</button><button type="button" id="tnext" aria-label="Phase suivante"${i < s.blocs.length - 1 ? "" : " disabled"}>▶▶</button><button type="button" id="tx">✕ Fermer</button></div>
    <div class="ph" aria-hidden="true">${s.blocs.map((x, j) => `<span class="${j === i ? "on" : ""}">${BLOCS[x.k]} · ${x.m}′</span>`).join("")}</div>
    <p style="margin:0;font:800 22px Nunito,sans-serif">${BLOCS[b.k]} · phase ${i + 1} sur ${s.blocs.length}</p>
    <div class="chrono" id="tch" role="timer" aria-live="off">${mmss(T.reste)}</div>
    ${b.t ? `<p class="cons">${esc(b.t)}</p>` : ""}
    ${b.r.length ? `<div class="qrs">${b.r.map((r, j) => `<figure><canvas width="480" height="480" data-q="${j}" role="img" aria-label="QR code : ${esc(r[0])}"></canvas><figcaption>${esc(r[0])}<small>${esc(BASE + r[1])}</small></figcaption></figure>`).join("")}</div>` : ""}`;
  d.querySelectorAll("canvas[data-q]").forEach(cv => dessineQR(cv, BASE + b.r[+cv.dataset.q][1]));
  $("tprev").onclick = () => phase(T.i - 1); $("tnext").onclick = () => phase(T.i + 1);
  $("tgo").onclick = marche; $("tx").onclick = fermerTableau;
  $("tgo").focus();
}
function marche() {
  T.run = !T.run; $("tgo").textContent = T.run ? "⏸ Pause" : "▶ Reprendre"; clearInterval(T.h);
  if (T.run) T.h = setInterval(() => { T.reste--; const c = $("tch"); if (!c) return clearInterval(T.h); c.textContent = mmss(T.reste); c.classList.toggle("fin", T.reste <= 0); }, 1000);
}
function fermerTableau() {
  if (!T) return; clearInterval(T.h); const r = T.retour; T = null;
  try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
  $("tableau").remove(); document.body.style.overflow = ""; if (r && r.focus) r.focus();
}
document.addEventListener("keydown", e => {
  if (!T) return;
  if (e.key === "Escape") { e.preventDefault(); fermerTableau(); }
  else if (e.key === "ArrowRight" && T.i < T.s.blocs.length - 1) phase(T.i + 1);
  else if (e.key === "ArrowLeft" && T.i) phase(T.i - 1);
  else if (e.key === "Tab") { const f = [...$("tableau").querySelectorAll("button:not([disabled])")]; const k = f.indexOf(document.activeElement); if (e.shiftKey && k <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && k === f.length - 1) { e.preventDefault(); f[0].focus(); } }
});
document.addEventListener("fullscreenchange", () => { if (T && !document.fullscreenElement && $("tableau")) {/* on reste dans le mode tableau, en fenêtre */} });

// ================= IMPRESSION =================
function imprimer(html) { $("printz").innerHTML = html; document.body.classList.add("pz"); print(); document.body.classList.remove("pz"); }
const ident = () => Object.assign({ nom: "", etab: "", cl: "" }, lire(IKEY, {}));
function ficheHtml(s) {
  const I = ident(), tu = titresU(s.u), nn = notionsOrd(s);
  return `<h1>${esc(s.titre || "Séance")}</h1><p class="meta">${esc([I.nom, I.etab, I.cl].filter(Boolean).join(" · "))}${I.nom || I.etab || I.cl ? "<br>" : ""}NSI Première · ${jour(s.date)}${s.h ? " à " + s.h : ""} · durée ${hm(s.duree)}${tu ? ` · étape${s.u.length > 1 ? "s" : ""} « ${esc(tu).replace(/ \+ /g, " », « ")} »` : ""}</p>`
    + (nn.length ? `<h2>Notions travaillées</h2><ul>${nn.map(id => `<li>${esc(notTxt(id))}</li>`).join("")}</ul>` : "")
    + (s.c.length ? `<h2>Programme officiel</h2><table><thead><tr><th>Contenu</th><th>Capacités attendues travaillées</th></tr></thead><tbody>${s.c.map(i => `<tr><td>${esc(P[i].c)}</td><td>${s.k.filter(id => id.startsWith(i + ".")).map(id => esc(capTxt(id))).join("<br>") || "–"}</td></tr>`).join("")}</tbody></table>` : "")
    + `<h2>Déroulé</h2><table><thead><tr><th>Durée</th><th>Phase</th><th>Activité</th><th>Ressources</th></tr></thead><tbody>${s.blocs.map(b => `<tr><td>${b.m} min</td><td>${BLOCS[b.k].replace(/^[^\p{L}\d]+\s*/u, "")}</td><td>${esc(b.t)}</td><td>${b.r.map(r => `${esc(r[0])}<br><small>${esc(BASE + r[1])}</small>`).join("<br>")}</td></tr>`).join("")}</tbody></table>`
    + (s.afaire.trim() ? `<h2>Travail à faire</h2><p>${esc(s.afaire)}</p>` : "")
    + `<h2>Bilan de la séance (après coup)</h2><p style="min-height:3cm;border:1px solid #888;border-radius:6px"></p>`;
}

// ================= DOSSIER D'INSPECTION =================
function statut(i, A, L) {
  const x = P[i], F = L.filter(s => s.fait && s.c.includes(i)), Pv = L.filter(s => !s.fait && s.c.includes(i));
  const faits = x.u.filter(id => A.fait[id]), dates = F.map(s => s.date).sort();
  if (x.u.length && faits.length === x.u.length) return { k: "ok", t: "✅ Traité", d: [...faits.map(id => A.fait[id]), ...dates].sort().pop(), F };
  if (F.length || faits.length) return { k: "cours", t: "🟡 Commencé", d: dates[dates.length - 1] || faits.map(id => A.fait[id]).sort().pop(), F };
  const prevu = x.u.map(id => A.plan[id]).filter(Boolean).sort()[0];
  if (Pv.length) return { k: "prevu", t: "🗓️ Séance prévue", d: Pv.map(s => s.date).sort()[0], F };
  return { k: "avenir", t: "À venir", d: prevu, F };
}
function capStatut(id, A, L) {
  const i = +id.split(".")[0], x = P[i], F = L.filter(s => s.fait && s.k.includes(id)), Pv = L.filter(s => !s.fait && s.k.includes(id));
  if (F.length) return { k: "ok", t: "✅ Travaillée", d: F.map(s => s.date).sort().pop(), F };
  const faits = x.u.filter(u => A.fait[u]);
  if (x.u.length && faits.length === x.u.length) return { k: "ok", t: "✅ Chapitre fait", d: faits.map(u => A.fait[u]).sort().pop(), F };
  if (Pv.length) return { k: "prevu", t: "🗓️ Séance prévue", d: Pv.map(s => s.date).sort()[0], F };
  return { k: "avenir", t: "À venir", d: x.u.map(u => A.plan[u]).filter(Boolean).sort()[0], F };
}
const court = d => new Date(d + "T12:00").toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
window.capsHtml = i => { const A = AV.etat(), L = loadSe(); return `<ul class="caps">${(P[i].k || []).map((t, j) => { const z = capStatut(`${i}.${j}`, A, L); return `<li><span class="pill${z.k === "ok" ? " ok" : ""}">${z.t}${z.d && z.k !== "avenir" ? " · " + court(z.d) : ""}</span> ${esc(t)}</li>`; }).join("")}</ul>`; };
window.statutHtml = i => { const z = statut(i, AV.etat(), loadSe()); return `<span class="pill${z.k === "ok" ? " ok" : ""}">${z.t}</span>${z.d ? `<br><small style="font-weight:700;color:var(--mute)">${z.k === "avenir" ? "prévu " : ""}${new Date(z.d + "T12:00").toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}</small>` : ""}`; };
function trimestres(A) {
  const y = +A.deb.slice(0, 4);
  return [["1er trimestre", A.deb, `${y}-11-30`], ["2e trimestre", `${y}-12-01`, `${y + 1}-02-${(y + 1) % 4 ? 28 : 29}`], ["3e trimestre", `${y + 1}-03-01`, A.fin > `${y + 1}-03-01` ? A.fin : `${y + 1}-07-15`]];
}
function bilan() {
  AV.render();
  const A = AV.etat(), L = trie(loadSe()), F = L.filter(s => s.fait);
  const comptes = U.filter(u => A.plan[u.id]), tot = comptes.reduce((a, u) => a + AV.poids(u), 0) || 1;
  const fait = comptes.filter(u => A.fait[u.id]).reduce((a, u) => a + AV.poids(u), 0) / tot, prevu = AV.courbe(A)(AV.dt(AV.auj()).getTime());
  const min = F.reduce((a, s) => a + s.duree, 0), proj = F.reduce((a, s) => a + minProjet(s), 0);
  const st = P.map((x, i) => statut(i, A, L)), nOk = st.filter(z => z.k === "ok").length, nCours = st.filter(z => z.k === "cours").length;
  const caps = capsDe(P.map((_, i) => i)).map(id => ({ id, z: capStatut(id, A, L) })), nCap = caps.filter(c => c.z.k === "ok").length;
  const etat = ($("avst").querySelector("b") || {}).textContent || "";
  const E = Object.values(loadS()).map(x => x.o);
  return { A, L, F, fait, prevu, min, proj, st, nOk, nCours, caps, nCap, etat, E };
}
const pc = x => Math.round(100 * x) + " %";
function renderDossier() {
  const I = ident();
  $("idnom").value = I.nom; $("idetab").value = I.etab; $("idcl").value = I.cl;
  const B = bilan(), pj = B.min ? B.proj / B.min : 0;
  $("dsyn").innerHTML = `<div class="tiles">
    <div class="st" style="--c:#5a2ee0"><small>Programme fait</small><b>${pc(B.fait)}</b></div>
    <div class="st" style="--c:#2457c5"><small>Prévu à ce jour</small><b>${pc(B.prevu)}</b></div>
    <div class="st" style="--c:#17793f"><small>Contenus traités</small><b>${B.nOk}/${P.length}</b></div>
    <div class="st" style="--c:#0e5e73"><small>Capacités</small><b>${B.nCap}/${B.caps.length}</b></div>
    <div class="st" style="--c:#8a6d00"><small>Heures (séances)</small><b>${hm(B.min).replace(" min", "′")}</b></div>
    <div class="st" style="--c:${B.min && pj < .25 ? "#b3261e" : "#17793f"}"><small>Part projet</small><b>${B.min ? pc(pj) : "–"}</b></div></div>
    <p style="margin:0 0 6px;font-weight:700">${esc(B.etat)}${B.nCours ? ` · ${B.nCours} contenu${B.nCours > 1 ? "s" : ""} commencé${B.nCours > 1 ? "s" : ""}` : ""} · ${B.F.length} séance${B.F.length > 1 ? "s" : ""} faite${B.F.length > 1 ? "s" : ""} enregistrée${B.F.length > 1 ? "s" : ""}.</p>
    ${B.min && pj < .25 ? `<p style="margin:0 0 6px;font-weight:700" class="ko">⚠ Le programme demande qu'au moins un quart du temps soit consacré aux projets : ${hm(B.proj)} sur ${hm(B.min)} pour l'instant. Ajoute une phase « 🛠️ Projet » à tes séances.</p>` : ""}
    ${!B.F.length ? `<p style="margin:0;font-weight:700;color:var(--mute)">Les heures et la part de projet se calculent avec les séances marquées « faites » (onglet Séances).</p>` : ""}`;
}
["idnom", "idetab", "idcl"].forEach((id, k) => $(id).addEventListener("input", () => { const I = ident(); I[["nom", "etab", "cl"][k]] = txt($(id).value, 80); ecrire(IKEY, I); }));
function dossierHtml() {
  const I = ident(), B = bilan(), A = B.A, y = +A.deb.slice(0, 4), pj = B.min ? B.proj / B.min : 0;
  const ev = {}; B.E.forEach(o => (o.ev || []).forEach(e => { const z = ev[e[0]] = ev[e[0]] || { n: 0, s: 0 }; z.n++; z.s += e[1]; }));
  const evs = Object.entries(ev).filter(([, z]) => z.n >= 2).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 12);
  const nl = o => Object.values(o.d || {}).reduce((a, b) => { let c = 0; for (; b; b &= b - 1) c++; return a + c; }, 0), NL = U.reduce((a, u) => a + u.lessons.length, 0);
  const notes = B.E.map(o => (o.ev || []).length ? o.ev[o.ev.length - 1][1] : null).filter(n => n != null);
  const idees = ideesClasse().slice(0, 6), evalS = B.F.filter(s => s.blocs.some(b => b.k === "eval")), projS = B.F.filter(s => minProjet(s));
  const tri = trimestres(A).map(([n, a, b]) => {
    const pv = U.filter(u => A.plan[u.id] && A.plan[u.id] >= a && A.plan[u.id] <= b), fa = U.filter(u => A.fait[u.id] && A.fait[u.id] >= a && A.fait[u.id] <= b), se = B.F.filter(s => s.date >= a && s.date <= b);
    return `<tr><td><b>${n}</b><br><small>${jourC(a)} → ${jourC(b)}</small></td><td>${pv.map(u => esc(u.title)).join(", ") || "–"}</td><td>${fa.map(u => esc(u.title)).join(", ") || "–"}</td><td>${se.length} · ${hm(se.reduce((x, s) => x + s.duree, 0))}</td></tr>`;
  }).join("");
  return `<h1>Dossier d'avancement · NSI Première</h1>
    <p class="meta">${esc([I.nom, I.etab, I.cl].filter(Boolean).join(" · ")) || "Professeur de NSI"}<br>Année scolaire ${y}-${y + 1} · document édité le ${jourC(today())}</p>
    <h2>1. Synthèse</h2>
    <div class="syn"><div>Avancement<b>${esc(B.etat.replace(/^\W+\s*/, ""))}</b></div><div>Programme fait / prévu à ce jour<b>${pc(B.fait)} / ${pc(B.prevu)}</b></div><div>Contenus du programme traités<b>${B.nOk} sur ${P.length}</b>${B.nCours ? `(${B.nCours} commencés) · ` : ""}capacités attendues travaillées : ${B.nCap} sur ${B.caps.length}</div>
    <div>Séances enregistrées<b>${B.F.length} · ${hm(B.min)}</b></div><div>Temps de projet<b>${B.min ? pc(pj) : "–"}</b>${B.min ? `${hm(B.proj)} (objectif : au moins 25 %)` : ""}</div><div>Élèves suivis<b>${B.E.length}</b>${B.E.length ? `leçons faites en moyenne : ${fN(B.E.reduce((a, o) => a + nl(o), 0) / B.E.length)} / ${NL}` : ""}</div></div>
    <h2>2. Progression annuelle</h2>
    <table><thead><tr><th>Période</th><th>Chapitres prévus</th><th>Chapitres faits</th><th>Séances</th></tr></thead><tbody>${tri}</tbody></table>
    <table><thead><tr><th>Chapitre (étape)</th><th>Thème du programme</th><th>Prévu pour le</th><th>Fait le</th></tr></thead><tbody>${U.slice().sort((a, b) => (A.plan[a.id] || "9999").localeCompare(A.plan[b.id] || "9999") || U.indexOf(a) - U.indexOf(b)).map(u => { const t = thOf(u.id) || { t: "" }; return `<tr><td>${esc(u.title)}</td><td>${esc(t.t)}</td><td>${A.plan[u.id] ? jourC(A.plan[u.id]) : "–"}</td><td>${A.fait[u.id] ? jourC(A.fait[u.id]) + (A.plan[u.id] && A.fait[u.id] > A.plan[u.id] ? " (retard)" : "") : "–"}</td></tr>`; }).join("")}</tbody></table>
    <h2 class="pb">3. Couverture du programme officiel</h2><p>Programme de NSI de Première, BO spécial n° 1 du 22 janvier 2019.</p>
    <table><thead><tr><th>Contenu</th><th>Capacité attendue</th><th>État</th><th>Séances</th></tr></thead><tbody>${(window.GOAT_THEMES || []).map(t => { const ix = P.map((x, i) => x.th === t.id ? i : -1).filter(i => i >= 0); if (!ix.length) return ""; return `<tr><th colspan="4">${esc(t.o || t.t)}</th></tr>` + ix.map(i => { const x = P[i], ks = x.k || []; return ks.map((k, j) => { const c = B.caps.find(c => c.id === `${i}.${j}`).z; return `<tr>${j ? "" : `<td rowspan="${ks.length}">${esc(x.c)}</td>`}<td>${esc(k)}</td><td>${c.t.replace(/^[^\p{L}\d]+\s*/u, "")}${c.d && c.k !== "avenir" ? " · " + jourC(c.d) : c.d ? " (prévu " + jourC(c.d) + ")" : ""}</td><td>${c.F.map(s => jourC(s.date)).join(", ") || "–"}</td></tr>`; }).join(""); }).join(""); }).join("")}</tbody></table>
    <h2 class="pb">4. Séances réalisées</h2>${B.F.length ? `<table><thead><tr><th>Date</th><th>Durée</th><th>Séance</th><th>Déroulé</th></tr></thead><tbody>${B.F.map(s => `<tr><td>${jourC(s.date)}</td><td>${hm(s.duree)}</td><td><b>${esc(s.titre)}</b>${s.c.length ? `<br><small>${s.c.map(i => esc(P[i].c)).join(" ; ")}</small>` : ""}</td><td>${s.blocs.map(b => `${BLOCS[b.k].replace(/^[^\p{L}\d]+\s*/u, "")} ${b.m} min`).join(", ")}</td></tr>`).join("")}</tbody></table>` : "<p>Aucune séance enregistrée comme faite.</p>"}
    <h2>5. Projets</h2>${projS.length ? `<table><thead><tr><th>Date</th><th>Temps</th><th>Travail</th></tr></thead><tbody>${projS.map(s => `<tr><td>${jourC(s.date)}</td><td>${hm(minProjet(s))}</td><td>${s.blocs.filter(b => b.k === "projet").map(b => esc(b.t)).join(" / ")}</td></tr>`).join("")}</tbody></table>` : "<p>Aucun temps de projet enregistré.</p>"}
    <h2>6. Évaluations</h2>${evalS.length ? `<table><thead><tr><th>Date</th><th>Séance</th><th>Évaluation</th></tr></thead><tbody>${evalS.map(s => `<tr><td>${jourC(s.date)}</td><td>${esc(s.titre)}</td><td>${s.blocs.filter(b => b.k === "eval").map(b => esc(b.t)).join(" / ")}</td></tr>`).join("")}</tbody></table>` : ""}
    ${evs.length ? `<p><b>Évaluations blanches dans l'appli</b> (codes de suivi des élèves) :</p><table><thead><tr><th>Date</th><th>Élèves</th><th>Moyenne</th></tr></thead><tbody>${evs.map(([d, z]) => `<tr><td>${jourC(d)}</td><td>${z.n}</td><td>${fN(z.s / z.n)} / 20</td></tr>`).join("")}</tbody></table>` : ""}
    ${!evalS.length && !evs.length ? "<p>Aucune évaluation enregistrée.</p>" : ""}
    <h2>7. Suivi des élèves et différenciation</h2>
    <ul><li>Outil utilisé : GOAT NSI, application de la classe : parcours de ${U.length} étapes (${NL} leçons, exercices corrigés automatiquement), révision des erreurs de chaque élève, veille de DS, évaluations blanches, cartes mentales et animations.</li>
    ${B.E.length ? `<li>${B.E.length} élève${B.E.length > 1 ? "s" : ""} suivi${B.E.length > 1 ? "s" : ""} par code de suivi ; leçons faites en moyenne : ${fN(B.E.reduce((a, o) => a + nl(o), 0) / B.E.length)} sur ${NL}${notes.length ? ` ; dernière évaluation blanche : ${fN(notes.reduce((a, b) => a + b, 0) / notes.length)} / 20 en moyenne` : ""}.</li>` : ""}
    ${idees.length ? `<li>Idées fausses repérées dans la classe et retravaillées : ${idees.map(x => `« ${esc(x.t)} » (${x.n} élève${x.n > 1 ? "s" : ""})`).join(" ; ")}.</li>` : ""}
    <li>Différenciation : chaque élève avance à son rythme dans le parcours ; ses erreurs reviennent en révision ; l'enseignant repère dans le tableau de suivi les élèves inactifs et les notions les plus ratées.</li></ul>`;
}
$("dprint").onclick = () => imprimer(dossierHtml());

// ================= SAUVEGARDE =================
const KEYS = ["prof-avancement", "prof-seances", "prof-ident", "prof-suivi"];
function majSauve() { const l = lire("prof-sauve", ""); $("bst").textContent = l ? `Dernier export : ${jourC(l)}.` : "Aucun export pour l'instant."; }
$("bexp").onclick = () => {
  const data = { app: "goat-nsi-prof", v: 1, date: today(), d: Object.fromEntries(KEYS.map(k => [k, localStorage.getItem(k)])) };
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: "application/json" }));
  a.download = `goat-nsi-prof-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  ecrire("prof-sauve", today()); majSauve(); toast("Fichier exporté ✅ Garde-le en lieu sûr (ENT, clé USB, cloud).");
};
$("bimp").onchange = async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  let data; try { data = JSON.parse(await f.text()); } catch (x) { $("bst").textContent = "Ce fichier n'est pas une sauvegarde GOAT NSI."; return; }
  if (!data || data.app !== "goat-nsi-prof" || !data.d) { $("bst").textContent = "Ce fichier n'est pas une sauvegarde GOAT NSI."; return; }
  if (!confirm(`Remplacer les données de cet appareil par la sauvegarde du ${DATE.test(data.date) ? jourC(data.date) : "fichier"} ? (avancement, séances, tableau de la classe)`)) return;
  KEYS.forEach(k => { const v = data.d[k]; if (typeof v === "string") { try { JSON.parse(v); localStorage.setItem(k, v); } catch (x) {} } });
  toast("Sauvegarde importée ✅"); setTimeout(() => location.reload(), 600);
};
majSauve();

// ================= DÉMARRAGE =================
renderProg();
onglet(/^#suivi=/.test(location.hash) ? "classe" : lire("prof-onglet", "classe"));
})();
