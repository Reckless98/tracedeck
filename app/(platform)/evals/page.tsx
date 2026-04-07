import type { Metadata } from "next";
import { AlertTriangle, GaugeCircle, ShieldCheck, Trophy } from "lucide-react";

import { EvalRadarCard } from "@/components/trace-deck/chart-blocks";
import { MetricCard } from "@/components/trace-deck/metric-card";
import { PageHeader } from "@/components/trace-deck/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDateTime, formatPercent } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";
import { evalSuites } from "@/lib/mock-data";

const regressionCount = evalSuites.filter((suite) => suite.trend < 0).length;
const totalCoverage = evalSuites.reduce((count, suite) => count + suite.coverage, 0);
const averagePassRate =
  evalSuites.reduce((count, suite) => count + suite.passRate, 0) / evalSuites.length;

export const metadata: Metadata = buildMetadata({
  title: "Evals",
  description:
    "Track evaluation coverage, pass rate, and regression signals before prompt or agent behavior drifts in production.",
});

export default function EvalsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Evals"
        title="Score prompt and agent behavior before it drifts in public"
        description="TraceDeck treats evaluations as operating telemetry. The UI shows pass rate, category depth, regression count, and benchmark winners in one pass."
      />

      <div className="grid gap-4 xl:grid-cols-4">
        <MetricCard
          label="Average pass"
          value={formatPercent(averagePassRate, 1)}
          detail="Current average across the bundled evaluation suites."
          icon={<ShieldCheck className="size-5" />}
        />
        <MetricCard
          label="Coverage"
          value={`${totalCoverage}`}
          detail="Total evaluation cases represented in the product sample."
          icon={<GaugeCircle className="size-5" />}
        />
        <MetricCard
          label="Regressions"
          value={`${regressionCount}`}
          detail="Suites currently trending backwards and worth operator attention."
          icon={<AlertTriangle className="size-5" />}
        />
        <MetricCard
          label="Top benchmark"
          value={evalSuites[0].leaderboard[0].label}
          detail="Current best-performing artifact in the most important suite."
          icon={<Trophy className="size-5" />}
        />
      </div>

      <EvalRadarCard suite={evalSuites[0]} />

      <div className="grid gap-6 xl:grid-cols-3">
        {evalSuites.map((suite) => (
          <Card key={suite.id} className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white">{suite.name}</CardTitle>
              <CardDescription className="text-white/55">
                {suite.focus}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/36">Pass rate</p>
                  <p className="mt-2 text-lg font-semibold text-white">{suite.passRate}%</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/36">Coverage</p>
                  <p className="mt-2 text-lg font-semibold text-white">{suite.coverage}</p>
                </div>
              </div>
              <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-white/36">Last run</p>
                <p className="mt-2 text-sm text-white/68">{formatDateTime(suite.lastRunAt)}</p>
              </div>
              <div className="grid gap-3">
                {suite.categories.map((category) => (
                  <div key={category.name}>
                    <div className="mb-2 flex items-center justify-between">
                      <p className="text-sm text-white/68">{category.name}</p>
                      <p className="text-sm text-white">{category.score}%</p>
                    </div>
                    <div className="h-2 rounded-full bg-white/6">
                      <div className="h-2 rounded-full bg-gradient-to-r from-cyan-300 via-sky-300 to-white" style={{ width: `${category.score}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
