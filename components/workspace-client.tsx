"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Check, RotateCcw, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ControlResult } from "@/src/domain/contracts";
import type { ControlRequirement } from "@/src/domain/requirements";
import { advanceRecovery, type SyntheticJourney } from "@/src/domain/journey";

type ScenarioPair = {
  requirement: ControlRequirement;
  bad: ControlResult;
  good: ControlResult;
};

export function WorkspaceClient({ scenarios, journey }: { scenarios: ScenarioPair[]; journey: SyntheticJourney }) {
  const [selectedId, setSelectedId] = useState("CP-R1");
  const [mode, setMode] = useState<"bad" | "good">("bad");
  const [recovery, setRecovery] = useState(journey.recovery);
  const selected = useMemo(
    () => scenarios.find((scenario) => scenario.requirement.id === selectedId) ?? scenarios[0]!,
    [scenarios, selectedId],
  );
  const result = selected[mode];

  function runRollback() {
    setRecovery((current) => current.state === "READY"
      ? advanceRecovery(current, "EXECUTE", "ui-recovery-execute-v1", journey.recoveryObservation)
      : advanceRecovery(current, "RECONCILE", "ui-recovery-reconcile-v1"));
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[280px_minmax(0,1fr)_320px]">
      <aside className="panel p-3" aria-label="Control list">
        <div className="px-3 pb-3 pt-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">12 P0 controls</div>
        <div className="grid gap-1 sm:grid-cols-2 xl:grid-cols-1">
          {scenarios.map(({ requirement }) => (
            <button
              key={requirement.id}
              type="button"
              onClick={() => setSelectedId(requirement.id)}
              aria-pressed={selectedId === requirement.id}
              className={`min-h-12 rounded-xl px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] ${selectedId === requirement.id ? "bg-[var(--ink)] text-white" : "hover:bg-black/5"}`}
            >
              <span className="block text-[10px] font-bold uppercase tracking-widest opacity-70">{requirement.id}</span>
              <span className="block text-sm font-semibold">{requirement.title}</span>
            </button>
          ))}
        </div>
      </aside>

      <section className="panel overflow-hidden" aria-labelledby="workbench-heading">
        <div className="border-b border-[var(--line)] p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <Badge tone="neutral">{selected.requirement.detectorId}</Badge>
              <h1 id="workbench-heading" className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">{selected.requirement.title}</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">{selected.requirement.summary}</p>
            </div>
            <div className="inline-flex rounded-full border border-[var(--line)] bg-white p-1" aria-label="Fixture type">
              <Button variant={mode === "bad" ? "primary" : "ghost"} className="px-4" onClick={() => setMode("bad")}>Known-bad</Button>
              <Button variant={mode === "good" ? "primary" : "ghost"} className="px-4" onClick={() => setMode("good")}>Clean</Button>
            </div>
          </div>
        </div>

        <div className="grid gap-5 p-5 sm:p-7">
          <div className={`rounded-2xl border p-5 ${result.decision === "REJECT" ? "border-rose-300 bg-rose-50" : "border-emerald-300 bg-emerald-50"}`} role="status" aria-live="polite">
            <div className="flex items-center gap-3">
              {result.decision === "REJECT" ? <AlertTriangle className="size-5 text-rose-800" /> : <ShieldCheck className="size-5 text-emerald-800" />}
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--muted)]">Deterministic decision</p>
                <p className="text-xl font-black">{result.decision === "REJECT" ? "HELD — unsafe to advance" : "PASS — eligible for human review"}</p>
              </div>
            </div>
            {result.issueCode ? <code className="mt-4 block break-all rounded-lg bg-white/70 px-3 py-2 text-xs font-bold text-rose-950">{result.issueCode}</code> : null}
          </div>

          <div>
            <h2 className="text-sm font-bold">Decision trace</h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {result.trace.map((entry) => (
                <div key={entry.fact} className="flex min-h-11 items-center justify-between rounded-xl border border-[var(--line)] bg-white px-3 text-sm">
                  <span>{entry.fact}</span>
                  <span className={`flex items-center gap-1 text-xs font-bold ${entry.state === "PRESENT" ? "text-emerald-800" : "text-rose-800"}`}>
                    {entry.state === "PRESENT" ? <Check className="size-4" /> : <AlertTriangle className="size-4" />}{entry.state}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <details className="rounded-2xl border border-[var(--line)] bg-white p-4">
            <summary className="cursor-pointer text-sm font-bold">Inspect evidence receipt</summary>
            <dl className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
              <div><dt className="text-[var(--muted)]">Rule version</dt><dd className="mt-1 font-mono">{result.ruleVersion}</dd></div>
              <div><dt className="text-[var(--muted)]">Human authority</dt><dd className="mt-1 font-semibold">{selected.requirement.humanAuthority}</dd></div>
              <div className="sm:col-span-2"><dt className="text-[var(--muted)]">Evidence digest</dt><dd className="mt-1 break-all font-mono">{result.evidenceDigest}</dd></div>
            </dl>
          </details>
        </div>
      </section>

      <aside className="grid min-w-0 content-start gap-5">
        <section className="panel min-w-0 p-5">
          <Badge tone="unknown">Synthetic sandbox</Badge>
          <h2 className="mt-4 text-lg font-bold">Human authority stays visible</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">Controls can hold or admit evidence. They cannot approve claims, spend, activation, causality, or scale.</p>
          <div className="mt-4 rounded-xl bg-[var(--wash)] p-4 text-sm"><strong>Required authority</strong><span className="mt-1 block text-[var(--muted)]">{selected.requirement.humanAuthority}</span></div>
        </section>

        <section className="panel min-w-0 p-5" aria-labelledby="rollback-heading">
          <div className="flex items-center gap-2"><RotateCcw className="size-5" /><h2 id="rollback-heading" className="text-lg font-bold">Recovery drill</h2></div>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">A compensating change is distinct from the original and only succeeds after restored-state reconciliation.</p>
          <div className="my-4 flex items-center justify-between rounded-xl border border-[var(--line)] bg-white px-3 py-3">
            <span className="text-xs font-bold uppercase tracking-widest">State</span>
            <Badge tone={recovery.state === "RECONCILED" ? "good" : "unknown"}>{recovery.state}</Badge>
          </div>
          <dl className="mb-4 grid min-w-0 gap-2 text-xs">
            <div><dt className="text-[var(--muted)]">Dry run</dt><dd className="font-bold">{recovery.dryRunDecision}</dd></div>
            <div><dt className="text-[var(--muted)]">Independent approval</dt><dd className="font-bold">{recovery.approvedBy}</dd></div>
            <div className="min-w-0"><dt className="text-[var(--muted)]">Compensating change</dt><dd className="break-all font-mono">{recovery.compensatingChangeDigest}</dd></div>
          </dl>
          <Button variant="outline" className="w-full" onClick={runRollback} disabled={recovery.state === "RECONCILED"}>
            {recovery.state === "READY" ? "Execute rollback" : recovery.state === "ROLLED_BACK" ? "Reconcile restored state" : "Recovery proven"}
          </Button>
        </section>
      </aside>
    </div>
  );
}
