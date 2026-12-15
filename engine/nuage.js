/* GOAT NSI : le suivi en ligne, avec Supabase (sans bibliothèque : de simples fetch vers son API).
   Élève  : GOAT_NUAGE.publier(codeClasse, prenom, data) → nom de la classe.
   Prof   : connexion(email, mdp), deconnexion(), connecte(), classes(), creerClasse(nom), supprimerClasse(code),
            suivis(), supprimerSuivi(jeton).
   Les règles d'accès sont dans supabase/schema.sql (un élève ne peut rien lire). */
(() => {
"use strict";
const C = window.GOAT_CONFIG || {}, URL_ = String(C.supabaseUrl || "").replace(/\/+$/, ""), KEY = String(C.supabaseKey || "");
const actif = !!(URL_ && KEY);
const SK = "prof-session";
const ls = { get: k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

class NuageErreur extends Error { constructor(msg, code) { super(msg); this.code = code; } }
const MSG = {
  "classe inconnue": "Ce code de classe n'existe pas. Vérifie le code donné par ton professeur.",
  "prénom manquant": "Écris ton prénom.",
  "classe complète": "Cette classe est complète (60 appareils). Préviens ton professeur.",
  "Invalid login credentials": "E-mail ou mot de passe incorrect."
};

async function api(path, { method = "GET", body, token, prefer } = {}) {
  if (!actif) throw new NuageErreur("Le suivi en ligne n'est pas encore configuré.", "off");
  const h = { apikey: KEY, "Content-Type": "application/json" };
  const bearer = token || (KEY.startsWith("eyJ") ? KEY : "");   // ancienne clé « anon » (JWT) ; la clé « publishable » va seulement dans apikey
  if (bearer) h.Authorization = "Bearer " + bearer;
  if (prefer) h.Prefer = prefer;
  let r;
  try { r = await fetch(URL_ + path, { method, headers: h, body: body == null ? undefined : JSON.stringify(body) }); }
  catch (e) { throw new NuageErreur("Pas de connexion à Internet. Réessaie plus tard.", "reseau"); }
  const txt = await r.text(); let j = null; try { j = txt ? JSON.parse(txt) : null; } catch (e) {}
  if (!r.ok) {
    const m = j && (j.message || j.error_description || j.msg || j.error) || `Erreur ${r.status}`;
    throw new NuageErreur(MSG[m] || m, r.status === 401 || r.status === 403 ? "auth" : (j && j.code) || r.status);
  }
  return j;
}

// ---------- élève ----------
function jeton() {
  let j = ls.get("suivi-jeton");
  if (!/^[0-9a-f-]{36}$/.test(j || "")) {
    const b = crypto.getRandomValues(new Uint8Array(16)); b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128;
    const h = [...b].map(x => x.toString(16).padStart(2, "0")).join("");
    j = `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
    ls.set("suivi-jeton", j);
  }
  return j;
}
const publier = (classe, prenom, data) => api("/rest/v1/rpc/publier", { method: "POST", body: { p_jeton: jeton(), p_classe: classe, p_prenom: prenom, p_data: data } });

// ---------- professeur ----------
const garder = s => { if (s && s.access_token) ls.set(SK, { a: s.access_token, r: s.refresh_token, x: s.expires_at || Math.floor(Date.now() / 1000) + (s.expires_in || 3600), e: s.user && s.user.email }); return s; };
async function token() {
  const s = ls.get(SK); if (!s) throw new NuageErreur("Connecte-toi d'abord.", "auth");
  if (s.x - 60 > Date.now() / 1000) return s.a;
  try { garder(await api("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: { refresh_token: s.r } })); }
  catch (e) { if (e.code !== "reseau") ls.set(SK, null); throw e.code === "reseau" ? e : new NuageErreur("Ta connexion a expiré : reconnecte-toi.", "auth"); }
  return ls.get(SK).a;
}
async function prof(path, opt = {}) {
  try { return await api(path, Object.assign({}, opt, { token: await token() })); }
  catch (e) { if (e.code === "auth") ls.set(SK, null); throw e; }   // jeton refusé : il faudra se reconnecter
}
const connexion = async (email, mdp) => garder(await api("/auth/v1/token?grant_type=password", { method: "POST", body: { email, password: mdp } }));
async function deconnexion() { try { await api("/auth/v1/logout", { method: "POST", token: await token() }); } catch (e) {} ls.set(SK, null); }
const connecte = () => { const s = ls.get(SK); return s ? s.e || "connecté" : ""; };
const classes = () => prof("/rest/v1/classes?select=code,nom,cree&order=nom.asc");
const creerClasse = async nom => (await prof("/rest/v1/classes", { method: "POST", body: { nom }, prefer: "return=representation" }))[0];
const supprimerClasse = code => prof(`/rest/v1/classes?code=eq.${encodeURIComponent(code)}`, { method: "DELETE" });
const suivis = () => prof("/rest/v1/suivis?select=jeton,classe,prenom,data,maj&order=maj.desc&limit=1000");
const supprimerSuivi = j => prof(`/rest/v1/suivis?jeton=eq.${encodeURIComponent(j)}`, { method: "DELETE" });

window.GOAT_NUAGE = { actif, publier, connexion, deconnexion, connecte, classes, creerClasse, supprimerClasse, suivis, supprimerSuivi, NuageErreur };
})();
