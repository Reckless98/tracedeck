import type { Metadata } from "next";
import { FileJson2, ShieldCheck, WandSparkles } from "lucide-react";

import { ImportDemo } from "@/components/trace-deck/import-demo";
import { MetricCard } from "@/components/trace-deck/metric-card";
import { PageHeader } from "@/components/trace-deck/page-header";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Import",
  description:
    "Preview trace and incident payloads locally before they reach an ingest pipeline or control plane.",
});

export default function ImportPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Import"
        title="Preview trace JSON before it hits anything expensive"
        description="This import view stays local and backend-free, but it still behaves like an operator surface: parse, classify, preview, and surface schema issues immediately."
      />

      <div className="grid gap-4 xl:grid-cols-3">
        <MetricCard
          label="Supported payloads"
          value="Run + report"
          detail="The preview can infer run payloads and incident reports out of the box."
          icon={<FileJson2 className="size-5" />}
        />
        <MetricCard
          label="Validation mode"
          value="Local only"
          detail="No backend, no uploads, no network dependency required to exercise the workflow."
          icon={<ShieldCheck className="size-5" />}
        />
        <MetricCard
          label="Operator benefit"
          value="Fast feedback"
          detail="Shape mismatches become visible before malformed imports can poison the control plane."
          icon={<WandSparkles className="size-5" />}
        />
      </div>

      <ImportDemo />
    </div>
  );
}
