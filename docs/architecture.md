# Architecture

GivingJourneyOS is a deterministic-first control plane for one bounded donor or charity journey decision. The runnable repository uses only synthetic fixtures and local computation.

## Dependency direction

```text
Next.js surfaces
  -> typed API routes
    -> deterministic policy evaluator
      -> versioned fixture and requirement contracts
        -> receipt digests

Future provider adapter (not connected)
  -> Supabase Postgres
    -> tenant membership
      -> RLS on every application table
```

The domain layer does not import UI code. API routes validate untrusted input with Zod before evaluation. UI pages receive serialized receipts and never decide authority.

## Deterministic / AI / human split

| Layer | Implemented responsibility |
|---|---|
| Deterministic | Exact expected facts, bad/clean fixtures, decision traces, issue codes, normalized SHA-256 receipts, lifecycle and recovery state |
| AI | Not implemented. The contract allows source-bound proposals only. |
| Human | Claim, spend, privacy, activation, causal interpretation, rollback approval, audience expansion, and commercial decisions |

## Persistence boundary

`supabase/migrations/0001_giving_journey_core.sql` defines six tenant-bound tables, enables and forces RLS on all six, denies anonymous table access, and makes evidence/audit records append-only for ordinary authenticated users. No Supabase project, live schema, or provider state is claimed.

## Recovery

The demo keeps original and compensating changes conceptually distinct. A rollback becomes successful only after the restored state is reconciled. Indeterminate outcomes remain indeterminate and require reconciliation before retry.
