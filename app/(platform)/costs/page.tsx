import type { Metadata } from "next";
import { BanknoteArrowUp, Coins, Flame, PiggyBank } from "lucide-react";

import {
  CostCompositionChart,
  IncidentDriverChart,
  ModelMixChart,
} from "@/components/trace-deck/chart-blocks";
import { MetricCard } from "@/components/trace-deck/metric-card";
import { PageHeader } from "@/components/trace-deck/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency, formatPercent } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";
import { costSeries, modelMix, overviewStats } from "@/lib/mock-data";

const averageDailySpend = overviewStats.spend14d / costSeries.length;
const modelPremiumShare = modelMix.find((item) => item.name === "gpt-5.4")?.value ?? 0;

export const metadata: Metadata = buildMetadata({
  title: "Costs",
  description:
    "Understand spend by model mix, retry burn, and incident-driven overhead before costs become opaque.",
});

export default function CostsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Costs"
        title="See where the money goes before the burn feels mysterious"
        description="TraceDeck splits spend into the layers operators actually influence: model choice, tool behavior, retry waste, and incident-driven overhead."
      />

      <div className="grid gap-4 xl:grid-cols-4">
        <MetricCard
          label="14-day spend"
          value={formatCurrency(overviewStats.spend14d)}
          detail="Total modeled spend across the bundled analytics window."
          icon={<Coins className="size-5" />}
        />
        <MetricCard
          label="Retry burn"
          value={formatCurrency(overviewStats.retrySpend14d)}
          detail="Direct cost attributed to retries and unproductive re-execution."
          icon={<Flame className="size-5" />}
        />
        <MetricCard
          label="Average daily"
          value={formatCurrency(averageDailySpend)}
          detail="Daily blended cost across models, tools, storage, and retries."
          icon={<PiggyBank className="size-5" />}
        />
        <MetricCard
          label="Top-tier model share"
          value={formatPercent(modelPremiumShare)}
          detail="Portion of spend carried by the highest-capability model tier."
          icon={<BanknoteArrowUp className="size-5" />}
        />
      </div>

      <div className="grid gap-6 2xl:grid-cols-[1.12fr_0.88fr]">
        <CostCompositionChart />
        <ModelMixChart />
      </div>

      <div className="grid gap-6 2xl:grid-cols-[1.05fr_0.95fr]">
        <IncidentDriverChart />
        <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white">Cost posture</CardTitle>
            <CardDescription className="text-white/55">
              A little product thinking, because pretty charts without operator advice are decorative.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="rounded-[1.5rem] border border-white/8 bg-black/20 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-white/36">Observation</p>
              <p className="mt-3 text-sm leading-7 text-white/58">
                The most expensive layer is still top-tier model usage, but the sharpest week-over-week
                jump comes from retry burn attached to unstable tools and weak stop conditions.
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-white/8 bg-black/20 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-white/36">Operator move</p>
              <p className="mt-3 text-sm leading-7 text-white/58">
                Fixing the retry policy on the retrieval and importer lanes would likely save more than downshifting models blindly, while also improving reliability.
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-cyan-300/18 bg-cyan-300/8 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-cyan-100/70">Budget note</p>
              <p className="mt-3 text-sm leading-7 text-cyan-50/80">
                Spend is framed in terms of operator leverage, not vanity totals. That makes it easier
                to spot where reliability work will save money fastest.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
