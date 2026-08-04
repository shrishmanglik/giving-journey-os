-- Run against an isolated local Supabase/Postgres database after applying the migration.
-- The transaction is rolled back. All IDs and records are synthetic.
\set ON_ERROR_STOP on
begin;

insert into auth.users(id) values
  ('00000000-0000-0000-0000-000000000001'),
  ('00000000-0000-0000-0000-000000000002'),
  ('00000000-0000-0000-0000-000000000003')
on conflict do nothing;
insert into public.gj_tenant_members(tenant_id, user_id, role) values
  ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'operator'),
  ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', 'product_manager'),
  ('20000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000003', 'product_manager');
insert into public.gj_growth_initiatives(id, tenant_id, scope_id, scope_digest, direction_version, outcome, stop_authority_id, status, created_by) values
  ('30000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'scope-a', 'digest-a', 1, 'Synthetic tenant A outcome', '00000000-0000-0000-0000-000000000002', 'ADMITTED', '00000000-0000-0000-0000-000000000002'),
  ('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000002', 'scope-b', 'digest-b', 1, 'Synthetic tenant B outcome', '00000000-0000-0000-0000-000000000003', 'ADMITTED', '00000000-0000-0000-0000-000000000003');
insert into public.gj_channel_experiments(id, tenant_id, initiative_id, experiment_version, audience_increment, learning_objective, status, created_by)
values ('40000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001', 1, 'Six synthetic records', 'Observe exact delivery', 'ACCEPTED', '00000000-0000-0000-0000-000000000002');
insert into public.gj_rollback_plans(id, tenant_id, experiment_id, original_change_digest, compensating_change_digest, recovery_state, created_by)
values ('50000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', 'original', 'compensating', 'READY', '00000000-0000-0000-0000-000000000001');

do $$ begin
  begin
    insert into public.gj_channel_experiments(id, tenant_id, initiative_id, experiment_version, audience_increment, learning_objective, status, created_by)
    values ('40000000-0000-0000-0000-000000000099', '10000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000002', 1, 'Cross tenant', 'Must fail', 'DRAFT', '00000000-0000-0000-0000-000000000002');
    raise exception 'CROSS_TENANT_REFERENCE_FALSE_PASS';
  exception when foreign_key_violation then raise notice 'PASS cross-tenant foreign key denied';
  end;
end $$;

set role authenticated;
set "request.jwt.claim.sub" = '00000000-0000-0000-0000-000000000001';
do $$ begin
  begin
    insert into public.gj_growth_initiatives(id, tenant_id, scope_id, scope_digest, direction_version, outcome, stop_authority_id, status, created_by)
    values ('30000000-0000-0000-0000-000000000099', '10000000-0000-0000-0000-000000000001', 'unauthorized', 'digest', 1, 'Must fail', '00000000-0000-0000-0000-000000000001', 'DRAFT', '00000000-0000-0000-0000-000000000001');
    raise exception 'ROLE_DENIAL_FALSE_PASS';
  exception when insufficient_privilege then raise notice 'PASS unauthorized role insert denied';
  end;
end $$;
do $$ begin
  begin
    update public.gj_growth_initiatives set created_by = '00000000-0000-0000-0000-000000000001' where id = '30000000-0000-0000-0000-000000000001';
    raise exception 'OWNERSHIP_REWRITE_FALSE_PASS';
  exception when insufficient_privilege then raise notice 'PASS ownership rewrite denied';
  end;
end $$;
do $$ begin
  begin
    update public.gj_rollback_plans set approved_by = '00000000-0000-0000-0000-000000000002', approval_digest = 'spoofed' where id = '50000000-0000-0000-0000-000000000001';
    raise exception 'APPROVAL_SPOOF_FALSE_PASS';
  exception when insufficient_privilege then raise notice 'PASS direct approval spoof denied';
  end;
end $$;
reset role;

set role authenticated;
set "request.jwt.claim.sub" = '00000000-0000-0000-0000-000000000002';
select (public.gj_approve_rollback('10000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000001')).recovery_state;
do $$
declare stored_digest text;
declare expected_digest text;
begin
  select approval_digest into stored_digest from public.gj_rollback_plans where id = '50000000-0000-0000-0000-000000000001';
  expected_digest := encode(digest(concat_ws('|', '50000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', 'compensating'), 'sha256'), 'hex');
  if stored_digest <> expected_digest then raise exception 'APPROVAL_DIGEST_BINDING_FAILED'; end if;
  raise notice 'PASS approval digest is server-bound';
end $$;
reset role;
set role authenticated;
set "request.jwt.claim.sub" = '00000000-0000-0000-0000-000000000001';
update public.gj_rollback_plans set recovery_state = 'ROLLED_BACK' where id = '50000000-0000-0000-0000-000000000001';
select recovery_state, approved_by from public.gj_rollback_plans where id = '50000000-0000-0000-0000-000000000001';
reset role;
rollback;
