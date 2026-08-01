// @vitest-environment node
import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/v1/evaluate/route";
import { CONTROL_FIXTURES } from "@/src/domain/fixtures";

const requestFor = (body: unknown) => new Request("http://local.test/api/v1/evaluate", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify(body),
});

describe("POST /api/v1/evaluate", () => {
  it("returns a bound rejection receipt for a valid known-bad fixture", async () => {
    const fixture = CONTROL_FIXTURES.find(({ fixtureId }) => fixtureId === "CP-R1-BAD")!;
    const response = await POST(requestFor(fixture));
    const payload = await response.json();
    expect(response.status).toBe(200);
    expect(payload.result).toMatchObject({
      fixtureId: "CP-R1-BAD",
      requirementId: "CP-R1",
      detectorId: "DET-CP-R1",
      decision: "REJECT",
      issueCode: "INITIATIVE_AUTHORITY_OR_SCOPE_MISSING",
    });
  });

  it("returns 400 and no decision receipt for cross-bound metadata", async () => {
    const fixture = CONTROL_FIXTURES.find(({ fixtureId }) => fixtureId === "CP-R12-GOOD")!;
    const response = await POST(requestFor({
      ...fixture,
      fixtureId: "CP-R1-GOOD",
      detectorInputContract: "CPR1Fixture.v1",
      controlKind: "NEGATIVE",
      expectedDecision: "REJECT",
      expectedIssueCode: "COMMERCIAL_OR_HANDOFF_EVIDENCE_MISSING",
    }));
    const payload = await response.json();
    expect(response.status).toBe(400);
    expect(payload).not.toHaveProperty("result");
    expect(payload.error.code).toBe("INVALID_FIXTURE");
    expect(payload.error.retryable).toBe(false);
  });
});
