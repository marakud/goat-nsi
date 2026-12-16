/* GOAT NSI : les badges, calculés à partir de la progression gardée sur l'appareil.
   Utilisé par le parcours (fin de leçon, fenêtre « Mes badges ») et par la page Bilan.
   GOAT_BADGES.list() → [{ id, e (emoji), t (titre), d (comment l'obtenir), ok (gagné ?) }] */
(() => {
"use strict";
const MISSIONS = [
  ["vars-boites", "Les variables"], ["for-boites", "La boucle for"], ["if-boites", "Les conditions"], ["while-boites", "La boucle while"], ["listes-boites", "Les listes"],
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
// un badge par étape ; le nombre de leçons vient de parcours/lecons.js quand la page l'a chargé
const BADGE = { var: ["📦", "Maître des boîtes"], for: ["🔄", "Roi de la boucle"], if: ["🔀", "As des conditions"], while: ["⏳", "Maître du while"],
  listes: ["📋", "Dompteur de listes"], listes2: ["🧮", "Architecte des tableaux"], tuples: ["🔒", "Gardien des tuples"], dico: ["🗂️", "Maître des tiroirs"],
  fonc: ["🧑‍🍳", "Chef des fonctions"], fonc2: ["🧪", "Testeur en chef"], classiques: ["🏋️", "Pro des classiques"], tri: ["📶", "Champion du tri"], dicho: ["🎯", "Roi de la dichotomie"], glouton: ["🪙", "Glouton malin"], kppv: ["🧭", "Devin des voisins"], tables: ["🗃️", "Archiviste"], requetes: ["🔎", "Détective des données"], trifus: ["🧩", "As de la jointure"], conv: ["💡", "Maître du binaire"], repr: ["🔢", "Expert des données"], portes: ["🔌", "Maître des portes"], machine: ["🖥️", "Pilote du processeur"], systeme: ["🐧", "As du terminal"], reseau: ["📡", "Routeur humain"], html: ["🎨", "Architecte du Web"], evenements: ["🖱️", "Dompteur d'événements"], http: ["📨", "Facteur HTTP"], formulaires: ["🔐", "Gardien des formulaires"], complements: ["🧰", "Couteau suisse"], histoire: ["🏛️", "Mémoire de l'informatique"] };
const unitsInfo = () => (window.PARCOURS ? window.PARCOURS.units : Object.keys(BADGE).map(id => ({ id, title: id, lessons: [1, 2, 3] })))
  .map(u => [u.id, u.lessons.length, (BADGE[u.id] || ["🏅", u.title])[0], (BADGE[u.id] || ["🏅", u.title])[1], u.title.charAt(0).toLowerCase() + u.title.slice(1)]);

function list(P = parcours(), M = missions()) {
  const UNITS = unitsInfo();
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
    ["combo5", "💥", "Combo ×5", "Enchaîne 5 bonnes réponses du premier coup.", (P.bestCombo || 0) >= 5],
    ["sprint10", "⚡", "Éclair", "Fais 10 bonnes réponses dans un sprint de 60 secondes.", (P.sprintBest || 0) >= 10],
    ["duel", "⚔️", "Duelliste", "Termine un défi entre copains.", (P.duels || 0) >= 1],
    ["eval", "📝", "Prêt pour le contrôle", "Termine une évaluation blanche.", (P.evals || []).length >= 1],
    ["boss1", "🗡️", "Chasseur de boss", "Bats ton premier boss de fin d'étape.", Object.keys(P.boss || {}).length >= 1],
    ["boss5", "🛡️", "Terreur des monstres", "Bats 5 boss différents.", Object.keys(P.boss || {}).length >= 5],
    ["quetes", "🎯", "Aventurier", "Réussis les 3 quêtes d'une journée.", (P.qJours || 0) >= 1],
    ["quetes7", "🗺️", "Grand aventurier", "Réussis les 3 quêtes du jour, 7 fois.", (P.qJours || 0) >= 7],
    ["eval16", "🎓", "Mention très bien", "Obtiens au moins 16/20 à une évaluation blanche.", (P.evals || []).some(x => x.note >= 16)],
    ...UNITS.map(([id, n, e, t, notion]) => [`u-${id}`, e, t, `Termine l'étape « ${notion} ».`, unitDone(id, n)]),
    ["etoiles", "✨", "Collectionneur", "Gagne 20 étoiles dans les missions animées.", stars >= 20],
    ["goat", "🐐", "GOAT", "Termine tout le parcours.", UNITS.every(([id, n]) => unitDone(id, n))]
  ];
  return B.map(([id, e, t, d, ok]) => ({ id, e, t, d, ok: !!ok }));
}
window.GOAT_BADGES = { list, missions, parcours };
})();
