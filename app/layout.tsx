import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: { default: "GivingJourneyOS", template: "%s · GivingJourneyOS" },
  description: "A deterministic decision control plane for evidence-bound donor and charity product journeys.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only z-[100] min-h-11 rounded-md bg-white p-3 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <footer className="mx-auto mt-16 max-w-7xl border-t border-[var(--line)] px-5 py-8 text-xs leading-5 text-[var(--muted)] lg:px-8">
          <strong className="text-[var(--ink)]">Evidence boundary:</strong> synthetic work sample. Not a CanadaHelps product, endorsement, customer result, demand signal, or production integration.
        </footer>
      </body>
    </html>
  );
}
