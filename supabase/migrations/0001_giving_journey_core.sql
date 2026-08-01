-- GivingJourneyOS core evidence store.
-- The runnable work sample does not connect to a provider. This migration defines
-- the production persistence boundary for a separately authorized Supabase project.

create extension if not exists pgcrypto;

create table if not exists public.gj_tenant_members (
  tenant_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('product_manager', 'measurement_reviewer', 'privacy_owner', 'commercial_owner', 'operator')),
  created_at timestamptz not null default now(),
  primary key (tenant_id, user_id)
);

create table if not exists public.gj_growth_initiatives (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  scope_id text not null,
  scope_digest text not null,
  direction_version integer not null check (direction_version > 0),
  outcome text not null,
  exclusions jsonb not null default '[]'::jsonb,
  stop_authority_id uuid not null,
  status text not null check (status in ('DRAFT','BLOCKED','ADMITTED','IN_DELIVERY','RELEASED','ROLLED_BACK','CLOSED','SUPERSEDED')),
  entity_version integer not null default 1 check (entity_version > 0),
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (tenant_id, id),
  unique (tenant_id, scope_id, direction_version)
);

create table if not exists public.gj_channel_experiments (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  initiative_id uuid not null,
  experiment_version integer not null check (experiment_version > 0),
  audience_increment text not null,
  learning_objective text not null,
  dependency_ids jsonb not null default '[]'::jsonb,
  exclusions jsonb not null default '[]'::jsonb,
  status text not null check (status in ('DRAFT','BLOCKED','READY','COMMITTED','DELIVERED','ACCEPTED','SUPERSEDED')),
  entity_version integer not null default 1 check (entity_version > 0),
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (tenant_id, id),
  foreign key (tenant_id, initiative_id) references public.gj_growth_initiatives(tenant_id, id),
  unique (tenant_id, id, experiment_version)
);

create table if not exists public.gj_evidence_receipts (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  experiment_id uuid,
  detector_id text not null,
  rule_version text not null,
  input_digest text not null,
  evidence_digest text not null,
  decision text not null check (decision in ('PASS','REJECT','UNKNOWN')),
  issue_code text,
  trace jsonb not null,
  unresolved_unknowns jsonb not null default '[]'::jsonb,
  recorded_by uuid not null references auth.users(id),
  recorded_at timestamptz not null default now(),
  foreign key (tenant_id, experiment_id) references public.gj_channel_experiments(tenant_id, id),
  unique (tenant_id, evidence_digest)
);

create table if not exists public.gj_rollback_plans (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  experiment_id uuid not null,
  original_change_digest text not null,
  compensating_change_digest text not null,
  approval_digest text,
  recovery_state text not null check (recovery_state in ('DRAFT','READY','ROLLED_BACK','RECONCILED','FAILED')),
  approved_by uuid references auth.users(id),
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (tenant_id, experiment_id) references public.gj_channel_experiments(tenant_id, id),
  check (original_change_digest <> compensating_change_digest)
);

create table if not exists public.gj_audit_events (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  aggregate_type text not null,
  aggregate_id uuid not null,
  event_type text not null,
  actor_id uuid not null references auth.users(id),
  before_digest text,
  after_digest text not null,
  reason text not null,
  occurred_at timestamptz not null default now()
);

create or replace function public.gj_is_tenant_member(target_tenant uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.gj_tenant_members membership
    where membership.tenant_id = target_tenant and membership.user_id = auth.uid()
  );
$$;

revoke all on function public.gj_is_tenant_member(uuid) from public;
grant execute on function public.gj_is_tenant_member(uuid) to authenticated;

create or replace function public.gj_has_tenant_role(target_tenant uuid, allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.gj_tenant_members membership
    where membership.tenant_id = target_tenant
      and membership.user_id = auth.uid()
      and membership.role = any(allowed_roles)
  );
$$;

create or replace function public.gj_is_tenant_user(target_tenant uuid, target_user uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.gj_tenant_members membership
    where membership.tenant_id = target_tenant and membership.user_id = target_user
  );
$$;

revoke all on function public.gj_has_tenant_role(uuid, text[]) from public;
revoke all on function public.gj_is_tenant_user(uuid, uuid) from public;
grant execute on function public.gj_has_tenant_role(uuid, text[]) to authenticated;
grant execute on function public.gj_is_tenant_user(uuid, uuid) to authenticated;

alter table public.gj_tenant_members enable row level security;
alter table public.gj_tenant_members force row level security;
alter table public.gj_growth_initiatives enable row level security;
alter table public.gj_growth_initiatives force row level security;
alter table public.gj_channel_experiments enable row level security;
alter table public.gj_channel_experiments force row level security;
alter table public.gj_evidence_receipts enable row level security;
alter table public.gj_evidence_receipts force row level security;
alter table public.gj_rollback_plans enable row level security;
alter table public.gj_rollback_plans force row level security;
alter table public.gj_audit_events enable row level security;
alter table public.gj_audit_events force row level security;

drop policy if exists gj_members_read_self on public.gj_tenant_members;
create policy gj_members_read_self on public.gj_tenant_members for select to authenticated using (user_id = auth.uid());

drop policy if exists gj_initiatives_member_read on public.gj_growth_initiatives;
create policy gj_initiatives_member_read on public.gj_growth_initiatives for select to authenticated
  using (public.gj_is_tenant_member(tenant_id));
drop policy if exists gj_initiatives_pm_insert on public.gj_growth_initiatives;
create policy gj_initiatives_pm_insert on public.gj_growth_initiatives for insert to authenticated
  with check (public.gj_has_tenant_role(tenant_id, array['product_manager']) and created_by = auth.uid() and public.gj_is_tenant_user(tenant_id, stop_authority_id));
drop policy if exists gj_initiatives_pm_update on public.gj_growth_initiatives;
create policy gj_initiatives_pm_update on public.gj_growth_initiatives for update to authenticated
  using (public.gj_has_tenant_role(tenant_id, array['product_manager']) and created_by = auth.uid())
  with check (public.gj_has_tenant_role(tenant_id, array['product_manager']) and created_by = auth.uid() and public.gj_is_tenant_user(tenant_id, stop_authority_id));

drop policy if exists gj_experiments_member_read on public.gj_channel_experiments;
create policy gj_experiments_member_read on public.gj_channel_experiments for select to authenticated
  using (public.gj_is_tenant_member(tenant_id));
drop policy if exists gj_experiments_owner_insert on public.gj_channel_experiments;
create policy gj_experiments_owner_insert on public.gj_channel_experiments for insert to authenticated
  with check (public.gj_has_tenant_role(tenant_id, array['product_manager','measurement_reviewer']) and created_by = auth.uid());
drop policy if exists gj_experiments_owner_update on public.gj_channel_experiments;
create policy gj_experiments_owner_update on public.gj_channel_experiments for update to authenticated
  using (public.gj_has_tenant_role(tenant_id, array['product_manager','measurement_reviewer']) and created_by = auth.uid())
  with check (public.gj_has_tenant_role(tenant_id, array['product_manager','measurement_reviewer']) and created_by = auth.uid());

drop policy if exists gj_receipts_member_read on public.gj_evidence_receipts;
create policy gj_receipts_member_read on public.gj_evidence_receipts for select to authenticated using (public.gj_is_tenant_member(tenant_id));
drop policy if exists gj_receipts_member_insert on public.gj_evidence_receipts;
create policy gj_receipts_member_insert on public.gj_evidence_receipts for insert to authenticated
  with check (public.gj_has_tenant_role(tenant_id, array['measurement_reviewer','operator']) and recorded_by = auth.uid());

drop policy if exists gj_rollbacks_member_read on public.gj_rollback_plans;
create policy gj_rollbacks_member_read on public.gj_rollback_plans for select to authenticated
  using (public.gj_is_tenant_member(tenant_id));
drop policy if exists gj_rollbacks_operator_insert on public.gj_rollback_plans;
create policy gj_rollbacks_operator_insert on public.gj_rollback_plans for insert to authenticated
  with check (public.gj_has_tenant_role(tenant_id, array['operator']) and created_by = auth.uid() and approved_by is null and approval_digest is null);
drop policy if exists gj_rollbacks_operator_update on public.gj_rollback_plans;
create policy gj_rollbacks_operator_update on public.gj_rollback_plans for update to authenticated
  using (public.gj_has_tenant_role(tenant_id, array['operator']) and created_by = auth.uid() and approved_by is not null)
  with check (public.gj_has_tenant_role(tenant_id, array['operator']) and created_by = auth.uid() and approved_by is not null);

drop policy if exists gj_audit_member_read on public.gj_audit_events;
create policy gj_audit_member_read on public.gj_audit_events for select to authenticated using (public.gj_is_tenant_member(tenant_id));
drop policy if exists gj_audit_member_insert on public.gj_audit_events;
create policy gj_audit_member_insert on public.gj_audit_events for insert to authenticated
  with check (public.gj_is_tenant_member(tenant_id) and actor_id = auth.uid());

create or replace function public.gj_approve_rollback(target_tenant uuid, target_rollback uuid)
returns public.gj_rollback_plans
language plpgsql
security definer
set search_path = public
as $$
declare
  current_plan public.gj_rollback_plans;
begin
  if not public.gj_has_tenant_role(target_tenant, array['product_manager']) then
    raise exception 'AUTHORITY_DENIED';
  end if;
  select * into current_plan from public.gj_rollback_plans
    where tenant_id = target_tenant and id = target_rollback for update;
  if not found or current_plan.recovery_state <> 'READY' then
    raise exception 'VERSION_OR_STATE_CONFLICT';
  end if;
  if current_plan.created_by = auth.uid() then
    raise exception 'INDEPENDENT_APPROVAL_REQUIRED';
  end if;
  update public.gj_rollback_plans
    set approved_by = auth.uid(),
        approval_digest = encode(digest(concat_ws('|', current_plan.id::text, target_tenant::text, auth.uid()::text, current_plan.created_by::text, current_plan.compensating_change_digest), 'sha256'), 'hex'),
        updated_at = now()
    where tenant_id = target_tenant and id = target_rollback
    returning * into current_plan;
  return current_plan;
end;
$$;

revoke all on function public.gj_approve_rollback(uuid, uuid) from public;
grant execute on function public.gj_approve_rollback(uuid, uuid) to authenticated;

revoke insert, update, delete on public.gj_tenant_members from authenticated, anon;
revoke update on public.gj_growth_initiatives from authenticated;
grant update (outcome, exclusions, status, entity_version, updated_at) on public.gj_growth_initiatives to authenticated;
revoke update on public.gj_channel_experiments from authenticated;
grant update (audience_increment, learning_objective, dependency_ids, exclusions, status, entity_version, updated_at) on public.gj_channel_experiments to authenticated;
revoke update on public.gj_rollback_plans from authenticated;
grant update (recovery_state, updated_at) on public.gj_rollback_plans to authenticated;
revoke update (approved_by, approval_digest) on public.gj_rollback_plans from authenticated;
revoke update, delete on public.gj_evidence_receipts from authenticated, anon;
revoke update, delete on public.gj_audit_events from authenticated, anon;
revoke all on table public.gj_tenant_members from anon;
revoke all on table public.gj_growth_initiatives from anon;
revoke all on table public.gj_channel_experiments from anon;
revoke all on table public.gj_evidence_receipts from anon;
revoke all on table public.gj_rollback_plans from anon;
revoke all on table public.gj_audit_events from anon;
