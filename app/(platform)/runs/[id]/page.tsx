import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Coins, Layers3, ShieldCheck, TimerReset, Waypoints } from "lucide-react";

import { MetricCard } from "@/components/trace-deck/metric-card";
import { PageHeader } from "@/components/trace-deck/page-header";
import { RunStatusBadge } from "@/components/trace-deck/status-badge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCompactNumber, formatCurrency, formatDateTime, formatDuration } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";
import { getPromptVersionById, getReportById, getRunById, runs } from "@/lib/mock-data";

export function generateStaticParams() {
  return runs.map((run) => ({ id: run.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const run = getRunById(id);

  if (!run) {
    notFound();
  }

  return buildMetadata({
    title: run.agent,
    description: run.summary,
  });
}

export default async function RunDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const run = getRunById(id);

  if (!run) {
    notFound();
  }

  const prompt = getPromptVersionById(run.promptVersionId);
  const report = run.relatedReportId ? getReportById(run.relatedReportId) : null;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={run.workflow}
        title={run.agent}
        description={run.summary}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <RunStatusBadge status={run.status} />
            <Badge className="border-white/10 bg-white/[0.06] text-white/72">{run.model}</Badge>
          </div>
        }
      />

      <div className="grid gap-4 xl:grid-cols-4">
        <MetricCard
          label="Duration"
          value={formatDuration(run.durationMs)}
          detail={`Started ${formatDateTime(run.startedAt)}`}
          icon={<TimerReset className="size-5" />}
        />
        <MetricCard
          label="Cost"
          value={formatCurrency(run.costUsd)}
          detail="Model and tool cost attributed to this execution."
          icon={<Coins className="size-5" />}
        />
        <MetricCard
          label="Operator score"
          value={`${run.score}%`}
          detail={`Confidence ${run.confidence}% with user satisfaction ${run.userSatisfaction || 0}%`}
          icon={<ShieldCheck className="size-5" />}
        />
        <MetricCard
          label="Token footprint"
          value={formatCompactNumber(run.tokens.input + run.tokens.output + run.tokens.cached)}
          detail="Input, output, and cache tokens for the full run envelope."
          icon={<Waypoints className="size-5" />}
        />
      </div>

      <div className="grid gap-6 2xl:grid-cols-[1.08fr_0.92fr]">
        <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white">Timeline</CardTitle>
            <CardDescription className="text-white/55">
              How the run gathered evidence, passed guardrails, and reached a recommendation.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {run.timeline.map((event, index) => (
              <div key={`${event.offset}-${event.title}`} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="mt-1 h-3 w-3 rounded-full bg-cyan-200" />
                  {index < run.timeline.length - 1 ? <div className="mt-2 h-full w-px bg-white/10" /> : null}
                </div>
                <div className="flex-1 rounded-[1.45rem] border border-white/8 bg-black/20 p-4">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <h3 className="font-medium text-white">{event.title}</h3>
                    <span className="font-mono text-xs text-cyan-100">{event.offset}</span>
                  </div>
                  <p className="text-sm leading-7 text-white/58">{event.detail}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="grid gap-6">
          <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white">Run context</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-white/38">Trace id</p>
                <p className="mt-2 font-mono text-sm text-white/76">{run.traceId}</p>
              </div>
              <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-white/38">Input summary</p>
                <p className="mt-2 text-sm leading-7 text-white/60">{run.inputSummary}</p>
              </div>
              <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-white/38">Tags</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {run.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/8 bg-white/[0.04] px-3 py-1 text-xs text-white/56"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {prompt ? (
            <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-white">Prompt version</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="font-medium text-white">
                      {prompt.family} {prompt.version}
                    </p>
                    <Badge className="border-white/10 bg-white/[0.06] text-white/72">{prompt.model}</Badge>
                  </div>
                  <p className="text-sm leading-7 text-white/58">{prompt.changeSummary}</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/38">Release note</p>
                  <p className="mt-2 text-sm leading-7 text-white/60">{prompt.notes}</p>
                </div>
              </CardContent>
            </Card>
          ) : null}

          {report ? (
            <Link
              href={`/reports/${report.id}`}
              className="rounded-[1.8rem] border border-cyan-300/18 bg-cyan-300/8 p-5 transition-all hover:bg-cyan-300/12"
            >
              <div className="mb-3 flex items-center gap-3">
                <Layers3 className="size-5 text-cyan-100" />
                <p className="font-medium text-white">Linked incident report</p>
              </div>
              <h3 className="text-lg font-semibold text-white">{report.title}</h3>
              <p className="mt-2 text-sm leading-7 text-cyan-50/80">{report.summary}</p>
              <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-cyan-100">
                Open report
                <ArrowRight className="size-4" />
              </div>
            </Link>
          ) : null}
        </div>
      </div>

      <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white">Tool calls</CardTitle>
          <CardDescription className="text-white/55">
            Concrete tool behavior, cost, retries, and outputs captured on the path to the final answer.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden rounded-[1.5rem] border border-white/8">
            <Table>
              <TableHeader>
                <TableRow className="border-white/8 bg-black/25 hover:bg-black/25">
                  <TableHead className="text-white/46">Tool</TableHead>
                  <TableHead className="text-white/46">Category</TableHead>
                  <TableHead className="text-white/46">Status</TableHead>
                  <TableHead className="text-white/46">Latency</TableHead>
                  <TableHead className="text-white/46">Cost</TableHead>
                  <TableHead className="text-white/46">Attempts</TableHead>
                  <TableHead className="text-white/46">Output</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {run.toolCalls.map((toolCall) => (
                  <TableRow key={toolCall.id} className="border-white/8 hover:bg-white/[0.03]">
                    <TableCell className="font-medium text-white">{toolCall.name}</TableCell>
                    <TableCell className="text-white/62">{toolCall.category}</TableCell>
                    <TableCell className="text-white/62">{toolCall.status}</TableCell>
                    <TableCell className="text-white/62">{formatDuration(toolCall.latencyMs)}</TableCell>
                    <TableCell className="text-white/62">{formatCurrency(toolCall.costUsd)}</TableCell>
                    <TableCell className="text-white/62">{toolCall.attempts}</TableCell>
                    <TableCell className="max-w-[420px] text-white/56">{toolCall.output}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
