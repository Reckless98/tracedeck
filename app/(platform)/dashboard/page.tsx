import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BrainCircuit,
  Coins,
  FileWarning,
  ShieldAlert,
} from "lucide-react";

import {
  DashboardRunHealthChart,
  ToolLatencyChart,
} from "@/components/trace-deck/chart-blocks";
import { MetricCard } from "@/components/trace-deck/metric-card";
import { PageHeader } from "@/components/trace-deck/page-header";
import { IncidentStatusBadge, SeverityBadge } from "@/components/trace-deck/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCompactNumber, formatCurrency, formatDateTime, formatPercent } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";
import {
  latestPromptFamilies,
  overviewStats,
  reports,
  runStatusCounts,
  runs,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Dashboard",
  description:
    "Monitor run health, prompt changes, cost pressure, and active incidents from a single operator dashboard.",
});

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Overview"
        title="Keep the whole agent stack legible"
        description="Runs, costs, retries, prompt releases, and active incidents all in one operator-facing control surface."
        actions={
          <>
            <Link
              href="/import"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "rounded-full border-white/10 bg-white/6 text-white hover:bg-white/10",
              )}
            >
              Import preview
            </Link>
            <Link
              href="/reports/edge-router-cache"
              className={cn(
                buttonVariants({ size: "lg" }),
                "rounded-full bg-white text-slate-950 hover:bg-white/90",
              )}
            >
              Open incident
              <ArrowRight className="size-4" />
            </Link>
          </>
        }
      />

      <div className="grid gap-4 xl:grid-cols-4">
        <MetricCard
          label="Run success"
          value={formatPercent(overviewStats.successRate, 1)}
          delta="+2.3%"
          detail="Settled runs only, with failed and completed traces weighted equally."
          icon={<Activity className="size-5" />}
        />
        <MetricCard
          label="14-day spend"
          value={formatCurrency(overviewStats.spend14d)}
          delta="+6.8%"
          detail="Model, tools, storage, and retry burn across the current 14-day window."
          icon={<Coins className="size-5" />}
        />
        <MetricCard
          label="Open incidents"
          value={`${reports.filter((report) => report.status !== "resolved").length}`}
          detail="Critical and high-severity incidents still need operator attention."
          icon={<FileWarning className="size-5" />}
        />
        <MetricCard
          label="Trace volume"
          value={formatCompactNumber(overviewStats.totalTokens)}
          delta="+11.2%"
          detail="Combined input, output, and cache tokens represented in the active sample set."
          icon={<BrainCircuit className="size-5" />}
        />
      </div>

      <div className="grid gap-6 2xl:grid-cols-[1.15fr_0.85fr]">
        <DashboardRunHealthChart />
        <ToolLatencyChart />
      </div>

      <div className="grid gap-6 2xl:grid-cols-[1.05fr_0.95fr]">
        <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white">Live incident lane</CardTitle>
            <CardDescription className="text-white/55">
              Operators move faster when incident state and run evidence sit next to each other.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            {reports.map((report) => (
              <Link
                key={report.id}
                href={`/reports/${report.id}`}
                className="rounded-[1.5rem] border border-white/8 bg-black/20 p-5 transition-all hover:border-white/16 hover:bg-white/[0.06]"
              >
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <SeverityBadge severity={report.severity} />
                  <IncidentStatusBadge status={report.status} />
                </div>
                <div className="mb-2 flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold text-white">{report.title}</h3>
                  <span className="text-xs uppercase tracking-[0.24em] text-white/35">
                    {formatDateTime(report.openedAt)}
                  </span>
                </div>
                <p className="text-sm leading-7 text-white/58">{report.summary}</p>
              </Link>
            ))}
          </CardContent>
        </Card>

        <div className="grid gap-6">
          <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white">Run lane mix</CardTitle>
              <CardDescription className="text-white/55">
                Enough granularity to see queue pressure before it turns into incident debt.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              {Object.entries(runStatusCounts).map(([status, count]) => (
                <div key={status} className="rounded-2xl border border-white/8 bg-black/20 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-sm font-medium capitalize text-white">{status}</p>
                    <span className="text-lg font-semibold text-white">{count}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/6">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-cyan-300 via-sky-300 to-white"
                      style={{ width: `${(count / runs.length) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white">Prompt lane</CardTitle>
              <CardDescription className="text-white/55">
                Latest prompt releases and why they matter operationally.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              {latestPromptFamilies.map((prompt) => (
                <div key={prompt.id} className="rounded-2xl border border-white/8 bg-black/20 p-4">
                  <div className="mb-2 flex items-center justify-between gap-4">
                    <h3 className="font-medium text-white">{prompt.family}</h3>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/52">
                      {prompt.version}
                    </span>
                  </div>
                  <p className="text-sm leading-7 text-white/58">{prompt.changeSummary}</p>
                </div>
              ))}
              <div className="rounded-2xl border border-cyan-300/18 bg-cyan-300/8 p-4 text-sm leading-7 text-cyan-50">
                <div className="mb-2 flex items-center gap-2 font-medium">
                  <ShieldAlert className="size-4" />
                  Product note
                </div>
                Prompt changes are shown as operational changes, not just prompt text. That keeps the UI grounded in outcomes.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
