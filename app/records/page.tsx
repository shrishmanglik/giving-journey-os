import { Badge } from "@/components/ui/badge";
import { runSyntheticNotificationJourney } from "@/src/domain/journey";

export const metadata = { title: "Records" };

export default function RecordsPage() {
  const journey = runSyntheticNotificationJourney();
  return <div className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
    <p className="eyebrow">Versioned records</p>
    <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-6xl">Synthetic journey ledger</h1>
    <p className="mt-4 max-w-2xl text-[var(--muted)]">All records are deterministic fixtures. No donor, charity, customer, campaign, or employer data is present.</p>
    <div className="mt-10 grid gap-3">
      {journey.steps.map((step, index) => <article className="panel grid gap-3 p-5 sm:grid-cols-[100px_1fr_170px] sm:items-center" key={step.state}>
        <code className="text-xs font-bold">EVT-{String(index + 1).padStart(3, "0")}</code>
        <div><h2 className="font-bold">{step.state.replaceAll("_", " ")}</h2><p className="mt-1 text-sm text-[var(--muted)]">{step.evidence}</p><code className="mt-2 block truncate text-[10px] text-[var(--muted)]">{step.receiptDigest}</code></div>
        <Badge tone={step.state === "COMMERCIAL_HANDOFF_HELD" ? "unknown" : "good"}>{step.ownerRole}</Badge>
      </article>)}
    </div>
  </div>;
}
