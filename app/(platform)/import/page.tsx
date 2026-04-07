import { FileJson2, ShieldCheck, WandSparkles } from "lucide-react";

import { ImportDemo } from "@/components/trace-deck/import-demo";
import { MetricCard } from "@/components/trace-deck/metric-card";
import { PageHeader } from "@/components/trace-deck/page-header";

export default function ImportPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Import"
        title="Preview trace JSON before it hits anything expensive"
        description="The import demo stays local and mock-backed, but it still behaves like a real operator surface: parse, classify, preview, and surface schema shape issues immediately."
      />

      <div className="grid gap-4 xl:grid-cols-3">
        <MetricCard
          label="Supported demo types"
          value="Run + report"
          detail="The preview can infer run payloads and incident report payloads out of the box."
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
