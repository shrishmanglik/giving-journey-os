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
  unique (tenant_id, scope_id, direction_version)
);

create table if not exists public.gj_channel_experiments (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  initiative_id uuid not null references public.gj_growth_initiatives(id),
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
  unique (tenant_id, id, experiment_version)
);

create table if not exists public.gj_evidence_receipts (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  experiment_id uuid references public.gj_channel_experiments(id),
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
  unique (tenant_id, evidence_digest)
);

create table if not exists public.gj_rollback_plans (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  experiment_id uuid not null references public.gj_channel_experiments(id),
  original_change_digest text not null,
  compensating_change_digest text not null,
  approval_digest text,
  recovery_state text not null check (recovery_state in ('DRAFT','READY','ROLLED_BACK','RECONCILED','FAILED')),
  approved_by uuid references auth.users(id),
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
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

drop policy if exists gj_initiatives_member_access on public.gj_growth_initiatives;
create policy gj_initiatives_member_access on public.gj_growth_initiatives for all to authenticated
  using (public.gj_is_tenant_member(tenant_id))
  with check (public.gj_is_tenant_member(tenant_id) and created_by = auth.uid());

drop policy if exists gj_experiments_member_access on public.gj_channel_experiments;
create policy gj_experiments_member_access on public.gj_channel_experiments for all to authenticated
  using (public.gj_is_tenant_member(tenant_id))
  with check (public.gj_is_tenant_member(tenant_id) and created_by = auth.uid());

drop policy if exists gj_receipts_member_read on public.gj_evidence_receipts;
create policy gj_receipts_member_read on public.gj_evidence_receipts for select to authenticated using (public.gj_is_tenant_member(tenant_id));
drop policy if exists gj_receipts_member_insert on public.gj_evidence_receipts;
create policy gj_receipts_member_insert on public.gj_evidence_receipts for insert to authenticated
  with check (public.gj_is_tenant_member(tenant_id) and recorded_by = auth.uid());

drop policy if exists gj_rollbacks_member_access on public.gj_rollback_plans;
create policy gj_rollbacks_member_access on public.gj_rollback_plans for all to authenticated
  using (public.gj_is_tenant_member(tenant_id))
  with check (public.gj_is_tenant_member(tenant_id) and created_by = auth.uid());

drop policy if exists gj_audit_member_read on public.gj_audit_events;
create policy gj_audit_member_read on public.gj_audit_events for select to authenticated using (public.gj_is_tenant_member(tenant_id));
drop policy if exists gj_audit_member_insert on public.gj_audit_events;
create policy gj_audit_member_insert on public.gj_audit_events for insert to authenticated
  with check (public.gj_is_tenant_member(tenant_id) and actor_id = auth.uid());

revoke update, delete on public.gj_evidence_receipts from authenticated, anon;
revoke update, delete on public.gj_audit_events from authenticated, anon;
revoke all on table public.gj_tenant_members from anon;
revoke all on table public.gj_growth_initiatives from anon;
revoke all on table public.gj_channel_experiments from anon;
revoke all on table public.gj_evidence_receipts from anon;
revoke all on table public.gj_rollback_plans from anon;
revoke all on table public.gj_audit_events from anon;
