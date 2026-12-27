-- =====================================================================
-- UPI payments with manual approval
-- Student pays to the portal's UPI ID, submits the UTR / reference number,
-- an admin checks it in the bank app and approves or rejects it.
-- Run after 20261227000001_schema.sql.
-- =====================================================================

alter table public.payments add column if not exists method      text not null default 'razorpay';
alter table public.payments add column if not exists utr         text;
alter table public.payments add column if not exists reviewed_by uuid references public.profiles(id);
alter table public.payments add column if not exists reviewed_at timestamptz;
alter table public.payments add column if not exists review_note text;

alter table public.payments drop constraint if exists payments_status_check;
alter table public.payments add constraint payments_status_check
  check (status in ('created', 'pending', 'paid', 'failed', 'rejected'));
alter table public.payments drop constraint if exists payments_method_check;
alter table public.payments add constraint payments_method_check check (method in ('razorpay', 'upi'));
-- A UTR can be claimed only once, so one bank payment can never be used twice.
create unique index if not exists payments_utr_unique on public.payments (upper(utr)) where utr is not null;

-- Student: report a UPI payment. Credits are NOT added until an admin approves.
create or replace function public.submit_upi_payment(p_plan text, p_utr text)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_plan public.plans; v_prof public.profiles; v_utr text := upper(btrim(coalesce(p_utr, ''))); v_id uuid;
begin
  select * into v_prof from public.profiles where id = auth.uid();
  if not found or v_prof.role <> 'student' then raise exception 'Students only'; end if;
  if v_prof.is_disabled then raise exception 'This account has been disabled'; end if;
  select * into v_plan from public.plans where code = p_plan and is_active;
  if not found then raise exception 'Unknown plan'; end if;
  if exists (select 1 from public.entitlements where student_id = auth.uid() and unlimited) then
    raise exception 'You already have the Unlimited plan';
  end if;
  if v_utr !~ '^[A-Z0-9]{10,35}$' then
    raise exception 'Enter the UTR / UPI reference number exactly as shown in your UPI app (12 digits)';
  end if;
  if exists (select 1 from public.payments where upper(utr) = v_utr) then
    raise exception 'This UTR has already been submitted';
  end if;
  if (select count(*) from public.payments where student_id = auth.uid() and status = 'pending') >= 3 then
    raise exception 'You already have 3 payments waiting for approval. Please wait for them to be checked.';
  end if;

  insert into public.payments (student_id, plan_code, amount_paise, method, utr, status)
  values (auth.uid(), v_plan.code, v_plan.price_paise, 'upi', v_utr, 'pending')
  returning id into v_id;
  insert into public.audit_log (actor_id, actor_email, action, entity, entity_id, details)
  values (auth.uid(), v_prof.email, 'upi_submitted', 'payments', v_id::text,
          jsonb_build_object('plan', v_plan.code, 'amount_paise', v_plan.price_paise, 'utr', v_utr));
  return v_id;
end $$;

-- Admin: approve (adds credits / unlimited) or reject a pending UPI payment. Audited.
create or replace function public.admin_review_upi_payment(p_payment uuid, p_approve boolean, p_note text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_pay public.payments; v_plan public.plans;
begin
  if not public.is_admin() then raise exception 'Admins only'; end if;
  select * into v_pay from public.payments where id = p_payment for update;
  if not found then raise exception 'Payment not found'; end if;
  if v_pay.method <> 'upi' then raise exception 'Only UPI payments are reviewed here'; end if;
  if v_pay.status <> 'pending' then raise exception 'This payment was already %', v_pay.status; end if;

  update public.payments set
    status = case when p_approve then 'paid' else 'rejected' end,
    paid_at = case when p_approve then now() end,
    reviewed_by = auth.uid(), reviewed_at = now(), review_note = nullif(btrim(coalesce(p_note, '')), '')
  where id = v_pay.id;

  if p_approve then
    select * into v_plan from public.plans where code = v_pay.plan_code;
    insert into public.entitlements (student_id) values (v_pay.student_id) on conflict do nothing;
    update public.entitlements set
      unlimited  = unlimited or v_plan.paper_credits is null,
      credits    = credits + coalesce(v_plan.paper_credits, 0),
      updated_at = now()
    where student_id = v_pay.student_id;
  end if;

  insert into public.audit_log (actor_id, actor_email, action, entity, entity_id, details)
  values (auth.uid(), (select email from public.profiles where id = auth.uid()),
          case when p_approve then 'upi_approved' else 'upi_rejected' end, 'payments', v_pay.id::text,
          jsonb_build_object('student', v_pay.student_id, 'plan', v_pay.plan_code, 'amount_paise', v_pay.amount_paise,
                             'utr', v_pay.utr, 'note', p_note));
  return jsonb_build_object('ok', true);
end $$;

-- Student account view now includes method / UTR / review note.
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
                   'method', y.method, 'utr', y.utr, 'review_note', y.review_note,
                   'created_at', y.created_at, 'paid_at', y.paid_at, 'razorpay_payment_id', y.razorpay_payment_id)
                   order by y.created_at desc), '[]'::jsonb)
                 from public.payments y where y.student_id = auth.uid())
  );
$$;

revoke all on function public.submit_upi_payment(text, text) from anon, public;
revoke all on function public.admin_review_upi_payment(uuid, boolean, text) from anon, public;
grant execute on function public.submit_upi_payment(text, text) to authenticated;
grant execute on function public.admin_review_upi_payment(uuid, boolean, text) to authenticated;
