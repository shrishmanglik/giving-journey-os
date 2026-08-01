# GivingJourneyOS

GivingJourneyOS is a production-shaped, deterministic-first decision control plane for donor and charity product journeys. It makes the joins between product intent, experiment readiness, campaign activation, observed behaviour, recovery, and commercial handoff inspectable.

> Evidence boundary: this is a synthetic application work sample based on public role context. It is not a CanadaHelps product, endorsement, customer result, internal roadmap, demand signal, production integration, or revenue claim.

## The problem

Research, roadmap intent, requirements, campaign delivery, attribution, conversion quality, accessibility, and post-launch learning can each look current while their joins remain unowned. A platform can report delivery or a dashboard can show a rate without proving that the intended audience-visible condition occurred.

GivingJourneyOS refuses that adjacent check. A decision advances only when the exact source, scope, authority, expected set, observed set, recovery path, and evidence receipt resolve.

## Who it is for

- Primary operator: a Product Manager accountable for a donor or charity journey.
- Decision partners: product leadership, design/accessibility, engineering, marketing operations, analytics, privacy, finance, support, and charity/customer success.
- Buyer hypothesis: a product or digital leader paying for one bounded decision diagnostic. Buyer willingness, demand, price acceptance, and repeat use remain UNKNOWN.

## Real runnable workflow

1. Traverse one typed synthetic notification rule from admitted initiative through goal/story traceability, vertical slice, story readiness, resolved dependency, acceptance, release, bounded rollout, enablement, and accepted post-release learning.
2. Exercise 12 known-bad controls and see each fail with the governed typed issue code.
3. Switch to the clean fixture and inspect the exact decision trace and SHA-256 receipt.
4. Keep consequential authority human-owned; a pass is eligible for review, not auto-approval.
5. Execute an independently approved, dry-run compensating change once; replay its operation key safely; reconcile the exact restored state.
6. Inspect the proof ledger and commercial handoff held on UNKNOWN revenue, cost, and paid repetition.

![GivingJourneyOS workspace showing a held synthetic control and evidence trace](docs/screenshots/workspace.png)

## Architecture

```text
Next.js 16 surfaces
  -> Zod-validated API boundary
    -> pure deterministic policy evaluator + typed journey state machine
      -> 12 versioned controls + 24 synthetic fixtures
        -> goal/story/release/learning + idempotent recovery receipts

Future persistence boundary (source only)
  -> Supabase Postgres
    -> tenant membership + RLS on every application table
```

See [docs/architecture.md](docs/architecture.md) and the versioned migration in [supabase/migrations/0001_giving_journey_core.sql](supabase/migrations/0001_giving_journey_core.sql).

## Deterministic / AI / human split

| Layer | Boundary |
|---|---|
| Deterministic | Schema validation, exact expected sets, lifecycle rules, decision traces, issue codes, digests, recovery and reconciliation |
| AI | No runtime AI. A typed source-linked, uncertainty-labelled, non-executable proposal record requires explicit human acceptance. |
| Human | Audience/promise, claims, privacy, spend, activation, causality, rollback approval, expansion, and commercial decisions |

There is no runtime AI dependency and no autonomous external action.

## Implemented versus proposed

### Implemented

- Responsive Next.js 16 / TypeScript / Tailwind v4 interface with shadcn-style local primitives.
- Twelve P0 deterministic controls and 24 parseable synthetic fixtures.
- Known-bad rejection, clean pass, exact expected-set validation, repeat digests, and detector mutation checks.
- Typed `POST /api/v1/evaluate` and `GET /api/v1/demo` boundaries.
- Typed `GET /api/v1/journey` goal→story→release→learning boundary.
- Dependency sequencing, bounded AI proposal record, accepted synthetic rollout and post-release reconciliation, and held commercial handoff.
- Idempotent interactive recovery with distinct compensation, dry-run result, approval digest rebound to plan and approver, separately observed restored-state/provider receipt, and exact affected-set reconciliation.
- Supabase schema with same-tenant composite foreign keys, role-scoped policies, non-reassignable ownership, approval RPC, and enabled/forced RLS on every application table; source contract only.
- Local unit, UI journey, source guard, RLS contract, typecheck, lint, and build gates.

### Proposed / not proven

- Live CRM, campaign, analytics, billing, support, or Supabase connections.
- Authentication, production data, provider writes, webhooks, deployment, users, customers, adoption, demand, price acceptance, outcomes, benchmarks, or revenue.
- Commercial package and unit-economics figures. They are hypotheses pending paid and observed evidence.

## Security and privacy

- Synthetic fixtures only; no real donor, charity, customer, employer, campaign, credential, health, video, or audio data.
- Zod validation and fail-closed exact binding at the API boundary.
- No secrets or provider sessions in the repository.
- Tenant-scoped schema; every application table has `ENABLE ROW LEVEL SECURITY` and `FORCE ROW LEVEL SECURITY`.
- Evidence and audit rows are append-only for ordinary authenticated users.
- External effects require separate human/provider authorization.

See [SECURITY.md](SECURITY.md).

## Local setup

Requirements: Node.js 20.19+ (Node 24 is used in CI).

```bash
git clone https://github.com/shrishmanglik/giving-journey-os.git
cd giving-journey-os
npm ci
npm run dev
```

Open `http://localhost:3000`. The synthetic demo needs no environment variables or provider account.

## Verification

```bash
npm run typecheck
npm run lint
npm test
npm run test:controls
npm run test:mutation
npm run test:recovery
npm run test:security
npm run test:accessibility
npm run build
```

The critical control proof is not a happy-path assertion: bad fixtures must reject, clean fixtures must pass, two runs must match, and replacing each named detector with an always-pass mutant must make the expected decision fail.

## Reproducible demo

See [docs/operator-guide.md](docs/operator-guide.md). The short path is `/workspace` → select `CP-R8` → confirm Known-bad is held → select Clean → inspect receipt → execute rollback → reconcile restored state → inspect `/proof`.

## Commercial hypothesis

The wedge is one paid donor-journey decision diagnostic where product intent, campaign state, attribution, and the decision to stop, revise, repeat, or expand disagree. It should be killed or parked if the failure is not repeated and material, a safe evidence path does not exist, existing tools solve it at lower total cost, non-builder operators cannot recover it, or paid repetition does not occur.

No public price, margin, demand, or viability claim is authorized by this repository.

## Roadmap

1. Validate the failure class through qualified interviews and evidence-chain audits before adding integrations.
2. Run one authorized read-only shadow decision with minimized evidence and named human authorities.
3. Prove independent operation, recovery, observed delivery cost, and a paid repeat-or-stop decision.
4. Add provider adapters only after authority, field allowlists, retention, RLS, and reconciliation tests are accepted.

## Evidence

The [evidence manifest](docs/evidence-manifest.md) separates local source, local execution, GitHub, provider, customer, and revenue truth. UNKNOWN is a valid state.

## License

Copyright © 2026 Shrish Manglik. All rights reserved. Public inspection does not grant a license to copy, modify, distribute, or commercially use this source.
