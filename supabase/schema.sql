-- GOAT NSI : base Supabase du suivi de classe.
-- À coller une seule fois dans Supabase → SQL Editor → Run.
-- Données gardées : le prénom, la classe et la progression dans l'appli. Rien d'autre (pas de nom de famille, pas d'adresse).
--
-- Qui peut faire quoi (Row Level Security) :
--   · un élève (clé publique, sans compte) peut seulement PUBLIER sa progression, avec le code de sa classe, par la fonction publier() ;
--     il ne peut lire aucune donnée, ni la sienne ni celle des autres ;
--   · un professeur connecté ne voit que SES classes et les élèves de SES classes.

-- Les classes du professeur. Le code (6 caractères) est donné aux élèves.
create or replace function public.code_classe() returns text
language sql volatile as $$
  select string_agg(substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789', 1 + floor(random() * 31)::int, 1), '')
  from generate_series(1, 6)
$$;

create table if not exists public.classes (
  code  text primary key default public.code_classe(),
  nom   text not null check (char_length(nom) between 1 and 30),
  prof  uuid not null default auth.uid() references auth.users (id) on delete cascade,
  cree  timestamptz not null default now()
);

-- Une ligne par appareil d'élève (le « jeton » est un identifiant au hasard gardé sur son téléphone).
create table if not exists public.suivis (
  jeton   uuid primary key,
  classe  text not null references public.classes (code) on delete cascade,
  prenom  text not null check (char_length(prenom) between 1 and 30),
  data    jsonb not null check (pg_column_size(data) < 8000),
  maj     timestamptz not null default now()
);
create index if not exists suivis_classe on public.suivis (classe);

alter table public.classes enable row level security;
alter table public.suivis  enable row level security;

drop policy if exists "prof : ses classes" on public.classes;
create policy "prof : ses classes" on public.classes
  for all to authenticated
  using (prof = auth.uid()) with check (prof = auth.uid());

drop policy if exists "prof : lit ses élèves" on public.suivis;
create policy "prof : lit ses élèves" on public.suivis
  for select to authenticated
  using (exists (select 1 from public.classes c where c.code = suivis.classe and c.prof = auth.uid()));

drop policy if exists "prof : retire ses élèves" on public.suivis;
create policy "prof : retire ses élèves" on public.suivis
  for delete to authenticated
  using (exists (select 1 from public.classes c where c.code = suivis.classe and c.prof = auth.uid()));

-- Les élèves n'ont aucun droit direct sur les tables : seulement cette fonction.
revoke all on public.classes, public.suivis from anon;
grant select, insert, update, delete on public.classes to authenticated;
grant select, delete on public.suivis to authenticated;

-- Publier (ou mettre à jour) la progression d'un élève. Renvoie le nom de la classe.
create or replace function public.publier(p_jeton uuid, p_classe text, p_prenom text, p_data jsonb)
returns text
language plpgsql security definer set search_path = public as $$
declare
  v_code text := upper(trim(p_classe));
  v_nom  text;
begin
  select nom into v_nom from classes where code = v_code;
  if v_nom is null then
    raise exception 'classe inconnue' using errcode = 'P0001', hint = 'Vérifie le code donné par ton professeur.';
  end if;
  if char_length(trim(coalesce(p_prenom, ''))) not between 1 and 30 then
    raise exception 'prénom manquant' using errcode = 'P0001';
  end if;
  -- garde-fou : 60 appareils au plus par classe
  if not exists (select 1 from suivis where jeton = p_jeton)
     and (select count(*) from suivis where classe = v_code) >= 60 then
    raise exception 'classe complète' using errcode = 'P0001';
  end if;
  insert into suivis (jeton, classe, prenom, data, maj)
  values (p_jeton, v_code, trim(p_prenom), p_data, now())
  on conflict (jeton) do update
    set classe = excluded.classe, prenom = excluded.prenom, data = excluded.data, maj = now();
  return v_nom;
end
$$;

revoke all on function public.publier(uuid, text, text, jsonb) from public;
grant execute on function public.publier(uuid, text, text, jsonb) to anon, authenticated;
revoke all on function public.code_classe() from public, anon;
grant execute on function public.code_classe() to authenticated;
