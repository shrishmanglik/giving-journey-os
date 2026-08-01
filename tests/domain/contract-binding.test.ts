import { describe, expect, it } from "vitest";
import { fixtureSchema } from "@/src/domain/contracts";
import { CONTROL_FIXTURES } from "@/src/domain/fixtures";
import { CONTROL_REQUIREMENTS } from "@/src/domain/requirements";

describe("governed detector registry and fixture binding", () => {
  it("uses the blueprint issue codes exactly", () => {
    expect(Object.fromEntries(CONTROL_REQUIREMENTS.map(({ id, issueCode }) => [id, issueCode]))).toEqual({
      "CP-R1": "INITIATIVE_AUTHORITY_OR_SCOPE_MISSING",
      "CP-R2": "GOAL_TO_STORY_TRACEABILITY_MISSING",
      "CP-R3": "VERTICAL_SLICE_CONTRACT_INVALID",
      "CP-R4": "STORY_READINESS_INCOMPLETE",
      "CP-R5": "DEPENDENCY_CONTROL_INCOMPLETE",
      "CP-R6": "RESTRICTED_DATA_OR_AUTHORITY_VIOLATION",
      "CP-R7": "AI_AUTHORITY_BOUNDARY_VIOLATION",
      "CP-R8": "ACCEPTANCE_OR_DETECTOR_HEALTH_INVALID",
      "CP-R9": "RELEASE_OR_ROLLBACK_CONTRACT_INVALID",
      "CP-R10": "ROLLOUT_OR_ENABLEMENT_NOT_READY",
      "CP-R11": "POST_RELEASE_RECONCILIATION_INVALID",
      "CP-R12": "COMMERCIAL_OR_HANDOFF_EVIDENCE_MISSING",
    });
  });

  it.each([
    ["fixtureId", "CP-R1-GOOD"],
    ["detectorInputContract", "CPR1Fixture.v1"],
    ["controlKind", "NEGATIVE"],
    ["expectedDecision", "REJECT"],
    ["expectedIssueCode", "COMMERCIAL_OR_HANDOFF_EVIDENCE_MISSING"],
  ] as const)("rejects a fixture whose %s is misbound", (field, value) => {
    const fixture = CONTROL_FIXTURES.find(({ fixtureId }) => fixtureId === "CP-R12-GOOD")!;
    expect(() => fixtureSchema.parse({ ...fixture, [field]: value })).toThrow();
  });
});
