import type { ReactNode } from "react";
import { BellRing, Sparkles } from "lucide-react";

import { DashboardNav } from "@/components/trace-deck/dashboard-nav";
import { LogoMark } from "@/components/trace-deck/logo-mark";
import { ThemeToggle } from "@/components/trace-deck/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/format";
import { navigationHighlights } from "@/lib/mock-data";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(91,225,206,0.14),transparent_28%),radial-gradient(circle_at_top_right,rgba(87,131,255,0.16),transparent_30%),radial-gradient(circle_at_20%_85%,rgba(255,112,126,0.12),transparent_25%)]" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-[1600px] gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <aside className="hidden w-[290px] shrink-0 lg:flex">
          <div className="sticky top-4 flex h-[calc(100vh-2rem)] w-full flex-col rounded-[2rem] border border-white/10 bg-black/35 p-6 shadow-[0_35px_120px_-48px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
            <LogoMark href="/" />
            <div className="mt-8 flex-1 space-y-6 overflow-y-auto pr-1">
              <DashboardNav variant="desktop" />
            </div>
            <div className="mt-6 rounded-[1.6rem] border border-white/8 bg-white/[0.04] p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/42">
                  Workspace pulse
                </p>
                <Sparkles className="size-4 text-cyan-100/80" />
              </div>
              <div className="mt-5 grid gap-4">
                <div>
                  <p className="text-2xl font-semibold text-white">
                    {navigationHighlights.activeAgents}
                  </p>
                  <p className="text-sm text-white/48">active agents</p>
                </div>
                <div>
                  <p className="text-2xl font-semibold text-white">
                    {navigationHighlights.openIncidents}
                  </p>
                  <p className="text-sm text-white/48">open incidents</p>
                </div>
                <div>
                  <p className="text-2xl font-semibold text-white">
                    {formatCurrency(navigationHighlights.monthlySpend)}
                  </p>
                  <p className="text-sm text-white/48">14-day spend</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="sticky top-4 z-40 mb-6 rounded-[1.8rem] border border-white/10 bg-black/35 px-4 py-4 shadow-[0_28px_80px_-46px_rgba(0,0,0,0.8)] backdrop-blur-2xl sm:px-5">
            <div className="mb-4 flex items-center justify-between gap-4 lg:mb-0">
              <div className="flex items-center gap-3 lg:hidden">
                <LogoMark href="/" className="[&_p:last-child]:hidden sm:[&_p:last-child]:block" />
              </div>
              <div className="ml-auto flex items-center gap-3">
                <Badge className="hidden border-white/10 bg-white/[0.06] px-3 py-1 text-white/72 md:inline-flex">
                  <BellRing className="size-3.5" />
                  2 active incident lanes
                </Badge>
                <ThemeToggle />
              </div>
            </div>
            <div className="lg:hidden">
              <DashboardNav variant="mobile" />
            </div>
          </div>

          <main className="space-y-6 pb-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
