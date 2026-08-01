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

## Positive-after controls

```text
npm.cmd run typecheck       exit 0
npm.cmd run lint            exit 0
npm.cmd test                5 files passed; 20 tests passed; exit 0
npm.cmd run test:controls   1 file passed; 3 tests passed; exit 0
npm.cmd run test:controls   1 file passed; 3 tests passed; exit 0 (repeat run)
npm.cmd run test:mutation   1 file passed; 12 tests passed; exit 0
npm.cmd run build           Next.js 16.2.12; 11 routes; exit 0
npm.cmd audit --omit=dev    0 vulnerabilities; exit 0
```

The mutation suite disables each of the 12 requirement detectors independently. Every mutation is caught because its known-bad fixture incorrectly passes.

## Production-mode journey

With `next start` serving the production build:

- `GET /api/v1/demo`: 12 rejected bad fixtures, 12 passed clean fixtures, 24 total.
- Normalized suite digest: `5bd426c22cdfd8dfd82cc3758a7cb1e9858afa08c44d5b651540a856dd15b269`.
- `POST /api/v1/evaluate`: synthetic `CP-R1-BAD` returned `REJECT`, `INITIATIVE_AUTHORITY_OR_SCOPE_MISSING`, and `DET-CP-R1`.
- Browser journey: select CP-R8, change known-bad to clean, execute rollback, reconcile restored state.
- Final recovery state: `RECONCILED`.
- Mobile viewport 390x844: document width 390, scroll width 390, zero undersized visible buttons/links under the 44px target.
- Browser console: zero errors and zero warnings.

## Proof still outside local authority

## Fresh-clone proof

The public branch was cloned into a new empty directory at implementation commit `6102237045c1f939ad93b189828b03d823d95c06`.

```text
npm.cmd ci                  472 packages added; 0 vulnerabilities; exit 0
npm.cmd run typecheck       exit 0
npm.cmd run lint            exit 0
npm.cmd test                5 files passed; 20 tests passed; exit 0
npm.cmd run build           Next.js 16.2.12; 11 routes; exit 0
next start + GET /api/v1/demo
                            12 rejected bad; 12 passed clean; 24 total
                            digest matched the source-worktree run
```

## Proof still outside local authority

The PR URL and GitHub Actions state are recorded only after those events occur. A source migration is not proof of a live Supabase schema, and no deployment or Supabase mutation was authorized.
