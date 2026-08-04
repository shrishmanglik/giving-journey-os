// @vitest-environment node
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const migration = readFileSync(resolve("supabase/migrations/0001_giving_journey_core.sql"), "utf8");
const tables = [...migration.matchAll(/create table if not exists public\.(gj_[a-z_]+)/g)].map((match) => match[1]!);

describe("Supabase RLS contract", () => {
  it("enables and forces RLS on every application table", () => {
    expect(tables).toHaveLength(6);
    for (const table of tables) {
      expect(migration).toContain(`alter table public.${table} enable row level security;`);
      expect(migration).toContain(`alter table public.${table} force row level security;`);
    }
  });

  it("denies anonymous table access and keeps receipts append-only", () => {
    for (const table of tables) {
      expect(migration).toContain(`revoke all on table public.${table} from anon;`);
    }
    expect(migration).toContain("revoke update, delete on public.gj_evidence_receipts from authenticated, anon;");
    expect(migration).toContain("revoke update, delete on public.gj_audit_events from authenticated, anon;");
  });

  it("binds every child relationship to the same tenant", () => {
    expect(migration).toContain("unique (tenant_id, id)");
    expect(migration).toContain("foreign key (tenant_id, initiative_id) references public.gj_growth_initiatives(tenant_id, id)");
    expect(migration).toContain("foreign key (tenant_id, experiment_id) references public.gj_channel_experiments(tenant_id, id)");
  });

  it("enforces named roles and prevents direct membership or approval spoofing", () => {
    expect(migration).toContain("create or replace function public.gj_has_tenant_role");
    expect(migration).not.toMatch(/for all to authenticated/);
    expect(migration).toContain("revoke insert, update, delete on public.gj_tenant_members from authenticated, anon;");
    expect(migration).toContain("revoke update (approved_by, approval_digest) on public.gj_rollback_plans from authenticated;");
    expect(migration).toContain("create or replace function public.gj_approve_rollback");
    expect(migration).toContain("approval_digest = encode(digest(concat_ws('|', current_plan.id::text, target_tenant::text, auth.uid()::text");
  });
});
