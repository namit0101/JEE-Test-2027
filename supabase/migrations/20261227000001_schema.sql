-- =====================================================================
-- JEE Main 2027 Examination Management System — database schema
-- Tables, Row Level Security, audit triggers and secure RPC functions.
--
-- Security model
--   * Every table has RLS enabled.
--   * Admins (profiles.role = 'admin') manage everything through RLS.
--   * Students NEVER read questions, answer keys, responses or other
--     students' data directly. They only call SECURITY DEFINER functions
--     below, which return exactly what a student may see.
--   * Timers come from the database clock (now()), never the browser.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- Types
-- ---------------------------------------------------------------------
do $$ begin
  create type public.user_role      as enum ('admin', 'student');
  create type public.subject_code   as enum ('physics', 'chemistry', 'mathematics');
  create type public.difficulty     as enum ('easy', 'medium', 'hard');
  create type public.question_type  as enum ('mcq', 'numerical');
  create type public.attempt_status as enum ('in_progress', 'submitted');
exception when duplicate_object then null; end $$;

-- ---------------------------------------------------------------------
-- Profiles (one per auth user)
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id                 uuid primary key references auth.users(id) on delete cascade,
  email              text not null,
  full_name          text not null default '',
  student_code       text unique,
  phone              text,
  date_of_birth      date,
  role               public.user_role not null default 'student',
  compensatory_time  boolean not null default false,   -- eligible for the 4-hour (240 min) configuration
  is_disabled        boolean not null default false,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Question bank
-- ---------------------------------------------------------------------
create table if not exists public.questions (
  id               uuid primary key default gen_random_uuid(),
  subject          public.subject_code not null,
  chapter          text not null default '',
  topic            text not null default '',
  difficulty       public.difficulty not null default 'medium',
  qtype            public.question_type not null,
  content          text not null,                 -- supports LaTeX: $...$ and $$...$$
  image_url        text,
  options          jsonb,                         -- MCQ: array of 4 strings
  correct_option   smallint,                      -- MCQ: 0..3
  correct_numeric  numeric,                       -- numerical answer
  tolerance        numeric not null default 0,    -- accepted |answer - key| for numericals
  solution         text not null default '',
  solution_image_url text,
  marks_correct    numeric not null default 4,
  marks_incorrect  numeric not null default -1,
  is_active        boolean not null default true, -- question visibility control
  paper_code       text,                          -- set code (JEE27-001 …) when imported from a paper set
  created_by       uuid references public.profiles(id) on delete set null,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  constraint mcq_shape check (
    qtype <> 'mcq' or (
      jsonb_typeof(options) = 'array' and jsonb_array_length(options) = 4
      and correct_option between 0 and 3
    )
  ),
  constraint numerical_shape check (qtype <> 'numerical' or correct_numeric is not null),
  constraint tolerance_non_negative check (tolerance >= 0)
);
create index if not exists questions_subject_idx on public.questions (subject, qtype, is_active);

-- ---------------------------------------------------------------------
-- Examinations
-- ---------------------------------------------------------------------
create table if not exists public.exams (
  id                    uuid primary key default gen_random_uuid(),
  name                  text not null,
  description           text not null default '',
  instructions          text not null default '',
  duration_minutes      integer not null default 180 check (duration_minutes between 1 and 600),
  compensatory_minutes  integer not null default 240 check (compensatory_minutes between 1 and 720),
  start_at              timestamptz not null,
  end_at                timestamptz not null,
  is_published          boolean not null default false,
  results_published     boolean not null default false,
  show_solutions        boolean not null default true,  -- with published results
  assign_all            boolean not null default false, -- true = every active student (free)
  is_paid               boolean not null default false, -- true = open to every student, needs a paper credit or Unlimited plan
  paper_code            text unique,                    -- JEE27-001 … for generated paper sets
  mcq_per_subject       integer not null default 20,
  numerical_per_subject integer not null default 5,
  created_by            uuid references public.profiles(id) on delete set null,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now(),
  constraint window_valid check (end_at > start_at)
);

create table if not exists public.exam_questions (
  exam_id     uuid not null references public.exams(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete restrict,
  subject     public.subject_code not null,
  section     char(1) not null check (section in ('A','B')),
  position    integer not null,
  primary key (exam_id, question_id)
);
create index if not exists exam_questions_order_idx on public.exam_questions (exam_id, subject, section, position);

create table if not exists public.exam_assignments (
  exam_id    uuid not null references public.exams(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (exam_id, student_id)
);

-- ---------------------------------------------------------------------
-- Attempts and responses
-- ---------------------------------------------------------------------
create table if not exists public.attempts (
  id               uuid primary key default gen_random_uuid(),
  exam_id          uuid not null references public.exams(id) on delete cascade,
  student_id       uuid not null references public.profiles(id) on delete cascade,
  started_at       timestamptz not null default now(),
  expires_at       timestamptz not null,
  submitted_at     timestamptz,
  status           public.attempt_status not null default 'in_progress',
  auto_submitted   boolean not null default false,
  score            numeric,
  max_score        numeric,
  correct_count    integer,
  incorrect_count  integer,
  unanswered_count integer,
  subject_scores   jsonb,
  last_question_id uuid,             -- resume point: student returns to this question
  unique (exam_id, student_id)       -- one attempt per student per exam
);

-- ---------------------------------------------------------------------
-- Plans, entitlements and payments (Razorpay)
-- ---------------------------------------------------------------------
create table if not exists public.plans (
  code          text primary key,
  name          text not null,
  price_paise   integer not null check (price_paise > 0),
  paper_credits integer,             -- null = unlimited papers
  is_active     boolean not null default true,
  sort_order    integer not null default 0
);
insert into public.plans (code, name, price_paise, paper_credits, sort_order) values
  ('PACK5',     '5 Question Papers',         10000, 5,    1),
  ('UNLIMITED', 'Unlimited Question Papers', 50000, null, 2)
on conflict (code) do nothing;

create table if not exists public.entitlements (
  student_id uuid primary key references public.profiles(id) on delete cascade,
  credits    integer not null default 0 check (credits >= 0),
  unlimited  boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.paper_unlocks (
  student_id  uuid not null references public.profiles(id) on delete cascade,
  exam_id     uuid not null references public.exams(id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key (student_id, exam_id)
);

create table if not exists public.payments (
  id                  uuid primary key default gen_random_uuid(),
  student_id          uuid not null references public.profiles(id) on delete cascade,
  plan_code           text not null references public.plans(code),
  amount_paise        integer not null,
  currency            text not null default 'INR',
  razorpay_order_id   text unique,
  razorpay_payment_id text unique,
  status              text not null default 'created' check (status in ('created','paid','failed')),
  created_at          timestamptz not null default now(),
  paid_at             timestamptz
);

create sequence if not exists public.student_code_seq start 1;

create table if not exists public.responses (
  attempt_id      uuid not null references public.attempts(id) on delete cascade,
  question_id     uuid not null references public.questions(id) on delete restrict,
  selected_option smallint check (selected_option between 0 and 3),
  numeric_answer  text check (numeric_answer is null or length(numeric_answer) <= 32),
  marked          boolean not null default false,
  visited         boolean not null default true,
  is_correct      boolean,
  marks_awarded   numeric,
  updated_at      timestamptz not null default now(),
  primary key (attempt_id, question_id)
);

-- ---------------------------------------------------------------------
-- Audit log
-- ---------------------------------------------------------------------
create table if not exists public.audit_log (
  id         bigint generated always as identity primary key,
  actor_id   uuid,
  actor_email text,
  action     text not null,
  entity     text not null,
  entity_id  text,
  details    jsonb,
  created_at timestamptz not null default now()
);
create index if not exists audit_log_created_idx on public.audit_log (created_at desc);

-- =====================================================================
-- Helper functions
-- =====================================================================
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin' and not is_disabled
  );
$$;

create or replace function public.server_time()
returns timestamptz language sql stable as $$ select now(); $$;

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at();
drop trigger if exists questions_touch on public.questions;
create trigger questions_touch before update on public.questions for each row execute function public.touch_updated_at();
drop trigger if exists exams_touch on public.exams;
create trigger exams_touch before update on public.exams for each row execute function public.touch_updated_at();

-- New auth user -> student profile (role can only be raised by an admin / SQL editor)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  -- Self-registration and admin-created accounts both land here as students.
  -- Metadata can never grant the admin role.
  insert into public.profiles (id, email, full_name, student_code, phone)
  values (
    new.id,
    new.email,
    left(coalesce(new.raw_user_meta_data->>'full_name', ''), 200),
    coalesce(nullif(new.raw_user_meta_data->>'student_code', ''),
             'JEE27-S' || lpad(nextval('public.student_code_seq')::text, 5, '0')),
    left(nullif(new.raw_user_meta_data->>'phone', ''), 30)
  )
  on conflict (id) do nothing;
  insert into public.entitlements (student_id) values (new.id) on conflict do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Only admins may change role / disabled flags, even via the SQL API.
create or replace function public.guard_profile_update()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    if new.role is distinct from old.role
       or new.is_disabled is distinct from old.is_disabled
       or new.compensatory_time is distinct from old.compensatory_time
       or new.student_code is distinct from old.student_code
       or new.email is distinct from old.email then
      raise exception 'Not allowed to change protected profile fields';
    end if;
  end if;
  return new;
end $$;
drop trigger if exists profiles_guard on public.profiles;
create trigger profiles_guard before update on public.profiles for each row execute function public.guard_profile_update();

-- Generic audit trigger for admin-managed tables
create or replace function public.audit_change()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_id text;
  v_details jsonb;
begin
  if tg_op = 'DELETE' then
    v_id := coalesce(to_jsonb(old)->>'id', to_jsonb(old)->>'exam_id');
    v_details := to_jsonb(old);
  else
    v_id := coalesce(to_jsonb(new)->>'id', to_jsonb(new)->>'exam_id');
    v_details := case when tg_op = 'UPDATE'
      then jsonb_build_object('before', to_jsonb(old), 'after', to_jsonb(new))
      else to_jsonb(new) end;
  end if;
  -- Answer keys never need to be duplicated into the log in full; keep it compact.
  if tg_table_name = 'questions' then
    v_details := jsonb_build_object('subject', coalesce(to_jsonb(new)->>'subject', to_jsonb(old)->>'subject'),
                                    'chapter', coalesce(to_jsonb(new)->>'chapter', to_jsonb(old)->>'chapter'),
                                    'is_active', coalesce(to_jsonb(new)->>'is_active', to_jsonb(old)->>'is_active'));
  end if;
  insert into public.audit_log (actor_id, actor_email, action, entity, entity_id, details)
  values (auth.uid(), (select email from public.profiles where id = auth.uid()),
          lower(tg_op), tg_table_name, v_id, v_details);
  return coalesce(new, old);
end $$;

do $$
declare t text;
begin
  foreach t in array array['questions','exams','exam_assignments','exam_questions','profiles'] loop
    execute format('drop trigger if exists %I_audit on public.%I', t, t);
    execute format('create trigger %I_audit after insert or update or delete on public.%I
                    for each row execute function public.audit_change()', t, t);
  end loop;
end $$;

-- =====================================================================
-- Row Level Security
-- =====================================================================
alter table public.profiles          enable row level security;
alter table public.questions         enable row level security;
alter table public.exams             enable row level security;
alter table public.exam_questions    enable row level security;
alter table public.exam_assignments  enable row level security;
alter table public.attempts          enable row level security;
alter table public.responses         enable row level security;
alter table public.audit_log         enable row level security;
alter table public.plans             enable row level security;
alter table public.entitlements      enable row level security;
alter table public.paper_unlocks     enable row level security;
alter table public.payments          enable row level security;

-- plans: any signed-in user can read prices; admins edit.
drop policy if exists plans_read on public.plans;
create policy plans_read on public.plans for select using (auth.role() = 'authenticated');
drop policy if exists plans_admin on public.plans;
create policy plans_admin on public.plans for all using (public.is_admin()) with check (public.is_admin());

-- entitlements / unlocks / payments: students read their own; only the server writes.
drop policy if exists ent_read on public.entitlements;
create policy ent_read on public.entitlements for select using (student_id = auth.uid() or public.is_admin());
drop policy if exists ent_admin on public.entitlements;
create policy ent_admin on public.entitlements for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists unlock_read on public.paper_unlocks;
create policy unlock_read on public.paper_unlocks for select using (student_id = auth.uid() or public.is_admin());
drop policy if exists pay_read on public.payments;
create policy pay_read on public.payments for select using (student_id = auth.uid() or public.is_admin());

-- profiles: a student sees only their own row; admins see and manage all.
drop policy if exists profiles_self_read on public.profiles;
create policy profiles_self_read on public.profiles for select using (id = auth.uid() or public.is_admin());
drop policy if exists profiles_admin_write on public.profiles;
create policy profiles_admin_write on public.profiles for all using (public.is_admin()) with check (public.is_admin());

-- questions / exam_questions / responses: admins only. Students use RPCs.
drop policy if exists questions_admin on public.questions;
create policy questions_admin on public.questions for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists exam_questions_admin on public.exam_questions;
create policy exam_questions_admin on public.exam_questions for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists responses_admin on public.responses;
create policy responses_admin on public.responses for select using (public.is_admin());

-- exams: admins manage; students may read published exams assigned to them (no answers live here).
drop policy if exists exams_admin on public.exams;
create policy exams_admin on public.exams for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists exams_student_read on public.exams;
create policy exams_student_read on public.exams for select using (
  is_published and (
    assign_all or is_paid or exists (select 1 from public.exam_assignments a where a.exam_id = exams.id and a.student_id = auth.uid())
  )
);

drop policy if exists assignments_admin on public.exam_assignments;
create policy assignments_admin on public.exam_assignments for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists assignments_self_read on public.exam_assignments;
create policy assignments_self_read on public.exam_assignments for select using (student_id = auth.uid());

-- attempts: admins read all; students read their own status row (scores hidden via RPC until published,
-- so column-level exposure is limited by a view-free approach: students read attempts only through RPCs).
drop policy if exists attempts_admin on public.attempts;
create policy attempts_admin on public.attempts for select using (public.is_admin());

drop policy if exists audit_admin_read on public.audit_log;
create policy audit_admin_read on public.audit_log for select using (public.is_admin());

-- Storage bucket for question / solution images. Admins write; signed-in users read.
insert into storage.buckets (id, name, public)
values ('question-images', 'question-images', false)
on conflict (id) do nothing;

drop policy if exists qimg_admin_write on storage.objects;
create policy qimg_admin_write on storage.objects for all
  using (bucket_id = 'question-images' and public.is_admin())
  with check (bucket_id = 'question-images' and public.is_admin());
drop policy if exists qimg_auth_read on storage.objects;
create policy qimg_auth_read on storage.objects for select
  using (bucket_id = 'question-images' and auth.role() = 'authenticated');

-- =====================================================================
-- Examination engine (SECURITY DEFINER RPCs)
-- =====================================================================

-- Is the current user an active student assigned to this published exam?
create or replace function public._student_can_take(p_exam uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1
    from public.exams e
    join public.profiles p on p.id = auth.uid()
    where e.id = p_exam and e.is_published and not p.is_disabled and p.role = 'student'
      and (e.assign_all or e.is_paid or exists (select 1 from public.exam_assignments a
                                   where a.exam_id = e.id and a.student_id = p.id))
  );
$$;

-- Scores one attempt. Called only from submit / finalize paths.
create or replace function public._finalize_attempt(p_attempt uuid, p_auto boolean)
returns void language plpgsql security definer set search_path = public as $$
declare
  v_att public.attempts;
begin
  select * into v_att from public.attempts where id = p_attempt for update;
  if not found or v_att.status = 'submitted' then
    return;   -- idempotent: duplicate submissions are ignored
  end if;

  -- Grade every response row against the key.
  update public.responses r set
    is_correct = g.is_correct,
    marks_awarded = g.marks
  from (
    select r2.question_id,
      case
        when q.qtype = 'mcq' and r2.selected_option is not null
          then r2.selected_option = q.correct_option
        when q.qtype = 'numerical' and public._numeric_or_null(r2.numeric_answer) is not null
          then abs(public._numeric_or_null(r2.numeric_answer) - q.correct_numeric) <= q.tolerance
        else null
      end as is_correct,
      case
        when q.qtype = 'mcq' and r2.selected_option is not null
          then case when r2.selected_option = q.correct_option then q.marks_correct else q.marks_incorrect end
        when q.qtype = 'numerical' and public._numeric_or_null(r2.numeric_answer) is not null
          then case when abs(public._numeric_or_null(r2.numeric_answer) - q.correct_numeric) <= q.tolerance
                    then q.marks_correct else q.marks_incorrect end
        else 0
      end as marks
    from public.responses r2
    join public.questions q on q.id = r2.question_id
    where r2.attempt_id = p_attempt
  ) g
  where r.attempt_id = p_attempt and r.question_id = g.question_id;

  update public.attempts a set
    status = 'submitted',
    submitted_at = least(now(), a.expires_at),
    auto_submitted = p_auto,
    score = s.score,
    max_score = s.max_score,
    correct_count = s.correct,
    incorrect_count = s.incorrect,
    unanswered_count = s.total - s.correct - s.incorrect,
    subject_scores = s.by_subject
  from (
    select
      coalesce(sum(coalesce(r.marks_awarded, 0)), 0) as score,
      coalesce(sum(q.marks_correct), 0) as max_score,
      count(*) filter (where r.is_correct) as correct,
      count(*) filter (where r.is_correct = false) as incorrect,
      count(*) as total,
      (select jsonb_object_agg(sub, jsonb_build_object(
          'score', sc, 'max', mx, 'correct', c, 'incorrect', i, 'unanswered', t - c - i))
       from (
         select eq2.subject::text as sub,
                coalesce(sum(coalesce(r3.marks_awarded, 0)), 0) as sc,
                sum(q3.marks_correct) as mx,
                count(*) filter (where r3.is_correct) as c,
                count(*) filter (where r3.is_correct = false) as i,
                count(*) as t
         from public.exam_questions eq2
         join public.questions q3 on q3.id = eq2.question_id
         left join public.responses r3 on r3.attempt_id = p_attempt and r3.question_id = eq2.question_id
         where eq2.exam_id = v_att.exam_id
         group by eq2.subject
       ) x) as by_subject
    from public.exam_questions eq
    join public.questions q on q.id = eq.question_id
    left join public.responses r on r.attempt_id = p_attempt and r.question_id = eq.question_id
    where eq.exam_id = v_att.exam_id
  ) s
  where a.id = p_attempt;
end $$;

create or replace function public._numeric_or_null(p text)
returns numeric language plpgsql immutable as $$
begin
  if p is null or btrim(p) = '' then return null; end if;
  return btrim(p)::numeric;
exception when others then
  return null;
end $$;

-- Start (or resume) the current student's attempt. Timer is set by the server.
create or replace function public.start_exam(p_exam uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_exam public.exams;
  v_prof public.profiles;
  v_att  public.attempts;
  v_minutes integer;
begin
  if not public._student_can_take(p_exam) then
    raise exception 'You are not allowed to take this examination';
  end if;
  select * into v_exam from public.exams where id = p_exam;
  select * into v_prof from public.profiles where id = auth.uid();

  select * into v_att from public.attempts where exam_id = p_exam and student_id = auth.uid();
  if found then
    if v_att.status = 'in_progress' and now() >= v_att.expires_at then
      perform public._finalize_attempt(v_att.id, true);
      select * into v_att from public.attempts where id = v_att.id;
    end if;
    return jsonb_build_object('attempt_id', v_att.id, 'status', v_att.status);
  end if;

  if now() < v_exam.start_at then raise exception 'This examination has not started yet'; end if;
  if now() > v_exam.end_at then raise exception 'This examination window has closed'; end if;
  if not exists (select 1 from public.exam_questions where exam_id = p_exam) then
    raise exception 'This examination has no questions yet';
  end if;

  -- Paid paper: spend one credit unless the student has Unlimited (or already unlocked it).
  if v_exam.is_paid and not exists (select 1 from public.paper_unlocks where student_id = auth.uid() and exam_id = p_exam) then
    update public.entitlements set
      credits = case when unlimited then credits else credits - 1 end,
      updated_at = now()
    where student_id = auth.uid() and (unlimited or credits > 0);
    if not found then
      raise exception 'NO_CREDITS: Buy a plan to start this question paper';
    end if;
    insert into public.paper_unlocks (student_id, exam_id) values (auth.uid(), p_exam) on conflict do nothing;
  end if;

  v_minutes := case when v_prof.compensatory_time then v_exam.compensatory_minutes else v_exam.duration_minutes end;

  insert into public.attempts (exam_id, student_id, started_at, expires_at)
  values (p_exam, auth.uid(), now(), now() + make_interval(mins => v_minutes))
  on conflict (exam_id, student_id) do nothing
  returning * into v_att;

  if v_att.id is null then  -- lost a race with another tab: return the existing one
    select * into v_att from public.attempts where exam_id = p_exam and student_id = auth.uid();
  end if;
  return jsonb_build_object('attempt_id', v_att.id, 'status', v_att.status);
end $$;

-- The paper for an in-progress attempt: questions WITHOUT answers + saved responses + server clock.
create or replace function public.get_attempt_paper(p_attempt uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_att  public.attempts;
  v_exam public.exams;
  v_prof public.profiles;
begin
  select * into v_att from public.attempts where id = p_attempt and student_id = auth.uid();
  if not found then raise exception 'Attempt not found'; end if;

  if v_att.status = 'in_progress' and now() >= v_att.expires_at then
    perform public._finalize_attempt(v_att.id, true);
    select * into v_att from public.attempts where id = p_attempt;
  end if;

  select * into v_exam from public.exams where id = v_att.exam_id;
  select * into v_prof from public.profiles where id = auth.uid();

  return jsonb_build_object(
    'attempt_id',  v_att.id,
    'status',      v_att.status,
    'started_at',  v_att.started_at,
    'expires_at',  v_att.expires_at,
    'server_now',  now(),
    'last_question_id', v_att.last_question_id,
    'exam',        jsonb_build_object('id', v_exam.id, 'name', v_exam.name, 'instructions', v_exam.instructions,
                                      'paper_code', v_exam.paper_code),
    'student',     jsonb_build_object('name', v_prof.full_name, 'code', v_prof.student_code),
    'questions',   case when v_att.status = 'submitted' then '[]'::jsonb else coalesce((
      select jsonb_agg(jsonb_build_object(
               'id', q.id, 'subject', eq.subject, 'section', eq.section, 'position', eq.position,
               'qtype', q.qtype, 'content', q.content, 'image_url', q.image_url, 'options', q.options,
               'marks_correct', q.marks_correct, 'marks_incorrect', q.marks_incorrect)
             order by array_position(array['physics','chemistry','mathematics'], eq.subject::text), eq.section, eq.position)
      from public.exam_questions eq join public.questions q on q.id = eq.question_id
      where eq.exam_id = v_att.exam_id), '[]'::jsonb) end,
    'responses',   coalesce((
      select jsonb_agg(jsonb_build_object(
               'question_id', r.question_id, 'selected_option', r.selected_option,
               'numeric_answer', r.numeric_answer, 'marked', r.marked, 'visited', r.visited))
      from public.responses r where r.attempt_id = p_attempt), '[]'::jsonb)
  );
end $$;

-- Autosave one answer. Rejected after time is up (30 s grace for network latency).
create or replace function public.save_response(
  p_attempt uuid, p_question uuid,
  p_selected smallint, p_numeric text, p_marked boolean, p_visited boolean default true)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_att public.attempts;
begin
  select * into v_att from public.attempts where id = p_attempt and student_id = auth.uid();
  if not found then raise exception 'Attempt not found'; end if;
  if v_att.status <> 'in_progress' then raise exception 'Examination already submitted'; end if;
  if now() > v_att.expires_at + interval '30 seconds' then
    perform public._finalize_attempt(v_att.id, true);
    raise exception 'Time is over';
  end if;
  if not exists (select 1 from public.exam_questions where exam_id = v_att.exam_id and question_id = p_question) then
    raise exception 'Question is not part of this examination';
  end if;
  if p_numeric is not null and btrim(p_numeric) <> '' and public._numeric_or_null(p_numeric) is null then
    raise exception 'Numerical answer must be a number';
  end if;

  insert into public.responses (attempt_id, question_id, selected_option, numeric_answer, marked, visited, updated_at)
  values (p_attempt, p_question, p_selected, nullif(btrim(p_numeric), ''), coalesce(p_marked, false), coalesce(p_visited, true), now())
  on conflict (attempt_id, question_id) do update set
    selected_option = excluded.selected_option,
    numeric_answer  = excluded.numeric_answer,
    marked          = excluded.marked,
    visited         = excluded.visited,
    updated_at      = now();
  update public.attempts set last_question_id = p_question where id = p_attempt;  -- resume point
  return jsonb_build_object('ok', true, 'server_now', now());
end $$;

-- Final submission (manual or automatic). Safe to call many times.
create or replace function public.submit_attempt(p_attempt uuid, p_auto boolean default false)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_att public.attempts;
begin
  select * into v_att from public.attempts where id = p_attempt and (student_id = auth.uid() or public.is_admin());
  if not found then raise exception 'Attempt not found'; end if;
  perform public._finalize_attempt(p_attempt, p_auto or now() >= v_att.expires_at);
  return jsonb_build_object('ok', true, 'status', 'submitted');
end $$;

-- Close any attempt whose time has passed (admin button, or schedule with pg_cron).
create or replace function public.finalize_expired_attempts()
returns integer language plpgsql security definer set search_path = public as $$
declare r record; n integer := 0;
begin
  if auth.uid() is not null and not public.is_admin() then raise exception 'Admins only'; end if;
  for r in select id from public.attempts where status = 'in_progress' and now() >= expires_at loop
    perform public._finalize_attempt(r.id, true);
    n := n + 1;
  end loop;
  return n;
end $$;

-- =====================================================================
-- Student-facing read functions
-- =====================================================================
create or replace function public.my_exams()
returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', e.id, 'name', e.name, 'description', e.description, 'instructions', e.instructions,
    'start_at', e.start_at, 'end_at', e.end_at,
    'duration_minutes', case when p.compensatory_time then e.compensatory_minutes else e.duration_minutes end,
    'question_count', (select count(*) from public.exam_questions eq where eq.exam_id = e.id),
    'results_published', e.results_published,
    'is_paid', e.is_paid, 'paper_code', e.paper_code,
    'unlocked', exists (select 1 from public.paper_unlocks u where u.student_id = p.id and u.exam_id = e.id),
    'attempt', (select jsonb_build_object('id', a.id, 'status', a.status, 'submitted_at', a.submitted_at,
                                          'expires_at', a.expires_at)
                from public.attempts a where a.exam_id = e.id and a.student_id = p.id),
    'server_now', now()
  ) order by e.is_paid, e.paper_code nulls first, e.start_at), '[]'::jsonb)
  from public.exams e
  join public.profiles p on p.id = auth.uid()
  where e.is_published and not p.is_disabled
    and (e.assign_all or e.is_paid or exists (select 1 from public.exam_assignments a where a.exam_id = e.id and a.student_id = p.id));
$$;

-- Published result for one of the student's own attempts (answer keys only after publication).
create or replace function public.my_result(p_attempt uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_att public.attempts; v_exam public.exams; v_rank integer; v_total integer;
begin
  select * into v_att from public.attempts where id = p_attempt and student_id = auth.uid();
  if not found then raise exception 'Result not found'; end if;
  select * into v_exam from public.exams where id = v_att.exam_id;
  if not v_exam.results_published or v_att.status <> 'submitted' then
    raise exception 'Result has not been published yet';
  end if;
  select count(*) + 1 into v_rank from public.attempts
    where exam_id = v_att.exam_id and status = 'submitted' and score > v_att.score;
  select count(*) into v_total from public.attempts where exam_id = v_att.exam_id and status = 'submitted';

  return jsonb_build_object(
    'exam', jsonb_build_object('id', v_exam.id, 'name', v_exam.name),
    'score', v_att.score, 'max_score', v_att.max_score,
    'percentage', case when v_att.max_score > 0 then round(v_att.score * 100.0 / v_att.max_score, 2) else 0 end,
    'correct', v_att.correct_count, 'incorrect', v_att.incorrect_count, 'unanswered', v_att.unanswered_count,
    'subject_scores', v_att.subject_scores, 'rank', v_rank, 'candidates', v_total,
    'submitted_at', v_att.submitted_at,
    'questions', coalesce((
      select jsonb_agg(jsonb_build_object(
        'subject', eq.subject, 'section', eq.section, 'position', eq.position, 'qtype', q.qtype,
        'content', q.content, 'image_url', q.image_url, 'options', q.options,
        'selected_option', r.selected_option, 'numeric_answer', r.numeric_answer,
        'is_correct', r.is_correct, 'marks_awarded', coalesce(r.marks_awarded, 0),
        'correct_option', q.correct_option, 'correct_numeric', q.correct_numeric,
        'solution', case when v_exam.show_solutions then q.solution else null end,
        'solution_image_url', case when v_exam.show_solutions then q.solution_image_url else null end)
        order by array_position(array['physics','chemistry','mathematics'], eq.subject::text), eq.section, eq.position)
      from public.exam_questions eq
      join public.questions q on q.id = eq.question_id
      left join public.responses r on r.attempt_id = v_att.id and r.question_id = q.id
      where eq.exam_id = v_att.exam_id), '[]'::jsonb)
  );
end $$;

-- =====================================================================
-- Admin functions
-- =====================================================================
create or replace function public.admin_dashboard()
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Admins only'; end if;
  return jsonb_build_object(
    'students',         (select count(*) from public.profiles where role = 'student'),
    'active_students',  (select count(*) from public.profiles where role = 'student' and not is_disabled),
    'exams',            (select count(*) from public.exams),
    'active_exams',     (select count(*) from public.exams where is_published and now() between start_at and end_at),
    'completed_exams',  (select count(*) from public.exams where now() > end_at),
    'questions',        (select count(*) from public.questions),
    'attempts',         (select count(*) from public.attempts where status = 'submitted'),
    'average_score',    (select round(avg(score), 2) from public.attempts where status = 'submitted'),
    'average_percent',  (select round(avg(score * 100.0 / nullif(max_score, 0)), 2) from public.attempts where status = 'submitted'),
    'subject_average',  (select jsonb_object_agg(k, v) from (
                           select key as k, round(avg((value->>'score')::numeric), 2) as v
                           from public.attempts, jsonb_each(subject_scores)
                           where status = 'submitted' group by key) s),
    'top_students',     (select coalesce(jsonb_agg(t), '[]'::jsonb) from (
                           select p.full_name as name, p.student_code as code,
                                  round(avg(a.score * 100.0 / nullif(a.max_score, 0)), 2) as avg_percent,
                                  count(*) as exams
                           from public.attempts a join public.profiles p on p.id = a.student_id
                           where a.status = 'submitted'
                           group by p.id order by avg_percent desc nulls last limit 10) t)
  );
end $$;

-- Full results of one exam with ranks (admin).
create or replace function public.admin_exam_results(p_exam uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Admins only'; end if;
  return coalesce((
    select jsonb_agg(row_to_json(t) order by t.rank nulls last, t.name)
    from (
      select a.id as attempt_id, p.id as student_id, p.full_name as name, p.student_code as code, p.email,
             a.status, a.auto_submitted, a.started_at, a.submitted_at,
             a.score, a.max_score,
             case when a.max_score > 0 then round(a.score * 100.0 / a.max_score, 2) end as percentage,
             a.correct_count as correct, a.incorrect_count as incorrect, a.unanswered_count as unanswered,
             a.subject_scores,
             case when a.status = 'submitted' then rank() over (partition by a.status order by a.score desc) end as rank
      from public.attempts a join public.profiles p on p.id = a.student_id
      where a.exam_id = p_exam
    ) t), '[]'::jsonb);
end $$;

-- Detailed responses of one attempt (admin).
create or replace function public.admin_attempt_detail(p_attempt uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_att public.attempts;
begin
  if not public.is_admin() then raise exception 'Admins only'; end if;
  select * into v_att from public.attempts where id = p_attempt;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'subject', eq.subject, 'section', eq.section, 'position', eq.position, 'qtype', q.qtype,
      'content', q.content, 'options', q.options,
      'selected_option', r.selected_option, 'numeric_answer', r.numeric_answer, 'marked', r.marked,
      'is_correct', r.is_correct, 'marks_awarded', coalesce(r.marks_awarded, 0),
      'correct_option', q.correct_option, 'correct_numeric', q.correct_numeric)
      order by array_position(array['physics','chemistry','mathematics'], eq.subject::text), eq.section, eq.position)
    from public.exam_questions eq
    join public.questions q on q.id = eq.question_id
    left join public.responses r on r.attempt_id = p_attempt and r.question_id = q.id
    where eq.exam_id = v_att.exam_id), '[]'::jsonb);
end $$;

-- Auto-build a JEE pattern paper (N MCQ + M numerical per subject) from active questions.
create or replace function public.admin_autofill_exam(p_exam uuid)
returns integer language plpgsql security definer set search_path = public as $$
declare v_exam public.exams; s public.subject_code; n integer := 0;
begin
  if not public.is_admin() then raise exception 'Admins only'; end if;
  select * into v_exam from public.exams where id = p_exam;
  if exists (select 1 from public.attempts where exam_id = p_exam) then
    raise exception 'Cannot change questions after students have started';
  end if;
  delete from public.exam_questions where exam_id = p_exam;
  foreach s in array array['physics','chemistry','mathematics']::public.subject_code[] loop
    insert into public.exam_questions (exam_id, question_id, subject, section, position)
    select p_exam, id, s, 'A', row_number() over ()
    from (select id from public.questions where subject = s and qtype = 'mcq' and is_active
          order by random() limit v_exam.mcq_per_subject) x;
    insert into public.exam_questions (exam_id, question_id, subject, section, position)
    select p_exam, id, s, 'B', row_number() over ()
    from (select id from public.questions where subject = s and qtype = 'numerical' and is_active
          order by random() limit v_exam.numerical_per_subject) x;
  end loop;
  select count(*) into n from public.exam_questions where exam_id = p_exam;
  return n;
end $$;

-- =====================================================================
-- Post-submission summary (available immediately after submitting).
-- Shows the student's own answers and statuses; correctness is only
-- included once the admin publishes results.
-- =====================================================================
create or replace function public.my_attempt_summary(p_attempt uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_att public.attempts; v_exam public.exams; v_pub boolean;
begin
  select * into v_att from public.attempts where id = p_attempt and student_id = auth.uid();
  if not found then raise exception 'Attempt not found'; end if;
  if v_att.status <> 'submitted' then raise exception 'Submit the examination to see the summary'; end if;
  select * into v_exam from public.exams where id = v_att.exam_id;
  v_pub := v_exam.results_published;
  return jsonb_build_object(
    'exam', jsonb_build_object('id', v_exam.id, 'name', v_exam.name, 'paper_code', v_exam.paper_code),
    'started_at', v_att.started_at, 'submitted_at', v_att.submitted_at, 'auto_submitted', v_att.auto_submitted,
    'results_published', v_pub,
    'questions', coalesce((
      select jsonb_agg(jsonb_build_object(
        'subject', eq.subject, 'section', eq.section, 'position', eq.position, 'qtype', q.qtype,
        'content', q.content, 'options', q.options,
        'visited', coalesce(r.visited, false), 'marked', coalesce(r.marked, false),
        'selected_option', r.selected_option, 'numeric_answer', r.numeric_answer,
        'is_correct', case when v_pub then r.is_correct end)
        order by array_position(array['physics','chemistry','mathematics'], eq.subject::text), eq.section, eq.position)
      from public.exam_questions eq
      join public.questions q on q.id = eq.question_id
      left join public.responses r on r.attempt_id = v_att.id and r.question_id = q.id
      where eq.exam_id = v_att.exam_id), '[]'::jsonb)
  );
end $$;

-- Student account: credits / plan / payment history.
create or replace function public.my_account()
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'profile', (select to_jsonb(p) - 'role' from public.profiles p where p.id = auth.uid()),
    'entitlement', coalesce((select jsonb_build_object('credits', e.credits, 'unlimited', e.unlimited)
                             from public.entitlements e where e.student_id = auth.uid()),
                            jsonb_build_object('credits', 0, 'unlimited', false)),
    'plans', (select coalesce(jsonb_agg(to_jsonb(pl) order by pl.sort_order), '[]'::jsonb)
              from public.plans pl where pl.is_active),
    'payments', (select coalesce(jsonb_agg(jsonb_build_object(
                   'id', y.id, 'plan_code', y.plan_code, 'amount_paise', y.amount_paise, 'status', y.status,
                   'created_at', y.created_at, 'paid_at', y.paid_at, 'razorpay_payment_id', y.razorpay_payment_id)
                   order by y.created_at desc), '[]'::jsonb)
                 from public.payments y where y.student_id = auth.uid())
  );
$$;

-- Grant a paid plan. Called ONLY by the payments Edge Function (service role)
-- after the Razorpay signature has been verified. Idempotent per payment.
create or replace function public._apply_payment(p_order_id text, p_payment_id text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_pay public.payments; v_plan public.plans;
begin
  select * into v_pay from public.payments where razorpay_order_id = p_order_id for update;
  if not found then raise exception 'Unknown order'; end if;
  if v_pay.status = 'paid' then return jsonb_build_object('ok', true, 'already', true); end if;
  select * into v_plan from public.plans where code = v_pay.plan_code;

  update public.payments set status = 'paid', razorpay_payment_id = p_payment_id, paid_at = now() where id = v_pay.id;
  insert into public.entitlements (student_id) values (v_pay.student_id) on conflict do nothing;
  update public.entitlements set
    unlimited  = unlimited or v_plan.paper_credits is null,
    credits    = credits + coalesce(v_plan.paper_credits, 0),
    updated_at = now()
  where student_id = v_pay.student_id;
  insert into public.audit_log (actor_id, action, entity, entity_id, details)
  values (v_pay.student_id, 'payment_paid', 'payments', v_pay.id::text,
          jsonb_build_object('plan', v_pay.plan_code, 'amount_paise', v_pay.amount_paise, 'payment_id', p_payment_id));
  return jsonb_build_object('ok', true);
end $$;

-- Admin: grant credits / unlimited manually (e.g. offline payment, scholarship). Audited.
create or replace function public.admin_set_entitlement(p_student uuid, p_credits integer, p_unlimited boolean)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Admins only'; end if;
  if p_credits < 0 then raise exception 'Credits cannot be negative'; end if;
  insert into public.entitlements (student_id, credits, unlimited) values (p_student, p_credits, p_unlimited)
  on conflict (student_id) do update set credits = excluded.credits, unlimited = excluded.unlimited, updated_at = now();
  insert into public.audit_log (actor_id, actor_email, action, entity, entity_id, details)
  values (auth.uid(), (select email from public.profiles where id = auth.uid()), 'set_entitlement', 'entitlements',
          p_student::text, jsonb_build_object('credits', p_credits, 'unlimited', p_unlimited));
end $$;

-- Lock down function execution: no anonymous access to anything.
revoke all on all functions in schema public from anon, public;
grant execute on function
  public.is_admin(), public.server_time(),
  public.start_exam(uuid), public.get_attempt_paper(uuid),
  public.save_response(uuid, uuid, smallint, text, boolean, boolean),
  public.submit_attempt(uuid, boolean), public.finalize_expired_attempts(),
  public.my_exams(), public.my_result(uuid), public.my_attempt_summary(uuid), public.my_account(),
  public.admin_dashboard(), public.admin_exam_results(uuid),
  public.admin_attempt_detail(uuid), public.admin_autofill_exam(uuid),
  public.admin_set_entitlement(uuid, integer, boolean)
to authenticated;
-- Internal helpers stay private (service role only).
revoke execute on function public._finalize_attempt(uuid, boolean) from authenticated;
revoke execute on function public._student_can_take(uuid) from authenticated;
revoke execute on function public._apply_payment(text, text) from authenticated;
grant execute on function public._apply_payment(text, text) to service_role;

-- Optional: auto-close expired attempts every minute (enable pg_cron in the dashboard first)
-- select cron.schedule('finalize-expired', '* * * * *', $$select public.finalize_expired_attempts()$$);
