"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import { RunStatusBadge } from "@/components/trace-deck/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatCurrency, formatDateTime, formatDuration } from "@/lib/format";
import type { RunRecord, RunStatus } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const statusFilters: Array<RunStatus | "all"> = ["all", "completed", "failed", "running", "queued"];

export function RunList({ runs }: { runs: RunRecord[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<RunStatus | "all">("all");
  const [model, setModel] = useState<string>("all");

  const models = useMemo(
    () => ["all", ...new Set(runs.map((run) => run.model))],
    [runs],
  );

  const filteredRuns = useMemo(() => {
    return runs.filter((run) => {
      const matchesQuery =
        query.length === 0 ||
        [
          run.id,
          run.agent,
          run.workflow,
          run.summary,
          run.inputSummary,
          run.tags.join(" "),
        ]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase());

      const matchesStatus = status === "all" || run.status === status;
      const matchesModel = model === "all" || run.model === model;

      return matchesQuery && matchesStatus && matchesModel;
    });
  }, [model, query, runs, status]);

  return (
    <div className="space-y-5">
      <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
        <CardContent className="space-y-4 p-5 md:p-6">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/35" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by run id, agent, workflow, tag, or summary"
                className="h-12 rounded-full border-white/10 bg-black/25 pl-11 text-white placeholder:text-white/28"
              />
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/8 bg-black/20 px-4 py-2 text-sm text-white/58">
              <SlidersHorizontal className="size-4" />
              {filteredRuns.length} visible runs
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {statusFilters.map((filter) => (
              <Button
                key={filter}
                type="button"
                variant="outline"
                size="sm"
                className={cn(
                  "rounded-full border-white/10 bg-black/20 px-4 text-white/62 hover:text-white",
                  status === filter && "border-cyan-300/35 bg-cyan-300/10 text-white",
                )}
                onClick={() => setStatus(filter)}
              >
                {filter}
              </Button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {models.map((option) => (
              <Button
                key={option}
                type="button"
                variant="outline"
                size="sm"
                className={cn(
                  "rounded-full border-white/10 bg-black/20 px-4 text-white/62 hover:text-white",
                  model === option && "border-cyan-300/35 bg-cyan-300/10 text-white",
                )}
                onClick={() => setModel(option)}
              >
                {option}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {filteredRuns.map((run) => (
          <Link key={run.id} href={`/runs/${run.id}`}>
            <Card className="rounded-[1.8rem] border-white/10 bg-white/6 transition-all hover:-translate-y-0.5 hover:border-white/18 hover:bg-white/8">
              <CardContent className="grid gap-5 p-5 md:grid-cols-[1.25fr_0.75fr] md:p-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <RunStatusBadge status={run.status} />
                    <span className="rounded-full border border-white/8 bg-black/20 px-3 py-1 text-xs uppercase tracking-[0.24em] text-white/46">
                      {run.workflow}
                    </span>
                    <span className="rounded-full border border-white/8 bg-black/20 px-3 py-1 text-xs uppercase tracking-[0.24em] text-white/46">
                      {run.environment}
                    </span>
                  </div>
                  <div>
                    <div className="mb-1 flex flex-wrap items-center gap-3">
                      <h2 className="text-xl font-semibold text-white">{run.agent}</h2>
                      <span className="font-mono text-xs text-white/36">{run.id}</span>
                    </div>
                    <p className="text-sm leading-7 text-white/60">{run.summary}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {run.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/8 bg-white/[0.04] px-3 py-1 text-xs text-white/58"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/34">Started</p>
                    <p className="mt-2 text-sm text-white/74">{formatDateTime(run.startedAt)}</p>
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/34">Duration</p>
                    <p className="mt-2 text-sm text-white/74">{formatDuration(run.durationMs)}</p>
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/34">Cost</p>
                    <p className="mt-2 text-sm text-white/74">{formatCurrency(run.costUsd)}</p>
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/34">Model</p>
                    <p className="mt-2 text-sm text-white/74">{run.model}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
