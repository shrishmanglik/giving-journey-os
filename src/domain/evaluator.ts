import { createHash } from "node:crypto";
import type { ControlFixture, ControlResult } from "./contracts";
import { fixtureSchema } from "./contracts";
import { CONTROL_FIXTURES } from "./fixtures";
import { requirementById } from "./requirements";

export type EvaluationOptions = { mutantDetectors?: ReadonlySet<string> };

const normalize = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(normalize);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([key, nested]) => [key, normalize(nested)]),
    );
  }
  return value;
};

export const digest = (value: unknown) =>
  createHash("sha256").update(JSON.stringify(normalize(value))).digest("hex");

export function evaluateFixture(
  input: ControlFixture,
  options: EvaluationOptions = {},
): ControlResult {
  const fixture = fixtureSchema.parse(input);
  const requirement = requirementById(fixture.requirementId);
  const exactDetector = fixture.detectorId === requirement.detectorId;
  const expectedFacts = [...requirement.requiredFacts].sort();
  const receivedFacts = Object.keys(fixture.facts).sort();
  const exactExpectedSet =
    expectedFacts.length === receivedFacts.length &&
    expectedFacts.every((fact, index) => fact === receivedFacts[index]);

  const mutated = options.mutantDetectors?.has(requirement.detectorId) ?? false;
  const trace = requirement.requiredFacts.map((fact) => ({
    fact,
    state: fixture.facts[fact] === true ? ("PRESENT" as const) : ("MISSING" as const),
  }));
  const missingFacts = trace
    .filter((entry) => entry.state === "MISSING")
    .map((entry) => entry.fact);
  const rejected = !mutated && (!exactDetector || !exactExpectedSet || missingFacts.length > 0);

  const result = {
    fixtureId: fixture.fixtureId,
    requirementId: fixture.requirementId,
    detectorId: fixture.detectorId,
    ruleVersion: "giving-journey-controls.v1" as const,
    decision: rejected ? ("REJECT" as const) : ("PASS" as const),
    issueCode: rejected ? requirement.issueCode : null,
    unresolvedUnknowns: rejected
      ? [
          ...(!exactDetector ? ["detector identity mismatch"] : []),
          ...(!exactExpectedSet ? ["expected fact set mismatch"] : []),
          ...missingFacts,
        ]
      : [],
    trace,
    inputDigest: digest(fixture),
  };
  return { ...result, evidenceDigest: digest(result) };
}

export function runControlSuite() {
  const results = CONTROL_FIXTURES.map((fixture) => evaluateFixture(fixture));
  const summary = {
    rejectedBad: results.filter((result) => result.decision === "REJECT").length,
    passedClean: results.filter((result) => result.decision === "PASS").length,
    total: results.length,
  };
  return {
    results,
    summary,
    normalizedDigest: digest({ results, summary }),
  };
}
