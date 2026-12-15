/* GOAT NSI : réglages du suivi en ligne (Supabase).
   Les deux valeurs viennent de Supabase → Project Settings → API (ou « Connect »).
   La clé « publishable » (ou « anon ») est faite pour être publique : la sécurité vient des règles de la base (supabase/schema.sql).
   Ne JAMAIS mettre ici la clé « secret » ou « service_role ».
   Laisser vide = pas de suivi en ligne (le code de suivi et le QR code marchent toujours). */
window.GOAT_CONFIG = {
  supabaseUrl: "",
  supabaseKey: ""
};
