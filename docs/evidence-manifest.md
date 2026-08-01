# Evidence manifest

Evidence is separated by authority class. A stronger-looking artifact never substitutes for the class of proof required.

| Claim | State | Authority | Evidence |
|---|---|---|---|
| Repository is publicly inspectable | VERIFIED | GitHub | `gh repo view shrishmanglik/giving-journey-os` returned `PUBLIC` before clone |
| Clean base | VERIFIED | Local Git | `origin/main@c77f57cf139f6ed593022b123fcdbd24aec977c8`, clean at clone |
| Blueprint intake | VERIFIED | Local source | 4,558 lines; SHA-256 in `docs/blueprint-digest.md` |
| 12 controls / 24 fixtures | VERIFIED | Local source and tests | `src/domain`; eight test files and 34 tests passed |
| Detector mutation health | VERIFIED | Local execution | `npm run test:mutation`; each disabled detector makes its bad fixture pass incorrectly and is caught |
| Repeatability | VERIFIED | Local execution | `npm run test:controls` passed twice; API suite digest `894811569ff3ff534b8b24d4820a6480b2dce7138b665cebb9f6d7964f87bb06` |
| Responsive browser journey | VERIFIED | Local production browser | 390x844: zero horizontal overflow, zero undersized visible controls, zero console errors/warnings; hold -> pass -> rollback -> reconcile completed; screenshots in `docs/screenshots/` |
| Typed API and journey boundary | VERIFIED | Local production server | 12 bad rejected / 12 clean passed; metadata-misbound fixture returned 400 with no receipt; `/api/v1/journey` returned 12 ordered steps ending in accepted post-release learning and commercial `HELD` |
| Tenant and role isolation | VERIFIED | Isolated local Postgres 17 | migration applied; cross-tenant FK, unauthorized role write, ownership rewrite, and approval spoof each failed; server-bound approval digest, independent approval, and operator rollback succeeded |
| Branch and corrected implementation commit | VERIFIED | Local Git and GitHub refs | `dev/giving-journey-os-initial-build`; corrected implementation commit `4476bf83e166c2907ec27ba86e8fde35a4cedc56` |
| Fresh-clone reproducibility | VERIFIED | Local clone of GitHub branch | Fresh clone of `4476bf83e166c2907ec27ba86e8fde35a4cedc56`: `npm ci`, typecheck, lint, 8 files / 34 tests, 12-route build, start, control API, and typed journey passed |
| Pull request | PENDING | GitHub | filled at closeout |
| Hosted CI | PENDING | GitHub Actions | one PR validation permitted; zero-step or billing-blocked is not green proof |
| Deployment | NOT AUTHORIZED | Provider | no deployment requested or performed |
| Supabase schema live | UNKNOWN | Provider | isolated Postgres proof is local only; no Supabase project mutation performed |
| Authentication/payment/customer/revenue state | UNKNOWN | Provider/customer/payment authorities | not implemented or claimed |
| Commercial demand and outcomes | UNKNOWN | Customer/revenue evidence | hypotheses only |

## Corrected gap

The initiating dispatch named `C:\MDS` as the authority root. Live verification found it absent. Current canon at `C:\AGI` records `C:\AGI` as Tier 1; authority was reloaded there before mutation.

## Local verification transcript

The commands and exact results are recorded in [`verification.md`](verification.md). GitHub and provider states remain separate from this local proof.
