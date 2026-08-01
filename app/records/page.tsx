import { Badge } from "@/components/ui/badge";
const records = [
  ["SRC-001", "Source evidence", "ACTIVE", "Synthetic claim-source manifest"],
  ["AUD-001", "Audience definition", "ACTIVE", "Bounded, consent-aware synthetic cohort"],
  ["EXP-001", "Channel experiment", "HELD", "Missing conversion reconciliation"],
  ["RBK-001", "Rollback plan", "READY", "Compensating change dry-run recorded"],
  ["OBS-001", "Campaign observation", "UNKNOWN", "Eligible denominator is zero"],
] as const;
export const metadata = { title: "Records" };
export default function RecordsPage(){return <div className="mx-auto max-w-6xl px-5 py-12 lg:px-8"><p className="eyebrow">Versioned records</p><h1 className="mt-3 text-4xl font-black tracking-tight sm:text-6xl">Synthetic evidence ledger</h1><p className="mt-4 max-w-2xl text-[var(--muted)]">All records below are fixtures. No donor, charity, customer, campaign, or employer data is present.</p><div className="mt-10 grid gap-3">{records.map(([id,type,state,detail])=><article className="panel grid gap-3 p-5 sm:grid-cols-[100px_1fr_120px] sm:items-center" key={id}><code className="text-xs font-bold">{id}</code><div><h2 className="font-bold">{type}</h2><p className="mt-1 text-sm text-[var(--muted)]">{detail}</p></div><Badge tone={state==="UNKNOWN"||state==="HELD"?"unknown":"good"}>{state}</Badge></article>)}</div></div>}
