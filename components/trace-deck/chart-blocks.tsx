"use client";

import { type ReactNode, useSyncExternalStore } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  costSeries,
  evalSuites,
  incidentCategories,
  modelMix,
  toolLatencySeries,
  type EvalSuite,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const chartPalette = ["#74f4dd", "#69a3ff", "#ff8f9c", "#f6d06a", "#c7f2ff"];

function ClientChart({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  if (!mounted) {
    return <div className={cn("h-full min-h-[260px] rounded-[1.4rem] border border-white/8 bg-black/15", className)} />;
  }

  return <>{children}</>;
}

function tooltipContent(active: boolean | undefined, payload: unknown, label: string | number | undefined) {
  if (!active || !Array.isArray(payload) || payload.length === 0) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/92 px-4 py-3 text-sm shadow-2xl backdrop-blur-xl">
      <p className="mb-2 font-medium text-white">{label}</p>
      <div className="space-y-1.5">
        {payload.map((entry) => {
          if (!entry || typeof entry !== "object") {
            return null;
          }

          const record = entry as { name?: string; value?: number | string; color?: string };
          return (
            <div key={`${record.name}-${record.value}`} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-white/68">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: record.color ?? "#74f4dd" }}
                />
                {record.name}
              </div>
              <span className="font-medium text-white">{record.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DashboardRunHealthChart() {
  return (
    <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-white">Run health trajectory</CardTitle>
        <CardDescription className="text-white/55">
          Daily volume and success rate over the last 14 days.
        </CardDescription>
      </CardHeader>
      <CardContent className="h-[320px]">
        <ClientChart>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={costSeries}>
              <defs>
                <linearGradient id="runsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#74f4dd" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#74f4dd" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.07)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.48)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="runs" tick={{ fill: "rgba(255,255,255,0.48)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis
                yAxisId="success"
                orientation="right"
                domain={[92, 100]}
                tick={{ fill: "rgba(255,255,255,0.48)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={({ active, payload, label }) => tooltipContent(active, payload, label)} />
              <Area
                yAxisId="runs"
                type="monotone"
                dataKey="runs"
                name="Runs"
                stroke="#74f4dd"
                strokeWidth={2.2}
                fill="url(#runsGradient)"
              />
              <Line
                yAxisId="success"
                type="monotone"
                dataKey="successRate"
                name="Success %"
                stroke="#69a3ff"
                strokeWidth={2}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ClientChart>
      </CardContent>
    </Card>
  );
}

export function ToolLatencyChart() {
  return (
    <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-white">Tool call latency</CardTitle>
        <CardDescription className="text-white/55">
          Average and p95 latency for the most visible tools in the operator loop.
        </CardDescription>
      </CardHeader>
      <CardContent className="h-[320px]">
        <ClientChart>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={toolLatencySeries}>
              <CartesianGrid stroke="rgba(255,255,255,0.07)" vertical={false} />
              <XAxis
                dataKey="tool"
                tick={{ fill: "rgba(255,255,255,0.48)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis tick={{ fill: "rgba(255,255,255,0.48)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={({ active, payload, label }) => tooltipContent(active, payload, label)} />
              <Bar dataKey="avg" name="Avg ms" radius={[10, 10, 0, 0]} fill="#69a3ff" />
              <Bar dataKey="p95" name="P95 ms" radius={[10, 10, 0, 0]} fill="#74f4dd" />
            </BarChart>
          </ResponsiveContainer>
        </ClientChart>
      </CardContent>
    </Card>
  );
}

export function CostCompositionChart() {
  return (
    <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-white">Spend composition</CardTitle>
        <CardDescription className="text-white/55">
          Where the spend is really going: models, tools, storage, and retry burn.
        </CardDescription>
      </CardHeader>
      <CardContent className="h-[320px]">
        <ClientChart>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={costSeries}>
              <defs>
                <linearGradient id="modelsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#74f4dd" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#74f4dd" stopOpacity={0.03} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.07)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.48)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.48)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={({ active, payload, label }) => tooltipContent(active, payload, label)} />
              <Area type="monotone" dataKey="models" name="Models" stackId="1" stroke="#74f4dd" fill="url(#modelsGrad)" />
              <Area type="monotone" dataKey="tools" name="Tools" stackId="1" stroke="#69a3ff" fill="#69a3ff33" />
              <Area type="monotone" dataKey="storage" name="Storage" stackId="1" stroke="#f6d06a" fill="#f6d06a30" />
              <Area type="monotone" dataKey="retries" name="Retries" stackId="1" stroke="#ff8f9c" fill="#ff8f9c30" />
            </AreaChart>
          </ResponsiveContainer>
        </ClientChart>
      </CardContent>
    </Card>
  );
}

export function ModelMixChart() {
  return (
    <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-white">Model mix</CardTitle>
        <CardDescription className="text-white/55">
          Top-tier models lead the budget, but retries are still where the waste hides.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="h-[260px]">
          <ClientChart>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={modelMix}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={68}
                  outerRadius={104}
                  paddingAngle={4}
                >
                  {modelMix.map((entry, index) => (
                    <Cell key={entry.name} fill={chartPalette[index % chartPalette.length]} />
                  ))}
                </Pie>
                <Tooltip content={({ active, payload, label }) => tooltipContent(active, payload, label)} />
              </PieChart>
            </ResponsiveContainer>
          </ClientChart>
        </div>
        <div className="grid gap-3">
          {modelMix.map((entry, index) => (
            <div key={entry.name} className="rounded-2xl border border-white/8 bg-black/20 p-4">
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: chartPalette[index % chartPalette.length] }}
                  />
                  <span className="font-medium text-white">{entry.name}</span>
                </div>
                <span className="text-sm text-white/62">{entry.value}%</span>
              </div>
              <p className="text-sm text-white/48">${entry.spend.toLocaleString()} total spend</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function IncidentDriverChart() {
  return (
    <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-white">Incident cost drivers</CardTitle>
        <CardDescription className="text-white/55">
          The expensive part is rarely tokens alone. Retry loops and weak contracts do real damage.
        </CardDescription>
      </CardHeader>
      <CardContent className="h-[320px]">
        <ClientChart>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={incidentCategories} layout="vertical">
              <CartesianGrid stroke="rgba(255,255,255,0.07)" horizontal={false} />
              <XAxis type="number" tick={{ fill: "rgba(255,255,255,0.48)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fill: "rgba(255,255,255,0.48)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={110}
              />
              <Tooltip content={({ active, payload, label }) => tooltipContent(active, payload, label)} />
              <Bar dataKey="value" name="Incident share" radius={[0, 10, 10, 0]} fill="#ff8f9c" />
            </BarChart>
          </ResponsiveContainer>
        </ClientChart>
      </CardContent>
    </Card>
  );
}

export function EvalRadarCard({ suite = evalSuites[0] }: { suite?: EvalSuite }) {
  return (
    <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-white">{suite.name}</CardTitle>
        <CardDescription className="text-white/55">{suite.focus}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
        <div className="h-[320px]">
          <ClientChart>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={suite.categories}>
                <PolarGrid stroke="rgba(255,255,255,0.12)" />
                <PolarAngleAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.62)", fontSize: 12 }} />
                <PolarRadiusAxis angle={90} domain={[70, 100]} tick={{ fill: "rgba(255,255,255,0.32)", fontSize: 10 }} />
                <Radar dataKey="target" stroke="#69a3ff" fill="#69a3ff22" fillOpacity={1} name="Target" />
                <Radar dataKey="score" stroke="#74f4dd" fill="#74f4dd40" fillOpacity={0.9} name="Current" />
                <Tooltip content={({ active, payload, label }) => tooltipContent(active, payload, label)} />
              </RadarChart>
            </ResponsiveContainer>
          </ClientChart>
        </div>

        <div className="grid gap-3">
          {suite.leaderboard.map((entry) => (
            <div key={entry.label} className="rounded-2xl border border-white/8 bg-black/20 p-4">
              <div className="mb-1 flex items-center justify-between gap-3">
                <p className="font-medium text-white">{entry.label}</p>
                <span className="text-sm text-cyan-100">{entry.score}</span>
              </div>
              <p className="text-sm leading-6 text-white/52">{entry.note}</p>
              <p className="mt-3 text-xs font-medium uppercase tracking-[0.22em] text-white/38">
                Delta {entry.delta > 0 ? `+${entry.delta}` : entry.delta}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
