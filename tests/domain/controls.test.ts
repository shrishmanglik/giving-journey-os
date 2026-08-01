import { describe, expect, it } from "vitest";
import { evaluateFixture, runControlSuite } from "@/src/domain/evaluator";
import { CONTROL_FIXTURES } from "@/src/domain/fixtures";
import { CONTROL_REQUIREMENTS } from "@/src/domain/requirements";

describe("the 12 deterministic P0 controls", () => {
  it("ships exactly one parseable bad and clean fixture per requirement", () => {
    expect(CONTROL_REQUIREMENTS).toHaveLength(12);
    expect(CONTROL_FIXTURES).toHaveLength(24);
    for (const requirement of CONTROL_REQUIREMENTS) {
      const fixtures = CONTROL_FIXTURES.filter(
        (fixture) => fixture.requirementId === requirement.id,
      );
      expect(fixtures.map((fixture) => fixture.controlKind).sort()).toEqual([
        "NEGATIVE",
        "POSITIVE",
      ]);
      expect(fixtures.every((fixture) => fixture.synthetic)).toBe(true);
    }
  });

  it("rejects every known-bad fixture with the named issue and passes every clean fixture", () => {
    for (const fixture of CONTROL_FIXTURES) {
      const result = evaluateFixture(fixture);
      if (fixture.controlKind === "NEGATIVE") {
        expect(result.decision, fixture.fixtureId).toBe("REJECT");
        expect(result.issueCode, fixture.fixtureId).toBe(fixture.expectedIssueCode);
      } else {
        expect(result.decision, fixture.fixtureId).toBe("PASS");
        expect(result.issueCode, fixture.fixtureId).toBeNull();
      }
    }
  });

  it("returns byte-identical normalized decision and evidence digests on two runs", () => {
    const first = runControlSuite();
    const second = runControlSuite();
    expect(first.normalizedDigest).toBe(second.normalizedDigest);
    expect(first.results).toEqual(second.results);
    expect(first.summary).toEqual({ rejectedBad: 12, passedClean: 12, total: 24 });
  });
});
