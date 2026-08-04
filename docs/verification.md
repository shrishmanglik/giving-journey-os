# Verification record

Date: 2026-08-01 (America/Toronto)

This record reports observed local results. It does not claim deployment, customer use, employer affiliation, demand, revenue, or provider configuration.

## Negative-before control

Before the evaluator was implemented, a deliberately incomplete evaluator stub was exercised with the real control tests:

```text
npm.cmd run test:controls
Test Files  1 failed (1)
Tests       2 failed | 1 passed (3)
CP-R1-BAD: expected REJECT, received PASS
runControlSuite: Not implemented
exit code: 1
```

The stub was then replaced by the deterministic evaluator. This is the failing-before evidence; no claim is made that the absent implementation was a production baseline.

The distinct review then exposed adjacent checks. Before the corrective implementation, the focused registry/binding/journey/RLS suite produced 8 failed assertions, 2 passes, and one failed module load across three files: five metadata mutations were accepted, five governed issue codes drifted, RLS tenant/role guards were absent, and the typed journey module did not exist. After correction the same focused suite passed 13/13.

## Positive-after controls

```text
npm.cmd run typecheck       exit 0
npm.cmd run lint            exit 0
npm.cmd test                8 files passed; 34 tests passed; exit 0
npm.cmd run test:controls   1 file passed; 3 tests passed; exit 0
npm.cmd run test:controls   1 file passed; 3 tests passed; exit 0 (repeat run)
npm.cmd run test:mutation   1 file passed; 12 tests passed; exit 0
npm.cmd run test:recovery   1 file passed; 4 tests passed; exit 0
npm.cmd run test:security   2 files passed; 10 tests passed; exit 0
npm.cmd run test:accessibility  2 files passed; 3 tests passed; exit 0
npm.cmd run build           Next.js 16.2.12; 12 routes; exit 0
npm.cmd audit --omit=dev    0 vulnerabilities; exit 0
```

The mutation suite disables each of the 12 requirement detectors independently. Every mutation is caught because its known-bad fixture incorrectly passes.

## Production-mode journey

With `next start` serving the production build:

- `GET /api/v1/demo`: 12 rejected bad fixtures, 12 passed clean fixtures, 24 total.
- Normalized suite digest: `894811569ff3ff534b8b24d4820a6480b2dce7138b665cebb9f6d7964f87bb06`.
- `POST /api/v1/evaluate`: synthetic `CP-R1-BAD` returned `REJECT`, `INITIATIVE_AUTHORITY_OR_SCOPE_MISSING`, and `DET-CP-R1`.
- A cross-bound fixture reproducing the independent review defect returned HTTP 400 and produced no receipt.
- `GET /api/v1/journey`: 12 dependency-ordered steps ended in `POST_RELEASE_LEARNING_ACCEPTED`; commercial handoff remained `HELD` on missing paid evidence.
- Browser journey: select CP-R8, change known-bad to clean, execute rollback, reconcile restored state.
- Final recovery state: `RECONCILED`.
- Mobile viewport 390x844: document width 390, scroll width 390, zero undersized visible buttons/links under the 44px target.
- Browser console: zero errors and zero warnings.

## Isolated Postgres authority proof

The migration and tracked `supabase/tests/rls_authority_proof.sql` ran against a disposable local Postgres 17 container. The known attacks were observed failing: cross-tenant foreign key, unauthorized-role initiative creation, ownership rewriting, and direct rollback-approval spoofing. The database recomputed and verified the approval digest against plan, tenant, creator, independent approver, and compensating change; the original operator could then move the recovery state to `ROLLED_BACK`. The disposable container was removed after the test.

## Fresh-clone proof

The final corrected public branch revision was cloned into a newly emptied directory at implementation commit `4476bf83e166c2907ec27ba86e8fde35a4cedc56`.

```text
npm.cmd ci                  472 packages added; 0 vulnerabilities; exit 0
npm.cmd run typecheck       exit 0
npm.cmd run lint            exit 0
npm.cmd test                8 files passed; 34 tests passed; exit 0
npm.cmd run build           Next.js 16.2.12; 12 routes; exit 0
next start + GET /api/v1/demo
                            12 rejected bad; 12 passed clean; 24 total
                            digest matched the source-worktree run
next start + GET /api/v1/journey
                            12 steps; POST_RELEASE_LEARNING_ACCEPTED
                            commercial handoff HELD
```

## Proof still outside local authority

The PR URL and GitHub Actions state are recorded only after those events occur. A source migration is not proof of a live Supabase schema, and no deployment or Supabase mutation was authorized.
