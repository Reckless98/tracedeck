import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ShieldAlert, Siren, Users } from "lucide-react";

import {
  IncidentStatusBadge,
  RunStatusBadge,
  SeverityBadge,
} from "@/components/trace-deck/status-badge";
import { PageHeader } from "@/components/trace-deck/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDateTime } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";
import { getReportById, getRunById, reports } from "@/lib/mock-data";

export function generateStaticParams() {
  return reports.map((report) => ({ id: report.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const report = getReportById(id);

  if (!report) {
    notFound();
  }

  return buildMetadata({
    title: report.title,
    description: report.summary,
  });
}

export default async function ReportDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const report = getReportById(id);

  if (!report) {
    notFound();
  }

  const relatedRuns = report.relatedRunIds
    .map((runId) => getRunById(runId))
    .filter((run): run is NonNullable<typeof run> => Boolean(run));

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Incident report"
        title={report.title}
        description={report.summary}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <SeverityBadge severity={report.severity} />
            <IncidentStatusBadge status={report.status} />
          </div>
        }
      />

      <div className="grid gap-6 xl:grid-cols-4">
        <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white">Opened</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-white/68">{formatDateTime(report.openedAt)}</CardContent>
        </Card>
        <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white">Owner</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-white/68">{report.owner}</CardContent>
        </Card>
        <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white">Source</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-white/68">{report.source}</CardContent>
        </Card>
        <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white">Resolved</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-white/68">
            {report.resolvedAt ? formatDateTime(report.resolvedAt) : "Still active"}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 2xl:grid-cols-[1.06fr_0.94fr]">
        <div className="grid gap-6">
          <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white">Impact</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.5rem] border border-white/8 bg-black/20 p-5">
                <div className="mb-3 flex items-center gap-3">
                  <Siren className="size-5 text-rose-100" />
                  <p className="font-medium text-white">System impact</p>
                </div>
                <p className="text-sm leading-7 text-white/58">{report.impact}</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/8 bg-black/20 p-5">
                <div className="mb-3 flex items-center gap-3">
                  <Users className="size-5 text-cyan-100" />
                  <p className="font-medium text-white">Customer impact</p>
                </div>
                <p className="text-sm leading-7 text-white/58">{report.customerImpact}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white">Root cause and detection gap</CardTitle>
              <CardDescription className="text-white/55">
                Concise incident writing with enough detail to support debugging and follow-up work.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.5rem] border border-white/8 bg-black/20 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-white/36">Root cause</p>
                <p className="mt-3 text-sm leading-7 text-white/58">{report.rootCause}</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/8 bg-black/20 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-white/36">Detection gap</p>
                <p className="mt-3 text-sm leading-7 text-white/58">{report.detectionGap}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white">Incident timeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {report.timeline.map((event, index) => (
                <div key={`${event.time}-${event.title}`} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="mt-1 h-3 w-3 rounded-full bg-cyan-200" />
                    {index < report.timeline.length - 1 ? <div className="mt-2 h-full w-px bg-white/10" /> : null}
                  </div>
                  <div className="flex-1 rounded-[1.45rem] border border-white/8 bg-black/20 p-4">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <h3 className="font-medium text-white">{event.title}</h3>
                      <span className="text-xs uppercase tracking-[0.22em] text-white/36">
                        {formatDateTime(event.time)}
                      </span>
                    </div>
                    <p className="text-sm leading-7 text-white/58">{event.detail}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6">
          <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white">Action items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-hidden rounded-[1.5rem] border border-white/8">
                <Table>
                  <TableHeader>
                    <TableRow className="border-white/8 bg-black/25 hover:bg-black/25">
                      <TableHead className="text-white/46">Owner</TableHead>
                      <TableHead className="text-white/46">Task</TableHead>
                      <TableHead className="text-white/46">Status</TableHead>
                      <TableHead className="text-white/46">Due</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {report.actionItems.map((item) => (
                      <TableRow key={`${item.owner}-${item.title}`} className="border-white/8 hover:bg-white/[0.03]">
                        <TableCell className="font-medium text-white">{item.owner}</TableCell>
                        <TableCell className="text-white/58">{item.title}</TableCell>
                        <TableCell className="text-white/58">{item.status}</TableCell>
                        <TableCell className="text-white/58">{formatDateTime(item.dueAt)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white">Related runs</CardTitle>
              <CardDescription className="text-white/55">
                Incident reports stay grounded by linking directly back to the traces behind them.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              {relatedRuns.map((run) => (
                <Link
                  key={run.id}
                  href={`/runs/${run.id}`}
                  className="rounded-[1.5rem] border border-white/8 bg-black/20 p-4 transition-all hover:border-white/16 hover:bg-white/[0.05]"
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <h3 className="font-medium text-white">{run.agent}</h3>
                    <RunStatusBadge status={run.status} />
                  </div>
                  <p className="text-sm leading-7 text-white/58">{run.summary}</p>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-cyan-100">
                    Open run
                    <ArrowRight className="size-4" />
                  </div>
                </Link>
              ))}
              <div className="rounded-[1.5rem] border border-cyan-300/18 bg-cyan-300/8 p-5">
                <div className="mb-3 flex items-center gap-3">
                  <ShieldAlert className="size-5 text-cyan-100" />
                  <p className="font-medium text-white">Reporting posture</p>
                </div>
                <p className="text-sm leading-7 text-cyan-50/80">
                  The incident detail view is intentionally written like a real operator artifact: concise executive framing, strong evidence lineage, and explicit follow-up work.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
