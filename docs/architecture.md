# Architecture

GivingJourneyOS is a deterministic-first control plane for one bounded donor or charity journey decision. The runnable repository uses only synthetic fixtures and local computation.

## Dependency direction

```text
Next.js surfaces
  -> typed API routes
    -> deterministic policy evaluator + typed journey state machine
      -> versioned fixture, lifecycle, dependency and recovery contracts
        -> receipt and restored-state digests

Future provider adapter (not connected)
  -> Supabase Postgres
    -> tenant membership
      -> RLS on every application table
```

The domain layer does not import UI code. API routes validate untrusted input with Zod before evaluation. UI pages receive serialized receipts and never decide authority.

## Deterministic / AI / human split

| Layer | Implemented responsibility |
|---|---|
| Deterministic | Exact metadata/fact binding, bad/clean fixtures, goal-to-learning sequence, dependency state, decision traces, issue codes, normalized SHA-256 receipts, idempotent recovery and affected-set reconciliation |
| AI | No runtime AI. A typed non-executable proposal record is source-bound, uncertainty-labelled, and explicitly human-accepted. |
| Human | Claim, spend, privacy, activation, causal interpretation, rollback approval, audience expansion, and commercial decisions |

## Persistence boundary

`supabase/migrations/0001_giving_journey_core.sql` defines six tenant-bound tables, same-tenant composite foreign keys, named-role write policies, immutable ownership columns, an independent rollback-approval RPC, enabled and forced RLS on all six tables, anonymous denial, and append-only evidence/audit records. No Supabase project, live schema, or provider state is claimed.

## Recovery

The deterministic recovery service keeps original and compensating digests distinct, recomputes the approval digest from the plan and independent approver, requires a passing dry run, and consumes stable operation keys idempotently. Execution records a separately supplied provider receipt, observed restored-state digest, and observed affected set; only reconciliation compares those observations with the accepted expected state. Indeterminate or incomplete outcomes remain held before retry.
