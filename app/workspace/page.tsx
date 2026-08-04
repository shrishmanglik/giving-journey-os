import { WorkspaceClient } from "@/components/workspace-client";
import { evaluateFixture } from "@/src/domain/evaluator";
import { CONTROL_FIXTURES } from "@/src/domain/fixtures";
import { runSyntheticNotificationJourney } from "@/src/domain/journey";
import { CONTROL_REQUIREMENTS } from "@/src/domain/requirements";

export const metadata = { title: "Workspace" };

export default function WorkspacePage() {
  const journey = runSyntheticNotificationJourney();
  const scenarios = CONTROL_REQUIREMENTS.map((requirement) => {
    const badFixture = CONTROL_FIXTURES.find((fixture) => fixture.fixtureId === `${requirement.id}-BAD`)!;
    const goodFixture = CONTROL_FIXTURES.find((fixture) => fixture.fixtureId === `${requirement.id}-GOOD`)!;
    return { requirement, bad: evaluateFixture(badFixture), good: evaluateFixture(goodFixture) };
  });
  return (
    <div className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-7"><p className="eyebrow">Synthetic campaign-rule initiative</p><p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--muted)]">Exercise bad and clean evidence paths, inspect the deterministic receipt, and complete a compensating recovery without any provider write.</p></div>
      <section className="panel mb-5 p-5 sm:p-7" aria-labelledby="vertical-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><p className="eyebrow">Complete vertical</p><h1 id="vertical-heading" className="mt-2 text-2xl font-bold tracking-tight">Goal → story → release → learning</h1></div>
          <span className="rounded-full bg-emerald-100 px-3 py-2 text-xs font-bold text-emerald-900">POST-RELEASE LEARNING ACCEPTED</span>
        </div>
        <ol className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {journey.steps.map((step, index) => (
            <li key={step.state} className="rounded-xl border border-[var(--line)] bg-white p-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-[var(--muted)]">{String(index + 1).padStart(2, "0")}</span>
              <p className="mt-1 text-xs font-bold">{step.state.replaceAll("_", " ")}</p>
              <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{step.ownerRole}</p>
            </li>
          ))}
        </ol>
      </section>
      <WorkspaceClient scenarios={scenarios} journey={journey} />
    </div>
  );
}
