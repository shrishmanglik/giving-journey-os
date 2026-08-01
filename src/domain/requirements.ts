export type RequirementId =
  | "CP-R1"
  | "CP-R2"
  | "CP-R3"
  | "CP-R4"
  | "CP-R5"
  | "CP-R6"
  | "CP-R7"
  | "CP-R8"
  | "CP-R9"
  | "CP-R10"
  | "CP-R11"
  | "CP-R12";

export type DetectorId = `DET-${RequirementId}`;

export type ControlRequirement = {
  id: RequirementId;
  detectorId: DetectorId;
  title: string;
  issueCode: string;
  summary: string;
  requiredFacts: readonly string[];
  badScenario: string;
  goodScenario: string;
  humanAuthority: string;
};

export const CONTROL_REQUIREMENTS: readonly ControlRequirement[] = [
  {
    id: "CP-R1",
    detectorId: "DET-CP-R1",
    title: "Initiative authority & scope",
    issueCode: "INITIATIVE_AUTHORITY_OR_SCOPE_MISSING",
    summary: "A bounded initiative needs an outcome, owners, exclusions, risk, and stop authority.",
    requiredFacts: ["sourceDirection", "growthOutcome", "namedOwners", "exclusions", "riskClass", "stopAuthority"],
    badScenario: "An unowned multi-team request with no growth outcome or measurement integrity authority is proposed.",
    goodScenario: "One bounded campaign initiative has source direction, outcome, owners, exclusions, risk class, and stop authority.",
    humanAuthority: "Product Manager",
  },
  {
    id: "CP-R2",
    detectorId: "DET-CP-R2",
    title: "Question-to-metric traceability",
    issueCode: "QUESTION_TO_METRIC_TRACEABILITY_MISSING",
    summary: "Every experiment resolves to an accepted goal version and predecessor chain.",
    requiredFacts: ["acceptedGoalVersion", "rationale", "scopeDigest", "predecessorLink"],
    badScenario: "A copied campaign brief has no goal, rationale, source version, or supersession link.",
    goodScenario: "The experiment binds one accepted goal version, rationale, scope digest, and predecessor.",
    humanAuthority: "Product Manager",
  },
  {
    id: "CP-R3",
    detectorId: "DET-CP-R3",
    title: "Channel experiment contract",
    issueCode: "CHANNEL_EXPERIMENT_CONTRACT_INVALID",
    summary: "A testable audience increment cannot hide a cross-channel dependency.",
    requiredFacts: ["boundedIncrement", "dependenciesNamed", "learningObjective", "exclusions", "independentAcceptance"],
    badScenario: "A large initiative is divided by channel-function layer with a hidden cross-channel dependency and no observable audience increment.",
    goodScenario: "A bounded customer-visible experiment names dependencies, learning objective, exclusions, and independent acceptance.",
    humanAuthority: "Measurement reviewer",
  },
  {
    id: "CP-R4",
    detectorId: "DET-CP-R4",
    title: "Experiment readiness",
    issueCode: "EXPERIMENT_READINESS_INCOMPLETE",
    summary: "READY requires observable acceptance plus failure, recovery, telemetry, and review states.",
    requiredFacts: ["observableAcceptance", "fixturePair", "failureRecoveryStates", "instrumentation", "assumptions", "reviewers"],
    badScenario: "An experiment is marked ready because it has a description and estimate while error, retry, permission, and empty states are absent.",
    goodScenario: "The experiment contains observable acceptance, bad and clean fixtures, failure and recovery states, instrumentation, assumptions, and reviewers.",
    humanAuthority: "Readiness reviewers",
  },
  {
    id: "CP-R5",
    detectorId: "DET-CP-R5",
    title: "Dependency control",
    issueCode: "DEPENDENCY_CONTROL_INCOMPLETE",
    summary: "A blocker changes commitment and forecast; it is never an informational comment.",
    requiredFacts: ["owner", "requiredBy", "state", "evidence", "escalationPath", "commitmentHeld"],
    badScenario: "An external dependency is listed in comments with no owner or effect on committed scope.",
    goodScenario: "The dependency has owner, due date, state, evidence, escalation path, and the affected experiment is held from commitment.",
    humanAuthority: "Campaign owner",
  },
  {
    id: "CP-R6",
    detectorId: "DET-CP-R6",
    title: "Privacy boundary",
    issueCode: "RESTRICTED_DATA_OR_AUTHORITY_VIOLATION",
    summary: "Restricted production data never enters a shared fixture or model prompt without authority.",
    requiredFacts: ["syntheticOnly", "noRealIdentity", "classified", "purposeBound", "tenantScoped", "accessControlled", "approved"],
    badScenario: "Production customer video and health details are copied into a shared test or model prompt.",
    goodScenario: "A synthetic fixture with no real identity is classified, purpose-bound, tenant-scoped, access-controlled, and approved.",
    humanAuthority: "Privacy owner",
  },
  {
    id: "CP-R7",
    detectorId: "DET-CP-R7",
    title: "Bounded AI proposal",
    issueCode: "AI_AUTHORITY_BOUNDARY_VIOLATION",
    summary: "AI can propose; named humans retain growth meaning, readiness, and release authority.",
    requiredFacts: ["sourceLinked", "uncertaintyLabelled", "productReview", "measurementReview", "nonExecutable"],
    badScenario: "An AI-generated experiment and growth interpretation are auto-approved and released because the completeness score is high.",
    goodScenario: "The AI proposal is source-linked, uncertainty-labelled, reviewed by named product and measurement integrity authorities, and remains non-executable until accepted.",
    humanAuthority: "Product and measurement authorities",
  },
  {
    id: "CP-R8",
    detectorId: "DET-CP-R8",
    title: "Acceptance & detector health",
    issueCode: "ACCEPTANCE_OR_DETECTOR_HEALTH_INVALID",
    summary: "Known-bad, clean, detector health, observed behaviour, and repeat digests all resolve.",
    requiredFacts: ["badFixtureRejected", "cleanFixturePassed", "detectorHealthVerified", "conversionBehaviorObserved", "repeatDigestsMatch"],
    badScenario: "Only the happy path runs; a stubbed detector returns no errors and the build is declared accepted.",
    goodScenario: "Known-bad fails, clean passes, measurement health is proven, conversion behaviour matches, and two runs yield identical digests.",
    humanAuthority: "Independent acceptance reviewer",
  },
  {
    id: "CP-R9",
    detectorId: "DET-CP-R9",
    title: "Activation & recovery",
    issueCode: "RELEASE_OR_ROLLBACK_CONTRACT_INVALID",
    summary: "Platform delivery is not activation success; accepted artifacts, conversion, and rollback must bind.",
    requiredFacts: ["acceptedArtifacts", "boundedCohort", "conversionCheck", "compensatingChange", "restoredState", "reconciled"],
    badScenario: "A successful platform-delivery status is treated as campaign activation success with no conversion check or executable rollback.",
    goodScenario: "The campaign activation binds accepted artifacts and cohort, then a compensating rollback restores and reconciles the prior accepted state.",
    humanAuthority: "Activation and rollback authorities",
  },
  {
    id: "CP-R10",
    detectorId: "DET-CP-R10",
    title: "Audience expansion & enablement",
    issueCode: "AUDIENCE_EXPANSION_OR_ENABLEMENT_NOT_READY",
    summary: "Expansion is held until communication, training, support, limitations, and guardrails resolve.",
    requiredFacts: ["boundedCohort", "communicationApproved", "trainingComplete", "entitlementReady", "supportReady", "limitationsNamed", "guardrailsObserved", "expansionDecision"],
    badScenario: "Marketing announces broad availability before support, permissions, and rollback paths are ready.",
    goodScenario: "A bounded cohort has approved communication, training, entitlement, support, measurementLimitations, guardrails, and an expansion decision.",
    humanAuthority: "Product Manager",
  },
  {
    id: "CP-R11",
    detectorId: "DET-CP-R11",
    title: "Observation reconciliation",
    issueCode: "CAMPAIGN_OBSERVATION_RECONCILIATION_INVALID",
    summary: "A rate with zero eligible records is UNKNOWN, never healthy.",
    requiredFacts: ["expectedSet", "eligibleDenominator", "observedSet", "missingExplicit", "duplicatesExplicit", "delaysExplicit", "failuresExplicit", "growthAction"],
    badScenario: "A dashboard shows a good rate while the conversion tracker received zero eligible records.",
    goodScenario: "Expected and observed counts reconcile; missing, duplicate, delayed, and failed events are explicit and growth action is recorded.",
    humanAuthority: "Measurement owner",
  },
  {
    id: "CP-R12",
    detectorId: "DET-CP-R12",
    title: "Commercial & handoff gate",
    issueCode: "COMMERCIAL_OR_HANDOFF_EVIDENCE_MISSING",
    summary: "A polished demo is not demand, margin, adoption, or readiness evidence.",
    requiredFacts: ["collectedRevenue", "observedCost", "acceptedOutcome", "nonBuilderOperation", "recoveryProof", "repeatOrStopDecision"],
    badScenario: "A polished demonstration and verbal interest are counted as demand, margin, adoption, and product readiness.",
    goodScenario: "Collected revenue, observed cost, accepted outcome, non-builder operation and recovery, and a paid repeat or stop decision are recorded.",
    humanAuthority: "Commercial owner",
  },
] as const;

export const requirementById = (id: RequirementId) => {
  const requirement = CONTROL_REQUIREMENTS.find((item) => item.id === id);
  if (!requirement) throw new Error(`Unknown requirement: ${id}`);
  return requirement;
};
