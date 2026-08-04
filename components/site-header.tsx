import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const links = [
  ["Workspace", "/workspace"],
  ["Records", "/records"],
  ["Proof", "/proof"],
  ["Connections", "/connections"],
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color:var(--bg)]/92 backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-x-4 px-5 lg:px-8">
        <Link href="/" className="group flex min-h-11 items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]">
          <span className="grid size-9 place-items-center rounded-xl bg-[var(--ink)] text-sm font-black text-white">GJ</span>
          <span>
            <span className="block text-sm font-bold tracking-tight">GivingJourneyOS</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Decision control plane</span>
          </span>
        </Link>
        <nav aria-label="Primary" className="order-3 flex min-w-0 w-full items-center justify-between gap-1 overflow-x-auto border-t border-[var(--line)] py-1 md:order-none md:w-auto md:justify-start md:border-0 md:py-0">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="min-h-11 shrink-0 rounded-full px-2.5 py-3 text-xs font-semibold text-[var(--muted)] hover:bg-white hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] md:px-4 md:text-sm">
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/workspace" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--ink)] px-4 text-sm font-semibold text-white hover:bg-[var(--ink-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]">
          Open demo <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
