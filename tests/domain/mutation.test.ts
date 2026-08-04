import { describe, expect, it } from "vitest";
import { evaluateFixture } from "@/src/domain/evaluator";
import { CONTROL_FIXTURES } from "@/src/domain/fixtures";
import { CONTROL_REQUIREMENTS } from "@/src/domain/requirements";

describe("detector mutation health", () => {
  it.each(CONTROL_REQUIREMENTS)(
    "$detectorId is required for its known-bad control",
    (requirement) => {
      const bad = CONTROL_FIXTURES.find(
        (fixture) =>
          fixture.requirementId === requirement.id &&
          fixture.controlKind === "NEGATIVE",
      );
      expect(bad).toBeDefined();

      const restored = evaluateFixture(bad!);
      const mutated = evaluateFixture(bad!, {
        mutantDetectors: new Set([requirement.detectorId]),
      });

      expect(restored.decision).toBe("REJECT");
      expect(mutated.decision).toBe("PASS");
      expect(mutated.decision).not.toBe(bad!.expectedDecision);
    },
  );
});
