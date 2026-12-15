/* GOAT NSI : le « code de suivi » que l'élève donne à son professeur (page Bilan → Espace prof).
   Aucun serveur : le code contient la progression, encodée en texte (GOAT1:…).
   GOAT_SUIVI.encode(obj) → "GOAT1:<base64url>.<contrôle>"
   GOAT_SUIVI.decode(code) → obj, ou null si le code est abîmé
   GOAT_SUIVI.findAll(texte) → tous les codes trouvés dans un texte (un fil de messages entier, par exemple)
   La somme de contrôle repère un code mal copié. Elle n'empêche pas un élève de fabriquer un faux code. */
(() => {
"use strict";
const RE = /GOAT1:[A-Za-z0-9_-]+\.[0-9a-z]{2}/g;
function check(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return (h % 1296).toString(36).padStart(2, "0"); }
function encode(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let bin = ""; bytes.forEach(b => bin += String.fromCharCode(b));
  const b64 = btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return `GOAT1:${b64}.${check(b64)}`;
}
function decode(code) {
  const m = /^GOAT1:([A-Za-z0-9_-]+)\.([0-9a-z]{2})$/.exec(String(code).trim());
  if (!m || check(m[1]) !== m[2]) return null;
  try {
    const bin = atob(m[1].replace(/-/g, "+").replace(/_/g, "/"));
    const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))));
    return o && typeof o === "object" && o.v === 1 && typeof o.n === "string" ? o : null;
  } catch (e) { return null; }
}
function findAll(text) { return String(text).match(RE) || []; }
window.GOAT_SUIVI = { encode, decode, findAll };
})();
