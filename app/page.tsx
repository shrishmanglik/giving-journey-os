import Link from "next/link";
import { ArrowRight, CheckCircle2, CircleHelp, RotateCcw, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { runControlSuite } from "@/src/domain/evaluator";

const stages = [
  ["01", "Admit", "Bind the outcome, scope, owners, exclusions, and stop authority."],
  ["02", "Prove", "Run known-bad and clean fixtures against the exact expected set."],
  ["03", "Activate", "Hold external effect until artifact, cohort, measurement, and rollback resolve."],
  ["04", "Reconcile", "Make zero, missing, duplicate, delayed, and failed events explicit."],
  ["05", "Hand off", "Require non-builder operation, recovery, and a paid repeat-or-stop decision."],
] as const;

export default function Home() {
  const suite = runControlSuite();
  return (
    <>
      <section className="grid-fade border-b border-[var(--line)]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:py-28">
          <div>
            <Badge tone="unknown">Synthetic product work sample</Badge>
            <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.96] tracking-[-0.055em] sm:text-7xl">A green dashboard is not a trusted journey.</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)]">GivingJourneyOS binds product intent, experiment readiness, campaign activation, observed behaviour, recovery, and human authority into one inspectable decision chain.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/workspace" className={cn(buttonVariants({ variant: "accent" }), "px-6")}>Run the synthetic journey <ArrowRight className="size-4" /></Link>
              <Link href="/proof" className={buttonVariants({ variant: "outline" })}>Inspect proof receipts</Link>
            </div>
            <p className="mt-5 max-w-2xl text-xs leading-5 text-[var(--muted)]">Based on public role context. Not affiliated with or endorsed by CanadaHelps. Commercial demand, customers, outcomes, integrations, and revenue remain UNKNOWN.</p>
          </div>

          <div className="panel self-end overflow-hidden">
            <div className="flex items-center justify-between border-b border-[var(--line)] p-5">
              <div><p className="eyebrow">Decision receipt</p><h2 className="mt-1 font-bold">Synthetic campaign-rule change</h2></div>
              <Badge tone="risk">HELD</Badge>
            </div>
            <div className="p-5 sm:p-7">
              <div className="flex items-start gap-4 rounded-2xl bg-rose-50 p-4">
                <ShieldCheck className="mt-0.5 size-6 shrink-0 text-rose-800" />
                <div><p className="font-bold">Platform delivery cannot close this decision.</p><p className="mt-1 text-sm leading-6 text-[var(--muted)]">The eligible conversion set is empty and the compensating rollback has not been reconciled.</p></div>
              </div>
              <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-[var(--wash)] p-3"><dt className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted)]">Controls</dt><dd className="mt-1 text-2xl font-black">12</dd></div>
                <div className="rounded-xl bg-[var(--wash)] p-3"><dt className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted)]">Fixtures</dt><dd className="mt-1 text-2xl font-black">24</dd></div>
                <div className="rounded-xl bg-[var(--wash)] p-3"><dt className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted)]">Writes</dt><dd className="mt-1 text-2xl font-black">0</dd></div>
              </dl>
              <div className="mt-6 border-t border-[var(--line)] pt-5 text-xs text-[var(--muted)]"><span className="font-bold text-[var(--ink)]">Suite digest</span><code className="mt-2 block break-all">{suite.normalizedDigest.slice(0, 32)}…</code></div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="max-w-2xl"><p className="eyebrow">Operating spine</p><h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">One chain. Five hard gates.</h2><p className="mt-4 text-[var(--muted)]">The product is useful where adjacent tools each look current while the joins between them remain unowned.</p></div>
        <div className="mt-10 grid gap-3 lg:grid-cols-5">
          {stages.map(([number, title, detail]) => (
            <article key={number} className="panel p-5"><span className="text-xs font-black text-[var(--muted)]">{number}</span><h3 className="mt-8 text-xl font-black">{title}</h3><p className="mt-3 text-sm leading-6 text-[var(--muted)]">{detail}</p></article>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--ink)] text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
          <div><p className="eyebrow !text-white/55">Machine-fit</p><h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Rules decide completeness. Humans decide consequence.</h2></div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/15 p-5"><CheckCircle2 className="size-5 text-[var(--accent)]" /><h3 className="mt-5 font-bold">Deterministic</h3><p className="mt-2 text-sm leading-6 text-white/65">Schemas, expected sets, state transitions, digests, reconciliation.</p></div>
            <div className="rounded-2xl border border-white/15 p-5"><CircleHelp className="size-5 text-[var(--accent)]" /><h3 className="mt-5 font-bold">AI proposal</h3><p className="mt-2 text-sm leading-6 text-white/65">Source-bound questions and drafts. No runtime AI is implemented.</p></div>
            <div className="rounded-2xl border border-white/15 p-5"><RotateCcw className="size-5 text-[var(--accent)]" /><h3 className="mt-5 font-bold">Human authority</h3><p className="mt-2 text-sm leading-6 text-white/65">Claims, spend, activation, causality, rollback, and scale.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
