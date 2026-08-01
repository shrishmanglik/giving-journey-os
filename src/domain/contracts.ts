import { z } from "zod";

export const requirementIdSchema = z.enum([
  "CP-R1", "CP-R2", "CP-R3", "CP-R4", "CP-R5", "CP-R6",
  "CP-R7", "CP-R8", "CP-R9", "CP-R10", "CP-R11", "CP-R12",
]);

export const fixtureSchema = z.object({
  schemaVersion: z.literal("v1"),
  fixtureId: z.string().regex(/^CP-R(?:[1-9]|1[0-2])-(?:BAD|GOOD)$/),
  tenantId: z.literal("synthetic-demo-tenant"),
  scopeId: z.literal("synthetic-campaign-rule"),
  requirementId: requirementIdSchema,
  detectorId: z.string().regex(/^DET-CP-R(?:[1-9]|1[0-2])$/),
  detectorInputContract: z.string().regex(/^CPR(?:[1-9]|1[0-2])Fixture\.v1$/),
  controlKind: z.enum(["NEGATIVE", "POSITIVE"]),
  synthetic: z.literal(true),
  scenario: z.string().min(20),
  facts: z.record(z.string(), z.boolean()),
  expectedDecision: z.enum(["REJECT", "PASS"]),
  expectedIssueCode: z.string().nullable(),
}).strict();

export type ControlFixture = z.infer<typeof fixtureSchema>;

export type DecisionTrace = {
  fact: string;
  state: "PRESENT" | "MISSING";
};

export type ControlResult = {
  fixtureId: string;
  requirementId: string;
  detectorId: string;
  ruleVersion: "giving-journey-controls.v1";
  decision: "REJECT" | "PASS";
  issueCode: string | null;
  unresolvedUnknowns: string[];
  trace: DecisionTrace[];
  inputDigest: string;
  evidenceDigest: string;
};
