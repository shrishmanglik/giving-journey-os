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
    const rolledBack = advanceRecovery(journey.recovery, "EXECUTE", "op-recovery-001");
    const replay = advanceRecovery(rolledBack, "EXECUTE", "op-recovery-001");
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
    const rolledBack = advanceRecovery(journey.recovery, "EXECUTE", "op-recovery-002");
    expect(() => advanceRecovery({ ...rolledBack, restoredStateDigest: "tampered" }, "RECONCILE", "op-reconcile-002"))
      .toThrow("restored-state digest mismatch");
  });
});
