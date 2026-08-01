import { fixtureSchema, type ControlFixture } from "./contracts";
import { CONTROL_REQUIREMENTS } from "./requirements";

const makeFixtures = (): ControlFixture[] =>
  CONTROL_REQUIREMENTS.flatMap((requirement) => {
    const cleanFacts = Object.fromEntries(
      requirement.requiredFacts.map((fact) => [fact, true]),
    );
    const badFacts = { ...cleanFacts, [requirement.requiredFacts[0]!]: false };
    const number = requirement.id.replace("CP-R", "");

    return [
      fixtureSchema.parse({
        schemaVersion: "v1",
        fixtureId: `${requirement.id}-BAD`,
        tenantId: "synthetic-demo-tenant",
        scopeId: "synthetic-campaign-rule",
        requirementId: requirement.id,
        detectorId: requirement.detectorId,
        detectorInputContract: `CPR${number}Fixture.v1`,
        controlKind: "NEGATIVE",
        synthetic: true,
        scenario: requirement.badScenario,
        facts: badFacts,
        expectedDecision: "REJECT",
        expectedIssueCode: requirement.issueCode,
      }),
      fixtureSchema.parse({
        schemaVersion: "v1",
        fixtureId: `${requirement.id}-GOOD`,
        tenantId: "synthetic-demo-tenant",
        scopeId: "synthetic-campaign-rule",
        requirementId: requirement.id,
        detectorId: requirement.detectorId,
        detectorInputContract: `CPR${number}Fixture.v1`,
        controlKind: "POSITIVE",
        synthetic: true,
        scenario: requirement.goodScenario,
        facts: cleanFacts,
        expectedDecision: "PASS",
        expectedIssueCode: null,
      }),
    ];
  });

export const CONTROL_FIXTURES = makeFixtures();
