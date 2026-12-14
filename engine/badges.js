/* GOAT NSI : les badges, calculés à partir de la progression gardée sur l'appareil.
   Utilisé par le parcours (fin de leçon, fenêtre « Mes badges ») et par la page Bilan.
   GOAT_BADGES.list() → [{ id, e (emoji), t (titre), d (comment l'obtenir), ok (gagné ?) }] */
(() => {
"use strict";
const MISSIONS = [
  ["vars-boites", "Les variables"], ["for-boites", "La boucle for"], ["if-boites", "Les conditions"], ["listes-boites", "Les listes"],
  ["tuples-boites", "Les tuples"], ["dico-boites", "Les dictionnaires"], ["fonctions-boites", "Les fonctions"], ["conv-boites", "Binaire, hexa, décimal"]
];
const read = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
function missions() {
  return MISSIONS.map(([key, title]) => {
    const d = read(key), a = d ? (d.stars || []).concat(d.dstars || []) : [];
    return { key, title, got: a.filter(Boolean).length, total: a.length };
  });
}
function parcours() { return Object.assign({ xp: 0, done: {}, streak: 0, best: 0, perfect: 0, reviews: 0, defis: 0, err: [], badges: [] }, read("parcours") || {}); }
// nombre de leçons de chaque étape (doit suivre parcours/lecons.js)
const UNITS = [["var", 3, "📦", "Maître des boîtes", "les variables"], ["for", 3, "🔄", "Roi de la boucle", "la boucle for"], ["if", 3, "🔀", "As des conditions", "les conditions"],
  ["listes", 3, "📋", "Dompteur de listes", "les listes"], ["tuples", 3, "🔒", "Gardien des tuples", "les tuples"], ["dico", 3, "🗂️", "Maître des tiroirs", "les dictionnaires"],
  ["fonc", 3, "🧑‍🍳", "Chef des fonctions", "les fonctions"], ["conv", 3, "💡", "Maître du binaire", "binaire et hexa"]];

function list(P = parcours(), M = missions()) {
  const nDone = Object.keys(P.done || {}).length, best = Math.max(P.best || 0, P.streak || 0);
  const stars = M.reduce((s, m) => s + m.got, 0);
  const unitDone = (id, n) => Array.from({ length: n }, (_, i) => P.done[`${id}-${i}`]).every(Boolean);
  const B = [
    ["premier", "🐣", "Premier pas", "Termine ta première leçon.", nDone >= 1],
    ["sansfaute", "🎯", "Sans faute", "Termine une leçon sans aucune erreur.", (P.perfect || 0) >= 1],
    ["perfecto", "💎", "Perfectionniste", "Termine 10 leçons sans erreur.", (P.perfect || 0) >= 10],
    ["serie3", "🔥", "En feu", "Fais une leçon 3 jours d'affilée.", best >= 3],
    ["serie7", "☄️", "Inarrêtable", "Fais une leçon 7 jours d'affilée.", best >= 7],
    ["xp100", "⚡", "100 XP", "Gagne 100 XP.", P.xp >= 100],
    ["xp500", "🌟", "500 XP", "Gagne 500 XP.", P.xp >= 500],
    ["revision", "🔁", "Le retour", "Termine une révision de tes erreurs.", (P.reviews || 0) >= 1],
    ["defi", "⭐", "Défi relevé", "Réussis un défi du jour.", (P.defis || 0) >= 1],
    ["defi7", "🏆", "Champion des défis", "Réussis 7 défis du jour.", (P.defis || 0) >= 7],
    ...UNITS.map(([id, n, e, t, notion]) => [`u-${id}`, e, t, `Termine toutes les leçons sur ${notion}.`, unitDone(id, n)]),
    ["etoiles", "✨", "Collectionneur", "Gagne 20 étoiles dans les missions animées.", stars >= 20],
    ["goat", "🐐", "GOAT", "Termine tout le parcours.", UNITS.every(([id, n]) => unitDone(id, n))]
  ];
  return B.map(([id, e, t, d, ok]) => ({ id, e, t, d, ok: !!ok }));
}
window.GOAT_BADGES = { list, missions, parcours, UNITS };
})();
