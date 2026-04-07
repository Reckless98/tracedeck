import type { Metadata } from "next";
import { GitCompareArrows, ShieldCheck, Sparkles, TimerReset } from "lucide-react";

import { MetricCard } from "@/components/trace-deck/metric-card";
import { PageHeader } from "@/components/trace-deck/page-header";
import { PromptDiffViewer } from "@/components/trace-deck/prompt-diff-viewer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDateTime } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";
import { latestPromptFamilies, promptVersions } from "@/lib/mock-data";

export const metadata: Metadata = buildMetadata({
  title: "Prompts",
  description:
    "Review prompt releases, compare versions, and connect prompt changes to operational outcomes.",
});

export default function PromptsPage() {
  const newestPrompt = promptVersions.at(-1)!;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Prompts"
        title="Version prompt behavior like it affects production"
        description="Prompt releases are tied to operational outcomes here: safer escalation, lower cost drift, and fewer retries wasted on weak evidence."
      />

      <div className="grid gap-4 xl:grid-cols-4">
        <MetricCard
          label="Latest release"
          value={newestPrompt.version}
          detail={`${newestPrompt.family} is the newest prompt family update in the bundle.`}
          icon={<Sparkles className="size-5" />}
        />
        <MetricCard
          label="Safety score"
          value={`${newestPrompt.metrics.safety}%`}
          detail="Safety score for the most recent incident triage release."
          icon={<ShieldCheck className="size-5" />}
        />
        <MetricCard
          label="Latency"
          value={`${newestPrompt.metrics.latencyMs}ms`}
          detail="Measured evaluation latency for the latest production prompt."
          icon={<TimerReset className="size-5" />}
        />
        <MetricCard
          label="Diff ready"
          value={`${promptVersions.length} versions`}
          detail="Multiple prompt families with side-by-side diffing wired into the UI."
          icon={<GitCompareArrows className="size-5" />}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {latestPromptFamilies.map((prompt) => (
          <Card key={prompt.id} className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-white">{prompt.family}</CardTitle>
                  <CardDescription className="mt-2 text-white/55">
                    Released {formatDateTime(prompt.releasedAt)}
                  </CardDescription>
                </div>
                <Badge className="border-white/10 bg-white/[0.06] text-white/72">{prompt.version}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm leading-7 text-white/58">{prompt.changeSummary}</p>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/36">Accuracy</p>
                  <p className="mt-2 text-lg font-semibold text-white">{prompt.metrics.accuracy}%</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/36">Safety</p>
                  <p className="mt-2 text-lg font-semibold text-white">{prompt.metrics.safety}%</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/36">Cost delta</p>
                  <p className="mt-2 text-lg font-semibold text-white">{prompt.metrics.costDelta}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <PromptDiffViewer />
    </div>
  );
}
