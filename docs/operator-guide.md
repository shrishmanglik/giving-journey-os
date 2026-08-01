# Operator guide

## Run the synthetic journey

1. Start the app with `npm run dev` and open `/workspace`.
2. Select any P0 control and keep `Known-bad` active.
3. Confirm the decision is `HELD` with the named issue code and a missing fact in the trace.
4. Select `Clean`; confirm it becomes eligible for human review, not automatically authorized.
5. Execute the recovery drill, then reconcile the restored state.
6. Open `/proof` and inspect the rule version and suite digest.

## Failure response

- Invalid API input returns `INVALID_FIXTURE` with field paths and no raw internal exception.
- A missing, false, unexpected, or misbound expected fact rejects the control.
- A zero eligible denominator stays `UNKNOWN`; it cannot become a healthy rate.
- A failed or indeterminate external operation must freeze action and reconcile before retry.

## Rollback

This build has no external effects. For a future provider-backed change: freeze the unsafe action, verify the last accepted target state, dry-run a distinct compensating change, obtain independent approval, execute once with an idempotency key, reconcile the complete affected set, then record an immutable receipt.

## Authority

The operator may inspect evidence and prepare decisions. External communication, spend, channel activation, causal interpretation, privacy acceptance, scale, and commercial claims require their named human authority.
