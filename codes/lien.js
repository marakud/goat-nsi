/* GOAT NSI · codes du cours : mise en lien d'une séance de codes (sans serveur).
   Le contenu voyage dans le lien lui-même : /codes/#s=<données compressées>. Utilisé par /codes/ et l'Espace prof. */
"use strict";
window.GOAT_CODES_LIEN = (() => {
  const txt = (v, n) => String(v ?? "").slice(0, n);
  // tout ce qui arrive par un lien est remis au bon type et à la bonne taille
  function propre(o) {
    if (!o || typeof o !== "object") return null;
    const d = /^\d{4}-\d\d-\d\d$/.test(o.d) ? o.d : "";
    const p = (Array.isArray(o.p) ? o.p : []).slice(0, 20).map(x => Array.isArray(x) ? [txt(x[0], 120).trim(), txt(x[1], 8000).replace(/\r\n?/g, "\n")] : null).filter(x => x && x[1].trim());
    if (!p.length) return null;
    return { d, t: txt(o.t, 120).trim() || "Séance", p };
  }
  const b64 = u8 => { let s = ""; u8.forEach(b => s += String.fromCharCode(b)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  const unb64 = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
  const flux = async (u8, F) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new F("deflate-raw"))).arrayBuffer());
  async function encode(o) {
    const u8 = new TextEncoder().encode(JSON.stringify(propre(o)));
    if (window.CompressionStream) { try { return "z" + b64(await flux(u8, CompressionStream)); } catch (e) {} }
    return "j" + b64(u8);
  }
  async function decode(s) {
    try {
      let u8 = unb64(s.slice(1));
      if (s[0] === "z") u8 = await flux(u8, DecompressionStream); else if (s[0] !== "j") return null;
      return propre(JSON.parse(new TextDecoder().decode(u8)));
    } catch (e) { return null; }
  }
  return { propre, encode, decode };
})();
