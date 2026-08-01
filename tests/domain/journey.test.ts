import { describe, expect, it } from "vitest";
import {
  advanceRecovery,
  runSyntheticNotificationJourney,
} from "@/src/domain/journey";

describe("synthetic notification-rule vertical", () => {
  it("traverses the typed goal-to-post-release workflow in dependency order", () => {
    const journey = runSyntheticNotificationJourney();
    expect(journey.stage).toBe("POST_RELEASE_LEARNING_ACCEPTED");
    expect(journey.steps.map(({ state }) => state)).toEqual([
      "INITIATIVE_ADMITTED",
      "GOAL_STORY_LINK_ACCEPTED",
      "VERTICAL_SLICE_ACCEPTED",
      "STORY_READY",
      "DEPENDENCY_RESOLVED",
      "AI_PROPOSAL_ACCEPTED_BY_HUMAN",
      "ACCEPTANCE_PASSED",
      "RELEASED",
      "ROLLOUT_ACCEPTED",
      "ENABLEMENT_ACCEPTED",
      "POST_RELEASE_LEARNING_ACCEPTED",
      "COMMERCIAL_HANDOFF_HELD",
    ]);
    expect(journey.aiProposal.executable).toBe(false);
    expect(journey.commercialHandoff.decision).toBe("HELD");
    expect(journey.commercialHandoff.unknowns).toContain("paid repeat decision");
  });

  it("executes an approved compensating change idempotently and reconciles the restored digest", () => {
    const journey = runSyntheticNotificationJourney();
    const observation = {
      restoredStateDigest: journey.recovery.expectedRestoredStateDigest,
      affectedRecordIds: ["synthetic-notification-rule"],
      providerReceiptDigest: "synthetic-provider-receipt-001",
    };
    const rolledBack = advanceRecovery(journey.recovery, "EXECUTE", "op-recovery-001", observation);
    const replay = advanceRecovery(rolledBack, "EXECUTE", "op-recovery-001", observation);
    const reconciled = advanceRecovery(replay, "RECONCILE", "op-reconcile-001");

    expect(rolledBack.state).toBe("ROLLED_BACK");
    expect(replay).toEqual(rolledBack);
    expect(reconciled.state).toBe("RECONCILED");
    expect(reconciled.restoredStateDigest).toBe(reconciled.expectedRestoredStateDigest);
    expect(reconciled.compensatingChangeDigest).not.toBe(reconciled.originalChangeDigest);
    expect(reconciled.approvedBy).not.toBe(reconciled.createdBy);
  });

  it("fails closed when recovery approval or restored-state evidence is invalid", () => {
    const journey = runSyntheticNotificationJourney();
    expect(() => advanceRecovery({ ...journey.recovery, approvedBy: journey.recovery.createdBy }, "EXECUTE", "op-spoof"))
      .toThrow("independent approval");
    expect(() => advanceRecovery({ ...journey.recovery, approvalDigest: "present-but-misbound" }, "EXECUTE", "op-misbound", {
      restoredStateDigest: journey.recovery.expectedRestoredStateDigest,
      affectedRecordIds: ["synthetic-notification-rule"],
      providerReceiptDigest: "synthetic-provider-receipt-misbound",
    })).toThrow("approval digest mismatch");
    const rolledBack = advanceRecovery(journey.recovery, "EXECUTE", "op-recovery-002", {
      restoredStateDigest: journey.recovery.expectedRestoredStateDigest,
      affectedRecordIds: ["synthetic-notification-rule"],
      providerReceiptDigest: "synthetic-provider-receipt-002",
    });
    expect(() => advanceRecovery({ ...rolledBack, restoredStateDigest: "tampered" }, "RECONCILE", "op-reconcile-002"))
      .toThrow("restored-state digest mismatch");
  });

  it("reconciles independently observed state and affected records, not expected values", () => {
    const journey = runSyntheticNotificationJourney();
    const wrongState = advanceRecovery(journey.recovery, "EXECUTE", "op-wrong-state", {
      restoredStateDigest: "observed-wrong-state",
      affectedRecordIds: ["synthetic-notification-rule"],
      providerReceiptDigest: "synthetic-provider-receipt-wrong-state",
    });
    expect(() => advanceRecovery(wrongState, "RECONCILE", "op-wrong-state-reconcile"))
      .toThrow("restored-state digest mismatch");

    const incompleteSet = advanceRecovery(journey.recovery, "EXECUTE", "op-incomplete-set", {
      restoredStateDigest: journey.recovery.expectedRestoredStateDigest,
      affectedRecordIds: [],
      providerReceiptDigest: "synthetic-provider-receipt-incomplete-set",
    });
    expect(() => advanceRecovery(incompleteSet, "RECONCILE", "op-incomplete-set-reconcile"))
      .toThrow("affected-set reconciliation failed");
  });
});
