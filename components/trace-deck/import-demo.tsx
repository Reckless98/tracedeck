"use client";

import { type ChangeEvent, useMemo, useState } from "react";
import { FileJson2, Sparkles, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { demoImportPayload } from "@/lib/mock-data";

type PayloadKind = "run" | "report" | "unknown";

type ValidationState =
  | {
      valid: false;
      message: string;
    }
  | {
      valid: true;
      kind: PayloadKind;
      preview: Record<string, unknown>;
      message: string;
    };

function inferPayloadKind(value: unknown): PayloadKind {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return "unknown";
  }

  const record = value as Record<string, unknown>;

  if ("traceId" in record && "costUsd" in record) {
    return "run";
  }

  if ("severity" in record && "relatedRunIds" in record) {
    return "report";
  }

  return "unknown";
}

export function ImportDemo() {
  const [raw, setRaw] = useState(JSON.stringify(demoImportPayload.run, null, 2));
  const [validation, setValidation] = useState<ValidationState>({
    valid: true,
    kind: "run",
    preview: demoImportPayload.run,
    message: "Parsed a run payload with trace, model, and cost fields.",
  });

  const previewEntries = useMemo(() => {
    if (!validation.valid) {
      return [];
    }

    return Object.entries(validation.preview).slice(0, 8);
  }, [validation]);

  function validateInput(nextValue: string) {
    setRaw(nextValue);

    try {
      const parsed = JSON.parse(nextValue) as Record<string, unknown>;
      const kind = inferPayloadKind(parsed);

      setValidation({
        valid: true,
        kind,
        preview: parsed,
        message:
          kind === "run"
            ? "Parsed a run payload with trace, model, and cost fields."
            : kind === "report"
              ? "Parsed an incident report payload with severity and related runs."
              : "JSON parsed successfully, but the shape does not match the demo run/report contract yet.",
      });
    } catch (error) {
      setValidation({
        valid: false,
        message: error instanceof Error ? error.message : "Invalid JSON",
      });
    }
  }

  function handleFileUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === "string" ? reader.result : "";
      validateInput(text);
    };
    reader.readAsText(file);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
      <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white">Payload editor</CardTitle>
          <CardDescription className="text-white/55">
            Paste a JSON payload or upload a file to preview how TraceDeck would classify it.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              className="rounded-full border-white/10 bg-black/20 text-white/72"
              onClick={() => validateInput(JSON.stringify(demoImportPayload.run, null, 2))}
            >
              <Sparkles className="size-4" />
              Load sample run
            </Button>
            <Button
              type="button"
              variant="outline"
              className="rounded-full border-white/10 bg-black/20 text-white/72"
              onClick={() => validateInput(JSON.stringify(demoImportPayload.report, null, 2))}
            >
              <FileJson2 className="size-4" />
              Load sample report
            </Button>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-white/72">
              <Upload className="size-4" />
              Upload JSON
              <input type="file" accept=".json,application/json" className="hidden" onChange={handleFileUpload} />
            </label>
          </div>
          <Textarea
            value={raw}
            onChange={(event) => validateInput(event.target.value)}
            className="min-h-[420px] rounded-[1.6rem] border-white/10 bg-black/25 font-mono text-[13px] leading-6 text-white"
          />
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white">Validation result</CardTitle>
            <CardDescription className="text-white/55">
              Instant, local-only parsing with the same shape expectations used across the demo.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              className={`rounded-[1.4rem] border p-4 text-sm leading-7 ${
                validation.valid
                  ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-100"
                  : "border-rose-400/20 bg-rose-400/10 text-rose-100"
              }`}
            >
              {validation.message}
            </div>
            {validation.valid ? (
              <div className="grid gap-3">
                <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/38">Detected type</p>
                  <p className="mt-2 text-lg font-semibold text-white">{validation.kind}</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/38">Top-level keys</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    {Object.keys(validation.preview).length}
                  </p>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>

        <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white">Preview</CardTitle>
            <CardDescription className="text-white/55">
              First fields rendered as operator-facing metadata.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {previewEntries.length > 0 ? (
              previewEntries.map(([key, value]) => (
                <div key={key} className="rounded-2xl border border-white/8 bg-black/20 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/38">{key}</p>
                  <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-mono text-[13px] leading-6 text-white/76">
                    {typeof value === "object" ? JSON.stringify(value, null, 2) : String(value)}
                  </pre>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-white/8 bg-black/20 p-4 text-sm text-white/54">
                Fix the JSON syntax to restore the preview.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
