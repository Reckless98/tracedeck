import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeDollarSign,
  BrainCircuit,
  FileWarning,
  GaugeCircle,
  GitPullRequestArrow,
  Search,
} from "lucide-react";

import { AnimatedIn } from "@/components/trace-deck/animated-in";
import { LogoMark } from "@/components/trace-deck/logo-mark";
import { ThemeToggle } from "@/components/trace-deck/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { formatCompactNumber, formatCurrency, formatPercent } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";
import { latestPromptFamilies, overviewStats, reports, runs } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const landingFeatures = [
  {
    icon: Search,
    title: "Trace-first run debugging",
    description:
      "Search runs by status, model, workflow, tag, or incident context, then walk the exact timeline, tool calls, and cost profile behind each decision.",
  },
  {
    icon: GitPullRequestArrow,
    title: "Prompt releases with diffable intent",
    description:
      "Compare prompt versions side by side, see why they changed, and tie that work directly back to eval lift and incident behavior.",
  },
  {
    icon: BadgeDollarSign,
    title: "Cost analytics that respect operators",
    description:
      "Spend is broken down by model, tools, retries, and incident drivers so expensive failure modes stop hiding behind blended averages.",
  },
];

export const metadata: Metadata = buildMetadata({
  description:
    "TraceDeck brings traces, prompt releases, evaluation drift, cost analytics, and incident response into one operator-grade surface.",
});

export default function Home() {
  const featuredRun = runs[0];
  const featuredReport = reports[0];

  return (
    <div className="relative overflow-hidden">
      <div className="mx-auto flex min-h-screen w-full max-w-[1600px] flex-col px-4 py-5 sm:px-6 lg:px-8">
        <AnimatedIn className="rounded-[2rem] border border-white/10 bg-black/30 px-5 py-4 shadow-[0_28px_90px_-46px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <LogoMark />
            <div className="flex flex-wrap items-center gap-3">
              <ThemeToggle />
              <Link
                href="/dashboard"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "rounded-full bg-white text-slate-950 hover:bg-white/90",
                )}
              >
                Open product
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </AnimatedIn>

        <section className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-18">
          <AnimatedIn className="space-y-8" delay={0.05}>
            <div className="space-y-5">
              <p className="text-sm font-semibold uppercase tracking-[0.34em] text-cyan-200/68">
                Trace-first AI observability
              </p>
              <h1 className="max-w-4xl font-heading text-5xl tracking-[-0.04em] text-white text-balance sm:text-6xl lg:text-7xl">
                Trace every agent run like it matters, because the expensive ones do.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
                TraceDeck is a polished control plane for teams operating LLM and agent workflows.
                It brings run timelines, prompt history, eval drift, spend pressure, and incident
                reporting into one coherent surface.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "rounded-full bg-cyan-300 text-slate-950 hover:bg-cyan-200",
                )}
              >
                Explore dashboard
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/import"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "rounded-full border-white/10 bg-white/6 text-white hover:bg-white/10",
                )}
              >
                Open import preview
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-[1.8rem] border border-white/10 bg-white/6 p-5 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.24em] text-white/42">Success rate</p>
                <p className="mt-3 text-3xl font-semibold text-white">{formatPercent(overviewStats.successRate, 1)}</p>
                <p className="mt-2 text-sm text-white/52">Across the bundled production sample</p>
              </div>
              <div className="rounded-[1.8rem] border border-white/10 bg-white/6 p-5 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.24em] text-white/42">14-day spend</p>
                <p className="mt-3 text-3xl font-semibold text-white">{formatCurrency(overviewStats.spend14d)}</p>
                <p className="mt-2 text-sm text-white/52">Broken down by model, tools, storage, and retries</p>
              </div>
              <div className="rounded-[1.8rem] border border-white/10 bg-white/6 p-5 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.24em] text-white/42">Total tokens</p>
                <p className="mt-3 text-3xl font-semibold text-white">
                  {formatCompactNumber(overviewStats.totalTokens)}
                </p>
                <p className="mt-2 text-sm text-white/52">Input, output, and cache footprint included</p>
              </div>
            </div>
          </AnimatedIn>

          <AnimatedIn className="grid gap-4 lg:pl-6" delay={0.12}>
            <div className="rounded-[2rem] border border-white/10 bg-white/6 p-6 shadow-[0_35px_100px_-48px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-white/42">Live incident lane</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">{featuredReport.title}</h2>
                </div>
                <div className="rounded-full border border-rose-300/18 bg-rose-300/10 px-4 py-1.5 text-sm text-rose-100">
                  {featuredReport.severity}
                </div>
              </div>
              <p className="text-sm leading-7 text-white/60">{featuredReport.summary}</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1.4rem] border border-white/8 bg-black/20 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/36">Linked run</p>
                  <p className="mt-2 font-mono text-sm text-white/78">{featuredRun.id}</p>
                  <p className="mt-2 text-sm text-white/52">{featuredRun.summary}</p>
                </div>
                <div className="rounded-[1.4rem] border border-white/8 bg-black/20 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/36">Prompt release</p>
                  <p className="mt-2 text-lg font-semibold text-white">{latestPromptFamilies[0].version}</p>
                  <p className="mt-2 text-sm text-white/52">{latestPromptFamilies[0].changeSummary}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.8rem] border border-white/10 bg-white/6 p-5 backdrop-blur-xl">
                <div className="mb-4 flex items-center gap-3">
                  <GaugeCircle className="size-5 text-cyan-100" />
                  <p className="font-medium text-white">Operator-grade dashboards</p>
                </div>
                <p className="text-sm leading-7 text-white/56">
                  High-signal cards, restrained motion, and enough density to feel like a real control plane without tipping into noisy dashboard wallpaper.
                </p>
              </div>
              <div className="rounded-[1.8rem] border border-white/10 bg-white/6 p-5 backdrop-blur-xl">
                <div className="mb-4 flex items-center gap-3">
                  <BrainCircuit className="size-5 text-cyan-100" />
                  <p className="font-medium text-white">Built for agent systems</p>
                </div>
                <p className="text-sm leading-7 text-white/56">
                  Runs, prompts, evals, tool calls, retry budgets, and incident response are first-class citizens instead of awkward afterthoughts.
                </p>
              </div>
            </div>
          </AnimatedIn>
        </section>

        <section className="grid gap-5 pb-10 lg:grid-cols-3">
          {landingFeatures.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <AnimatedIn
                key={feature.title}
                delay={0.08 + index * 0.05}
                className="rounded-[1.9rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/8 text-cyan-100">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/58">{feature.description}</p>
              </AnimatedIn>
            );
          })}
        </section>

        <AnimatedIn className="pb-6" delay={0.22}>
          <div className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-2xl sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-white/38">Why it holds together</p>
                <h2 className="mt-3 font-heading text-3xl text-white">
                  A cohesive operator surface, not a disconnected UI kit.
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-white/58">
                  The routes share linked data, reusable primitives, consistent metadata, and
                  operator-first language so the app reads like software, not a landing page
                  exercise.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/runs"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "rounded-full border-white/10 bg-black/20 text-white hover:bg-white/10",
                  )}
                >
                  Browse runs
                </Link>
                <Link
                  href="/reports/edge-router-cache"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "rounded-full bg-white text-slate-950 hover:bg-white/90",
                  )}
                >
                  Read incident report
                  <FileWarning className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </AnimatedIn>
      </div>
    </div>
  );
}
