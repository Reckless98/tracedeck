import type { Metadata } from "next";
import { Activity, Clock3, TriangleAlert, WandSparkles } from "lucide-react";

import { MetricCard } from "@/components/trace-deck/metric-card";
import { PageHeader } from "@/components/trace-deck/page-header";
import { RunList } from "@/components/trace-deck/run-list";
import { formatPercent } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";
import { overviewStats, runStatusCounts, runs } from "@/lib/mock-data";

const sortedRuns = [...runs].sort((left, right) => right.startedAt.localeCompare(left.startedAt));

export const metadata: Metadata = buildMetadata({
  title: "Runs",
  description:
    "Search traces by status, model, workflow, or summary and drill into the timeline behind each run.",
});

export default function RunsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Runs"
        title="Search the traces behind every agent decision"
        description="Filter by status, model, workflow, or summary and then drill directly into the timeline, tool behavior, and cost footprint."
      />

      <div className="grid gap-4 xl:grid-cols-4">
        <MetricCard
          label="Completed"
          value={`${runStatusCounts.completed}`}
          detail="Runs that settled successfully with operator-usable output."
          icon={<Activity className="size-5" />}
        />
        <MetricCard
          label="Failed"
          value={`${runStatusCounts.failed}`}
          detail="Runs that stopped on retries, guardrails, or infrastructure instability."
          icon={<TriangleAlert className="size-5" />}
        />
        <MetricCard
          label="In flight"
          value={`${runStatusCounts.running + runStatusCounts.queued}`}
          detail="Running plus queued work still competing for execution lane capacity."
          icon={<Clock3 className="size-5" />}
        />
        <MetricCard
          label="Average score"
          value={formatPercent(overviewStats.averageScore, 1)}
          detail="Aggregate operator score across settled runs in the bundled sample set."
          icon={<WandSparkles className="size-5" />}
        />
      </div>

      <RunList runs={sortedRuns} />
    </div>
  );
}
