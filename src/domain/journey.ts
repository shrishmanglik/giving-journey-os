import { digest } from "./evaluator";

export const JOURNEY_STEP_STATES = [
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
] as const;

export type JourneyStepState = (typeof JOURNEY_STEP_STATES)[number];

export type JourneyStep = {
  state: JourneyStepState;
  ownerRole: string;
  evidence: string;
  receiptDigest: string;
};

export type RecoveryState = "READY" | "ROLLED_BACK" | "RECONCILED";

export type RecoveryPlan = {
  recoveryId: string;
  state: RecoveryState;
  createdBy: string;
  approvedBy: string;
  approvalDigest: string;
  dryRunDecision: "PASS";
  originalChangeDigest: string;
  compensatingChangeDigest: string;
  expectedRestoredStateDigest: string;
  restoredStateDigest: string | null;
  affectedRecordIds: readonly ["synthetic-notification-rule"];
  observedAffectedRecordIds: readonly string[];
  providerReceiptDigest: string | null;
  reconciledRecordIds: readonly string[];
  appliedOperationKeys: readonly string[];
};

export type RecoveryObservation = {
  restoredStateDigest: string;
  affectedRecordIds: readonly string[];
  providerReceiptDigest: string;
};

export type SyntheticJourney = {
  schemaVersion: "v1";
  synthetic: true;
  journeyId: "synthetic-notification-rule-journey";
  stage: "POST_RELEASE_LEARNING_ACCEPTED";
  steps: readonly JourneyStep[];
  initiative: {
    goal: string;
    story: string;
    notificationRule: string;
    boundedAudience: string;
    dependency: { id: string; state: "RESOLVED" };
  };
  aiProposal: {
    sourceLinked: true;
    uncertaintyLabelled: true;
    executable: false;
    acceptedBy: "synthetic-product-manager-role";
  };
  release: {
    state: "ACCEPTED";
    featureFlag: "synthetic-notification-rule-v1";
    observedEligible: 6;
    observedDelivered: 6;
    missing: 0;
    duplicates: 0;
  };
  enablement: {
    state: "ACCEPTED";
    operatorRole: "synthetic-engineering-lead-role";
    limitations: readonly string[];
    supportPath: string;
  };
  commercialHandoff: {
    decision: "HELD";
    unknowns: readonly string[];
  };
  recovery: RecoveryPlan;
  recoveryObservation: RecoveryObservation;
  journeyDigest: string;
};

const makeStep = (
  state: JourneyStepState,
  ownerRole: string,
  evidence: string,
): JourneyStep => ({ state, ownerRole, evidence, receiptDigest: digest({ state, ownerRole, evidence }) });

export const recoveryApprovalDigest = (
  plan: Pick<RecoveryPlan, "recoveryId" | "approvedBy" | "createdBy" | "compensatingChangeDigest" | "expectedRestoredStateDigest" | "affectedRecordIds">,
) => digest({
  recoveryId: plan.recoveryId,
  approvedBy: plan.approvedBy,
  createdBy: plan.createdBy,
  compensatingChangeDigest: plan.compensatingChangeDigest,
  expectedRestoredStateDigest: plan.expectedRestoredStateDigest,
  affectedRecordIds: [...plan.affectedRecordIds].sort(),
});

export function runSyntheticNotificationJourney(): SyntheticJourney {
  const steps = [
    makeStep("INITIATIVE_ADMITTED", "synthetic-product-manager-role", "Bounded outcome, exclusions, risk, and stop authority accepted."),
    makeStep("GOAL_STORY_LINK_ACCEPTED", "synthetic-product-manager-role", "Goal version and notification story predecessor are bound."),
    makeStep("VERTICAL_SLICE_ACCEPTED", "synthetic-measurement-reviewer-role", "One audience-visible notification-rule increment is independently testable."),
    makeStep("STORY_READY", "synthetic-engineering-lead-role", "Bad/clean fixtures, failure behavior, telemetry, and reviewers resolve."),
    makeStep("DEPENDENCY_RESOLVED", "synthetic-operator-role", "Synthetic delivery-event contract is resolved before release."),
    makeStep("AI_PROPOSAL_ACCEPTED_BY_HUMAN", "synthetic-product-manager-role", "A source-linked proposal remains non-executable and is explicitly accepted."),
    makeStep("ACCEPTANCE_PASSED", "synthetic-independent-reviewer-role", "Known-bad, clean, mutation, and repeat controls pass."),
    makeStep("RELEASED", "synthetic-release-authority-role", "Accepted artifact and feature flag bind to an executable compensation plan."),
    makeStep("ROLLOUT_ACCEPTED", "synthetic-product-manager-role", "Six synthetic eligible records form the bounded cohort."),
    makeStep("ENABLEMENT_ACCEPTED", "synthetic-engineering-lead-role", "Operator limitations, support path, and recovery instructions are acknowledged."),
    makeStep("POST_RELEASE_LEARNING_ACCEPTED", "synthetic-measurement-reviewer-role", "Expected six and observed six reconcile with zero missing or duplicate records."),
    makeStep("COMMERCIAL_HANDOFF_HELD", "synthetic-commercial-owner-role", "No collected revenue or paid repeat decision exists."),
  ] as const;

  const originalChangeDigest = digest({ rule: "synthetic-notification-rule-v1", enabled: true });
  const compensatingChangeDigest = digest({ rule: "synthetic-notification-rule-v1", enabled: false });
  const expectedRestoredStateDigest = digest({ rule: "synthetic-notification-rule-v1", enabled: false, delivered: 0 });
  const recoveryWithoutApproval: Omit<RecoveryPlan, "approvalDigest"> = {
    recoveryId: "recovery-synthetic-notification-rule-v1",
    state: "READY",
    createdBy: "synthetic-operator-role",
    approvedBy: "synthetic-product-manager-role",
    dryRunDecision: "PASS",
    originalChangeDigest,
    compensatingChangeDigest,
    expectedRestoredStateDigest,
    restoredStateDigest: null,
    affectedRecordIds: ["synthetic-notification-rule"],
    observedAffectedRecordIds: [],
    providerReceiptDigest: null,
    reconciledRecordIds: [],
    appliedOperationKeys: [],
  };
  const recovery: RecoveryPlan = {
    ...recoveryWithoutApproval,
    approvalDigest: recoveryApprovalDigest(recoveryWithoutApproval),
  };
  const observedRestoredState = { rule: "synthetic-notification-rule-v1", enabled: false, delivered: 0 };
  const recoveryObservation: RecoveryObservation = {
    restoredStateDigest: digest(observedRestoredState),
    affectedRecordIds: ["synthetic-notification-rule"],
    providerReceiptDigest: digest({ adapter: "synthetic-provider-observer.v1", observedRestoredState, affectedRecordIds: ["synthetic-notification-rule"] }),
  };
  const withoutDigest = {
    schemaVersion: "v1" as const,
    synthetic: true as const,
    journeyId: "synthetic-notification-rule-journey" as const,
    stage: "POST_RELEASE_LEARNING_ACCEPTED" as const,
    steps,
    initiative: {
      goal: "Observe whether one bounded synthetic cohort receives the intended notification-rule behavior.",
      story: "As an opted-in synthetic record, apply one versioned notification rule exactly once.",
      notificationRule: "synthetic-notification-rule-v1",
      boundedAudience: "six synthetic eligible records",
      dependency: { id: "synthetic-delivery-event-contract", state: "RESOLVED" as const },
    },
    aiProposal: {
      sourceLinked: true as const,
      uncertaintyLabelled: true as const,
      executable: false as const,
      acceptedBy: "synthetic-product-manager-role" as const,
    },
    release: {
      state: "ACCEPTED" as const,
      featureFlag: "synthetic-notification-rule-v1" as const,
      observedEligible: 6 as const,
      observedDelivered: 6 as const,
      missing: 0 as const,
      duplicates: 0 as const,
    },
    enablement: {
      state: "ACCEPTED" as const,
      operatorRole: "synthetic-engineering-lead-role" as const,
      limitations: ["Synthetic data only", "No provider write", "No causality claim"],
      supportPath: "Follow the versioned operator recovery drill.",
    },
    commercialHandoff: {
      decision: "HELD" as const,
      unknowns: ["collected revenue", "observed delivery cost", "paid repeat decision"],
    },
    recovery,
    recoveryObservation,
  };
  return { ...withoutDigest, journeyDigest: digest(withoutDigest) };
}

export function advanceRecovery(
  plan: RecoveryPlan,
  action: "EXECUTE" | "RECONCILE",
  operationKey: string,
  observation?: RecoveryObservation,
): RecoveryPlan {
  if (plan.appliedOperationKeys.includes(operationKey)) return plan;
  if (plan.approvedBy === plan.createdBy) {
    throw new Error("Recovery requires independent approval.");
  }
  if (plan.approvalDigest !== recoveryApprovalDigest(plan)) throw new Error("Recovery approval digest mismatch.");
  if (plan.originalChangeDigest === plan.compensatingChangeDigest || plan.dryRunDecision !== "PASS") {
    throw new Error("Compensating change or dry-run contract is invalid.");
  }

  if (action === "EXECUTE") {
    if (plan.state !== "READY") throw new Error("Recovery execution requires READY state.");
    if (!observation?.providerReceiptDigest) throw new Error("Recovery requires an observed provider receipt.");
    return {
      ...plan,
      state: "ROLLED_BACK",
      restoredStateDigest: observation.restoredStateDigest,
      observedAffectedRecordIds: [...observation.affectedRecordIds],
      providerReceiptDigest: observation.providerReceiptDigest,
      appliedOperationKeys: [...plan.appliedOperationKeys, operationKey],
    };
  }

  if (plan.state !== "ROLLED_BACK") throw new Error("Reconciliation requires ROLLED_BACK state.");
  if (plan.restoredStateDigest !== plan.expectedRestoredStateDigest) {
    throw new Error("Recovery restored-state digest mismatch.");
  }
  const expected = [...plan.affectedRecordIds].sort();
  const observed = [...plan.observedAffectedRecordIds].sort();
  if (expected.join("|") !== observed.join("|")) throw new Error("Recovery affected-set reconciliation failed.");
  return {
    ...plan,
    state: "RECONCILED",
    reconciledRecordIds: observed,
    appliedOperationKeys: [...plan.appliedOperationKeys, operationKey],
  };
}
