# Evidence manifest

Evidence is separated by authority class. A stronger-looking artifact never substitutes for the class of proof required.

| Claim | State | Authority | Evidence |
|---|---|---|---|
| Repository is publicly inspectable | VERIFIED | GitHub | `gh repo view shrishmanglik/giving-journey-os` returned `PUBLIC` before clone |
| Clean base | VERIFIED | Local Git | `origin/main@c77f57cf139f6ed593022b123fcdbd24aec977c8`, clean at clone |
| Blueprint intake | VERIFIED | Local source | 4,558 lines; SHA-256 in `docs/blueprint-digest.md` |
| 12 controls / 24 fixtures | VERIFIED | Local source and tests | `src/domain`; five test files and 20 tests passed |
| Detector mutation health | VERIFIED | Local execution | `npm run test:mutation`; each disabled detector makes its bad fixture pass incorrectly and is caught |
| Repeatability | VERIFIED | Local execution | `npm run test:controls` passed twice; the API suite digest was `5bd426c22cdfd8dfd82cc3758a7cb1e9858afa08c44d5b651540a856dd15b269` |
| Responsive browser journey | VERIFIED | Local production browser | 390x844: zero horizontal overflow, zero undersized visible controls, zero console errors/warnings; hold -> pass -> rollback -> reconcile completed; screenshots in `docs/screenshots/` |
| Typed API boundary | VERIFIED | Local production server | `/api/v1/demo` returned 12 rejected bad and 12 passed clean fixtures; `/api/v1/evaluate` rejected `CP-R1-BAD` with the bound issue code |
| Branch and implementation commit | VERIFIED | Local Git and GitHub refs | `dev/giving-journey-os-initial-build`; implementation proof commit `6102237045c1f939ad93b189828b03d823d95c06` |
| Fresh-clone reproducibility | VERIFIED | Local clone of GitHub branch | Fresh clone of `6102237045c1f939ad93b189828b03d823d95c06`: `npm ci`, typecheck, lint, 5 files / 20 tests, build, and production API journey passed |
| Pull request | PENDING | GitHub | filled at closeout |
| Hosted CI | PENDING | GitHub Actions | one PR validation permitted; zero-step or billing-blocked is not green proof |
| Deployment | NOT AUTHORIZED | Provider | no deployment requested or performed |
| Supabase schema live | UNKNOWN | Provider | migration is source only; no project mutation performed |
| Authentication/payment/customer/revenue state | UNKNOWN | Provider/customer/payment authorities | not implemented or claimed |
| Commercial demand and outcomes | UNKNOWN | Customer/revenue evidence | hypotheses only |

## Corrected gap

The initiating dispatch named `C:\MDS` as the authority root. Live verification found it absent. Current canon at `C:\AGI` records `C:\AGI` as Tier 1; authority was reloaded there before mutation.

## Local verification transcript

The commands and exact results are recorded in [`verification.md`](verification.md). GitHub and provider states remain separate from this local proof.
