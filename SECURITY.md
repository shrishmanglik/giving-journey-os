# Security and privacy

## Current boundary

The runnable application uses repository-owned synthetic fixtures only. It contains no credentials, donor records, charity records, customer data, production campaign data, live webhooks, provider connection, or runtime AI call.

## Controls

- Strict Zod validation at the HTTP boundary.
- Exact detector, tenant, scope, and expected-fact binding.
- SHA-256 input and evidence receipts.
- Synthetic-only fixtures with explicit labels.
- No autonomous external mutation.
- Supabase design enables and forces RLS on every application table.
- Evidence and audit records are append-only for ordinary authenticated roles.
- GitHub Actions has read-only repository permissions and one PR validation trigger.

## Reporting a vulnerability

Open a private GitHub security advisory for this repository. Do not include credentials, personal data, or live customer material in an issue.

## Unknowns

Live Supabase policy behaviour, deployment configuration, authentication, data residency, retention approval, subprocessor approval, and provider security posture are UNKNOWN because no production provider is connected or authorized by this build.
