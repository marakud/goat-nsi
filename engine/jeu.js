/* GOAT NSI : le côté jeu du parcours, partagé par le parcours, Aujourd'hui et Moi.
   - les rangs : les XP font monter de rang, de Chevreau à GOAT ;
   - les quêtes du jour : 3 petites missions par jour, tirées selon la date, +10 XP chacune, un coffre pour les 3 ;
   - les boss : un monstre par thème, à battre à la fin de chaque étape ;
   - les paysages : un décor par thème sur le chemin.
   L'état est dans la progression du parcours (localStorage « parcours ») : S.q (quêtes du jour), S.boss, S.rangVu. */
(() => {
"use strict";
const RANGS = [[0, "🍼", "Chevreau"], [60, "🐐", "Chèvre curieuse"], [150, "🌿", "Chèvre gourmande"], [300, "🧗", "Chèvre grimpeuse"], [500, "⛰️", "Chèvre des alpages"],
  [800, "🏔️", "Chèvre des sommets"], [1200, "⭐", "Chèvre étoilée"], [1800, "🌟", "Chèvre légendaire"], [2600, "👑", "GOAT"]];
function rang(xp = 0) {
  let i = 0; while (i + 1 < RANGS.length && xp >= RANGS[i + 1][0]) i++;
  const [min, e, nom] = RANGS[i], nx = RANGS[i + 1];
  return { i, e, nom, min, next: nx ? { e: nx[1], nom: nx[2], min: nx[0] } : null, reste: nx ? nx[0] - xp : 0, p: nx ? (xp - min) / (nx[0] - min) : 1 };
}
// ---------- quêtes du jour ----------
// [id, texte, cible, compteur, condition pour être tirée ce jour-là]
const nDone = S => Object.keys(S.done || {}).length;
const QUETES = [
  ["lecons2", "Termine 2 leçons", 2, "lecons", () => true],
  ["xp30", "Gagne 30 XP aujourd'hui", 30, "xp", () => true],
  ["parfaite", "Termine une leçon sans faute", 1, "parfaites", () => true],
  ["combo5", "Fais un combo ×5", 5, "combo", S => nDone(S) >= 1],
  ["predis3", "Réussis 3 « Prédis ce qui s'affiche »", 3, "predis", S => nDone(S) >= 3],
  ["defi", "Relève le défi du jour", 1, "defi", S => nDone(S) >= 1],
  ["revision", "Fais une révision de tes erreurs", 1, "revision", S => (S.err || []).length >= 3],
  ["idee", "Corrige une idée fausse (bonne réponse sur un exercice lié)", 1, "idee", S => Object.values(S.idees || {}).some(x => (x[2] || 0) < 2)],
  ["sprint8", "Fais 8 bonnes réponses dans un sprint", 8, "sprint", S => nDone(S) >= 4],
  ["boss", "Bats un boss de fin d'étape", 1, "boss", S => (S.bossDispo || 0) > 0]
];
const jour = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function hash(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h; }
// les 3 quêtes du jour (tirées une fois par jour, puis gardées) ; renvoie S.q
function quetes(S) {
  const t = jour();
  if (!S.q || S.q.d !== t) {
    const ok = QUETES.filter(q => q[4](S)), base = ok.filter(q => q[0] === "lecons2" || q[0] === "xp30"), reste = ok.filter(q => !base.includes(q));
    let h = hash(t);
    const suivant = () => { h = Math.imul(h ^ 0x9e37, 2654435761) >>> 0; };
    const l = [base[h % base.length][0]]; suivant();          // toujours une quête « leçons » ou « XP »
    const r = [...reste]; while (l.length < 3 && r.length) { l.push(r.splice(h % r.length, 1)[0][0]); suivant(); }
    for (const q of ok) if (l.length < 3 && !l.includes(q[0])) l.push(q[0]);
    S.q = { d: t, l, n: {}, fait: [], coffre: 0 };
  }
  return S.q;
}
function etatQuetes(S) {
  const q = quetes(S), dx = S.day === jour() ? (S.dayXp || 0) : 0;
  return q.l.map(id => { const d = QUETES.find(x => x[0] === id); if (!d) return null; const v = d[3] === "xp" ? dx : (q.n[d[3]] || 0); return { id, t: d[1], cible: d[2], v: Math.min(v, d[2]), ok: v >= d[2] }; }).filter(Boolean);
}
// un événement : compteur += n (ou max) ; renvoie les quêtes qui viennent d'être terminées (+10 XP chacune, coffre si les 3 sont faites)
function evenement(S, cle, n = 1, max = false) {
  const q = quetes(S);
  if (cle && cle !== "xp") q.n[cle] = max ? Math.max(q.n[cle] || 0, n) : (q.n[cle] || 0) + n;
  const nouv = [];
  for (let tour = 0; tour < 3; tour++) {   // les XP d'une quête peuvent en terminer une autre (« Gagne 30 XP »)
    const finies = etatQuetes(S).filter(x => x.ok && !q.fait.includes(x.id));
    if (!finies.length) break;
    finies.forEach(x => { q.fait.push(x.id); nouv.push(x); S.xp = (S.xp || 0) + 10; if (S.day === jour()) S.dayXp = (S.dayXp || 0) + 10; });
  }
  if (nouv.length && q.fait.length >= q.l.length && !q.coffre) { q.coffre = 1; S.qJours = (S.qJours || 0) + 1; }
  return nouv;
}
// ---------- boss : un monstre par thème du programme ----------
const BOSS = { prog: ["🐛", "le Bug"], construits: ["🐉", "le Dragon des tiroirs"], base: ["🤖", "le Robot binaire"], algo: ["🐙", "la Pieuvre du tri"],
  tables: ["🦂", "le Scorpion des tables"], web: ["🕷️", "l'Araignée du Web"], archi: ["👾", "le Virus"], histoire: ["🦖", "le Dino du passé"] };
function boss(u) {
  const th = window.GOAT_THEME_OF ? GOAT_THEME_OF(u.id) : null, b = BOSS[th && th.id] || ["👹", "le Monstre"];
  return { e: b[0], nom: b[1].charAt(0).toUpperCase() + b[1].slice(1), titre: `${b[1].charAt(0).toUpperCase() + b[1].slice(1)} de l'étape « ${u.title} »` };
}
// ---------- paysages : un décor par thème, sur le chemin ----------
// [nom, décors, couleurs du ciel et du sol pour le bandeau]
const PAYS = { prog: ["La forêt des programmes", ["🌲", "🌳", "🍄", "🦔", "🌲", "🪵"], ["#bfe9ff", "#4caf50"]], construits: ["Les montagnes des données", ["⛰️", "🏔️", "❄️", "🦅", "🏔️", "🌨️"], ["#cfe3ff", "#8fa3bf"]],
  base: ["Le désert binaire", ["🌵", "🏜️", "🦎", "☀️", "🌵", "🐪"], ["#ffe7a8", "#e3b85a"]], algo: ["L'archipel des algorithmes", ["🏝️", "🌊", "🐚", "🐠", "⛵", "🦀"], ["#b5ecff", "#1e88c7"]],
  tables: ["Les champs de données", ["🌾", "🌻", "🚜", "🐄", "🌾", "🌷"], ["#d8f3ff", "#9ccc3c"]], web: ["La ville du Web", ["🏙️", "🏢", "🚦", "🛰️", "🏬", "🚇"], ["#ffd6e8", "#6b6f86"]],
  archi: ["La station des machines", ["⚙️", "🛰️", "🔩", "🪐", "🔋", "🚀"], ["#2b1a6b", "#5a4a9a"]], histoire: ["La vallée de l'histoire", ["🏛️", "📜", "🗿", "🏺", "🏰", "⏳"], ["#ffe2c4", "#b0855a"]] };
const pays = thId => PAYS[thId] || ["Le grand chemin", ["🌼", "🌿", "🪨", "🌼"], ["#e7f7d4", "#7cb342"]];
window.GOAT_JEU = { RANGS, rang, quetes, etatQuetes, evenement, boss, pays, jour };
})();
