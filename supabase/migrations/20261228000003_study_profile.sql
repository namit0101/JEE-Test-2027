-- =====================================================================
-- Phase 1: language and study details (state, board, class, subjects,
-- medium, academic year) for the Board Study section.
-- ADD-ONLY: no existing table, column or function used by the JEE portal
-- is dropped or renamed. Run after 000001 and 000002.
-- The same rules live in js/lib/study-profile.js and js/api/demo.js.
-- =====================================================================

-- ---------------------------------------------------------------------
-- Lookup tables (public lists; admins manage them)
-- ---------------------------------------------------------------------
create table if not exists public.states (
  code        text primary key,
  name_en     text not null,
  name_hi     text not null,
  sort_order  integer not null default 0,
  is_active   boolean not null default true
);

create table if not exists public.education_boards (
  code            text primary key,
  name_en         text not null,
  name_hi         text not null,
  board_type      text not null check (board_type in ('national', 'state', 'open')),
  state_code      text references public.states(code),          -- set for a state board of one state
  content_status  text not null default 'later' check (content_status in ('pilot', 'later', 'ready')),
  sort_order      integer not null default 0,
  is_active       boolean not null default true
);

create table if not exists public.academic_years (
  code        text primary key check (code ~ '^[0-9]{4}-[0-9]{2}$'),
  label       text not null,
  is_current  boolean not null default false,
  sort_order  integer not null default 0,
  is_active   boolean not null default true
);

create table if not exists public.subject_combinations (
  code          text primary key,
  name_en       text not null,
  name_hi       text not null,
  class_levels  smallint[] not null,
  subjects      text[] not null,
  sort_order    integer not null default 0,
  is_active     boolean not null default true
);

alter table public.states               enable row level security;
alter table public.education_boards     enable row level security;
alter table public.academic_years       enable row level security;
alter table public.subject_combinations enable row level security;

-- Anyone (also before sign-in, for the registration form) may read active rows.
-- Only signed-in admins write (and see inactive rows). is_admin() is not callable by anon, so the admin policy is for authenticated only.
do $$
declare t text;
begin
  foreach t in array array['states', 'education_boards', 'academic_years', 'subject_combinations'] loop
    execute format('drop policy if exists %1$s_public_read on public.%1$s', t);
    execute format('create policy %1$s_public_read on public.%1$s for select to anon, authenticated using (is_active)', t);
    execute format('drop policy if exists %1$s_admin on public.%1$s', t);
    execute format('create policy %1$s_admin on public.%1$s for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;
grant select on public.states, public.education_boards, public.academic_years, public.subject_combinations to anon, authenticated;

-- ---------------------------------------------------------------------
-- Profile columns (all optional, so old JEE-only students keep working)
-- ---------------------------------------------------------------------
alter table public.profiles
  add column if not exists preferred_language       text not null default 'en' check (preferred_language in ('en', 'hi')),
  add column if not exists country_code             text not null default 'IN',
  add column if not exists state_code               text references public.states(code),
  add column if not exists board_code               text references public.education_boards(code),
  add column if not exists class_level              smallint check (class_level in (10, 11, 12)),
  add column if not exists subject_combo            text references public.subject_combinations(code),
  add column if not exists study_medium             text check (study_medium in ('en', 'hi')),
  add column if not exists academic_year            text references public.academic_years(code),
  add column if not exists study_profile_updated_at timestamptz;

-- ---------------------------------------------------------------------
-- Seed rows (same as SEED_LOOKUPS in js/api/demo-seed.js)
-- Board names are as written in the project brief. Syllabus content is NOT
-- added here; it comes in Phase 2 from official board documents.
-- ---------------------------------------------------------------------
insert into public.states (code, name_en, name_hi, sort_order) values
  ('AP', 'Andhra Pradesh', 'आंध्र प्रदेश', 1),
  ('AR', 'Arunachal Pradesh', 'अरुणाचल प्रदेश', 2),
  ('AS', 'Assam', 'असम', 3),
  ('BR', 'Bihar', 'बिहार', 4),
  ('CG', 'Chhattisgarh', 'छत्तीसगढ़', 5),
  ('GA', 'Goa', 'गोवा', 6),
  ('GJ', 'Gujarat', 'गुजरात', 7),
  ('HR', 'Haryana', 'हरियाणा', 8),
  ('HP', 'Himachal Pradesh', 'हिमाचल प्रदेश', 9),
  ('JH', 'Jharkhand', 'झारखंड', 10),
  ('KA', 'Karnataka', 'कर्नाटक', 11),
  ('KL', 'Kerala', 'केरल', 12),
  ('MP', 'Madhya Pradesh', 'मध्य प्रदेश', 13),
  ('MH', 'Maharashtra', 'महाराष्ट्र', 14),
  ('MN', 'Manipur', 'मणिपुर', 15),
  ('ML', 'Meghalaya', 'मेघालय', 16),
  ('MZ', 'Mizoram', 'मिज़ोरम', 17),
  ('NL', 'Nagaland', 'नागालैंड', 18),
  ('OD', 'Odisha', 'ओडिशा', 19),
  ('PB', 'Punjab', 'पंजाब', 20),
  ('RJ', 'Rajasthan', 'राजस्थान', 21),
  ('SK', 'Sikkim', 'सिक्किम', 22),
  ('TN', 'Tamil Nadu', 'तमिलनाडु', 23),
  ('TG', 'Telangana', 'तेलंगाना', 24),
  ('TR', 'Tripura', 'त्रिपुरा', 25),
  ('UP', 'Uttar Pradesh', 'उत्तर प्रदेश', 26),
  ('UK', 'Uttarakhand', 'उत्तराखंड', 27),
  ('WB', 'West Bengal', 'पश्चिम बंगाल', 28),
  ('AN', 'Andaman and Nicobar Islands', 'अंडमान और निकोबार द्वीपसमूह', 29),
  ('CH', 'Chandigarh', 'चंडीगढ़', 30),
  ('DD', 'Dadra and Nagar Haveli and Daman and Diu', 'दादरा और नगर हवेली और दमन और दीव', 31),
  ('DL', 'Delhi', 'दिल्ली', 32),
  ('JK', 'Jammu and Kashmir', 'जम्मू और कश्मीर', 33),
  ('LA', 'Ladakh', 'लद्दाख', 34),
  ('LD', 'Lakshadweep', 'लक्षद्वीप', 35),
  ('PY', 'Puducherry', 'पुडुचेरी', 36)
on conflict (code) do nothing;

insert into public.education_boards (code, name_en, name_hi, board_type, state_code, content_status, sort_order) values
  ('CBSE', 'CBSE (Central Board of Secondary Education)', 'CBSE (केंद्रीय माध्यमिक शिक्षा बोर्ड)', 'national', null, 'pilot', 1),
  ('CISCE', 'ICSE / ISC (CISCE)', 'ICSE / ISC (CISCE)', 'national', null, 'later', 2),
  ('NIOS', 'NIOS (National Institute of Open Schooling)', 'NIOS (राष्ट्रीय मुक्त विद्यालयी शिक्षा संस्थान)', 'open', null, 'later', 3),
  ('MH_SB', 'Maharashtra State Board', 'महाराष्ट्र राज्य बोर्ड', 'state', 'MH', 'later', 4),
  ('GJ_SB', 'Gujarat State Board', 'गुजरात राज्य बोर्ड', 'state', 'GJ', 'later', 5),
  ('UP_SB', 'Uttar Pradesh Board', 'उत्तर प्रदेश बोर्ड', 'state', 'UP', 'later', 6),
  ('RJ_SB', 'Rajasthan Board', 'राजस्थान बोर्ड', 'state', 'RJ', 'later', 7),
  ('KA_SB', 'Karnataka State Board', 'कर्नाटक राज्य बोर्ड', 'state', 'KA', 'later', 8),
  ('TN_SB', 'Tamil Nadu State Board', 'तमिलनाडु राज्य बोर्ड', 'state', 'TN', 'later', 9),
  ('WB_SB', 'West Bengal Board', 'पश्चिम बंगाल बोर्ड', 'state', 'WB', 'later', 10),
  ('BR_SB', 'Bihar Board', 'बिहार बोर्ड', 'state', 'BR', 'later', 11),
  ('OTHER_SB', 'Other State Board', 'अन्य राज्य बोर्ड', 'state', null, 'later', 12)
on conflict (code) do nothing;

insert into public.academic_years (code, label, is_current, sort_order) values
  ('2026-27', '2026–27', true, 1),
  ('2027-28', '2027–28', false, 2)
on conflict (code) do nothing;

insert into public.subject_combinations (code, name_en, name_hi, class_levels, subjects, sort_order) values
  ('SCI10', 'Science and Mathematics', 'विज्ञान और गणित', array[10]::smallint[], array['science', 'mathematics'], 1),
  ('PCM', 'PCM: Physics, Chemistry, Mathematics', 'PCM: भौतिकी, रसायन विज्ञान, गणित', array[11, 12]::smallint[], array['physics', 'chemistry', 'mathematics'], 2),
  ('PCB', 'PCB: Physics, Chemistry, Biology', 'PCB: भौतिकी, रसायन विज्ञान, जीव विज्ञान', array[11, 12]::smallint[], array['physics', 'chemistry', 'biology'], 3),
  ('PCMB', 'PCMB: Physics, Chemistry, Mathematics, Biology', 'PCMB: भौतिकी, रसायन विज्ञान, गणित, जीव विज्ञान', array[11, 12]::smallint[], array['physics', 'chemistry', 'mathematics', 'biology'], 4)
on conflict (code) do nothing;


-- ---------------------------------------------------------------------
-- Rules: returns clean study details or raises the same English messages
-- as STUDY_ERRORS in js/lib/study-profile.js.
-- ---------------------------------------------------------------------
create or replace function public._clean_study_profile(p jsonb)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  v_lang    text := coalesce(nullif(btrim(p->>'preferred_language'), ''), 'en');
  v_country text := coalesce(nullif(btrim(p->>'country_code'), ''), 'IN');
  v_state   text := nullif(btrim(p->>'state_code'), '');
  v_combo   text := nullif(btrim(p->>'subject_combo'), '');
  v_medium  text := nullif(btrim(p->>'study_medium'), '');
  v_year    text := nullif(btrim(p->>'academic_year'), '');
  v_class   smallint;
  b         public.education_boards%rowtype;
begin
  if v_lang not in ('en', 'hi') then raise exception 'Choose English or Hindi.'; end if;
  if v_country <> 'IN' then raise exception 'Only India is supported for now.'; end if;
  if v_state is null or not exists (select 1 from public.states s where s.code = v_state and s.is_active) then
    raise exception 'Choose your state or union territory.';
  end if;
  select * into b from public.education_boards x where x.code = nullif(btrim(p->>'board_code'), '') and x.is_active;
  if not found then raise exception 'Choose your education board.'; end if;
  if b.board_type = 'state' and b.state_code is not null and b.state_code <> v_state then
    raise exception 'This state board belongs to another state. Check your state or board.';
  end if;
  begin v_class := (p->>'class_level')::smallint; exception when others then v_class := null; end;
  if v_class is null or v_class not in (10, 11, 12) then raise exception 'Choose Class 10, 11 or 12.'; end if;
  if v_combo is null or not exists (select 1 from public.subject_combinations c
                                    where c.code = v_combo and c.is_active and v_class = any(c.class_levels)) then
    raise exception 'Choose a subject group that fits your class.';
  end if;
  if v_medium is null or v_medium not in ('en', 'hi') then raise exception 'Choose your medium of study.'; end if;
  if v_year is null or not exists (select 1 from public.academic_years y where y.code = v_year and y.is_active) then
    raise exception 'Choose your academic year.';
  end if;
  return jsonb_build_object('preferred_language', v_lang, 'country_code', v_country, 'state_code', v_state,
    'board_code', b.code, 'class_level', v_class, 'subject_combo', v_combo, 'study_medium', v_medium, 'academic_year', v_year);
end $$;

-- True when any study field (other than country) has a value.
create or replace function public._has_study_input(p jsonb)
returns boolean language sql immutable set search_path = public as $$
  select coalesce(nullif(btrim(p->>'state_code'), ''), nullif(btrim(p->>'board_code'), ''), nullif(btrim(p->>'class_level'), ''),
                  nullif(btrim(p->>'subject_combo'), ''), nullif(btrim(p->>'study_medium'), ''), nullif(btrim(p->>'academic_year'), '')) is not null;
$$;

-- Signed-in user saves their own study details.
create or replace function public.update_my_study_profile(p jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v jsonb;
begin
  if v_uid is null then raise exception 'Not signed in'; end if;
  if exists (select 1 from public.profiles where id = v_uid and is_disabled) then raise exception 'Account disabled'; end if;
  v := public._clean_study_profile(jsonb_build_object('preferred_language',
         coalesce(p->>'preferred_language', (select preferred_language from public.profiles where id = v_uid))) || (p - 'preferred_language'));
  update public.profiles set
    preferred_language = v->>'preferred_language', country_code = v->>'country_code', state_code = v->>'state_code',
    board_code = v->>'board_code', class_level = (v->>'class_level')::smallint, subject_combo = v->>'subject_combo',
    study_medium = v->>'study_medium', academic_year = v->>'academic_year', study_profile_updated_at = now()
  where id = v_uid;
  insert into public.audit_log (actor_id, actor_email, action, entity, entity_id, details)
  select v_uid, p2.email, 'update_study_profile', 'profiles', v_uid::text, v - 'preferred_language'
  from public.profiles p2 where p2.id = v_uid;
  return (select to_jsonb(x) - 'role' from public.profiles x where x.id = v_uid);
end $$;

-- Signed-in user changes only the app language.
create or replace function public.set_my_language(p_lang text)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Not signed in'; end if;
  if p_lang is null or p_lang not in ('en', 'hi') then raise exception 'Choose English or Hindi.'; end if;
  update public.profiles set preferred_language = p_lang where id = auth.uid();
  return (select to_jsonb(x) - 'role' from public.profiles x where x.id = auth.uid());
end $$;

-- ---------------------------------------------------------------------
-- New sign-up: same as 000001, plus the language and (if valid) study details.
-- Invalid or missing study details never block the sign-up; the student adds them later.
-- ---------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  v jsonb;
begin
  -- Self-registration and admin-created accounts both land here as students.
  -- Metadata can never grant the admin role.
  insert into public.profiles (id, email, full_name, student_code, phone)
  values (
    new.id,
    new.email,
    left(coalesce(v_meta->>'full_name', ''), 200),
    coalesce(nullif(v_meta->>'student_code', ''),
             'JEE27-S' || lpad(nextval('public.student_code_seq')::text, 5, '0')),
    left(nullif(v_meta->>'phone', ''), 30)
  )
  on conflict (id) do nothing;
  insert into public.entitlements (student_id) values (new.id) on conflict do nothing;

  if v_meta->>'preferred_language' in ('en', 'hi') then
    update public.profiles set preferred_language = v_meta->>'preferred_language' where id = new.id;
  end if;
  if public._has_study_input(v_meta) then
    begin
      v := public._clean_study_profile(v_meta);
      update public.profiles set
        country_code = v->>'country_code', state_code = v->>'state_code', board_code = v->>'board_code',
        class_level = (v->>'class_level')::smallint, subject_combo = v->>'subject_combo',
        study_medium = v->>'study_medium', academic_year = v->>'academic_year', study_profile_updated_at = now()
      where id = new.id;
    exception when others then
      null;  -- keep the account; study details stay empty
    end;
  end if;
  return new;
end $$;

-- ---------------------------------------------------------------------
-- Permissions (same pattern as 000001: deny by default, then grant)
-- ---------------------------------------------------------------------
revoke all on function public._clean_study_profile(jsonb) from anon, public, authenticated;
revoke all on function public._has_study_input(jsonb) from anon, public, authenticated;
revoke all on function public.update_my_study_profile(jsonb) from anon, public;
revoke all on function public.set_my_language(text) from anon, public;
grant execute on function public.update_my_study_profile(jsonb) to authenticated;
grant execute on function public.set_my_language(text) to authenticated;
