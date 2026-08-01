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
});
