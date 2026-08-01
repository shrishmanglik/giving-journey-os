import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { WorkspaceClient } from "@/components/workspace-client";
import { evaluateFixture } from "@/src/domain/evaluator";
import { CONTROL_FIXTURES } from "@/src/domain/fixtures";
import { CONTROL_REQUIREMENTS } from "@/src/domain/requirements";
import { runSyntheticNotificationJourney } from "@/src/domain/journey";

const requirement = CONTROL_REQUIREMENTS[0]!;
const scenarios = [{
  requirement,
  bad: evaluateFixture(CONTROL_FIXTURES.find((fixture) => fixture.fixtureId === "CP-R1-BAD")!),
  good: evaluateFixture(CONTROL_FIXTURES.find((fixture) => fixture.fixtureId === "CP-R1-GOOD")!),
}];

describe("workspace journey", () => {
  it("moves from held evidence to clean review and completes recovery", async () => {
    const user = userEvent.setup();
    render(<WorkspaceClient scenarios={scenarios} journey={runSyntheticNotificationJourney()} />);
    expect(screen.getByText("HELD — unsafe to advance")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Clean" }));
    expect(screen.getByText("PASS — eligible for human review")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Execute rollback" }));
    expect(screen.getByText("ROLLED_BACK")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Reconcile restored state" }));
    expect(screen.getByText("RECONCILED")).toBeInTheDocument();
  });
});
