import { WorkspaceClient } from "@/components/workspace-client";
import { evaluateFixture } from "@/src/domain/evaluator";
import { CONTROL_FIXTURES } from "@/src/domain/fixtures";
import { CONTROL_REQUIREMENTS } from "@/src/domain/requirements";

export const metadata = { title: "Workspace" };

export default function WorkspacePage() {
  const scenarios = CONTROL_REQUIREMENTS.map((requirement) => {
    const badFixture = CONTROL_FIXTURES.find((fixture) => fixture.fixtureId === `${requirement.id}-BAD`)!;
    const goodFixture = CONTROL_FIXTURES.find((fixture) => fixture.fixtureId === `${requirement.id}-GOOD`)!;
    return { requirement, bad: evaluateFixture(badFixture), good: evaluateFixture(goodFixture) };
  });
  return (
    <div className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-7"><p className="eyebrow">Synthetic campaign-rule initiative</p><p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--muted)]">Exercise bad and clean evidence paths, inspect the deterministic receipt, and complete a compensating recovery without any provider write.</p></div>
      <WorkspaceClient scenarios={scenarios} />
    </div>
  );
}
