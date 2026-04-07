"use client";

import { useMemo, useState } from "react";
import { diffLines } from "diff";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDateTime } from "@/lib/format";
import { promptVersions, type PromptVersion } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type DiffRow = {
  leftLineNumber?: number;
  rightLineNumber?: number;
  leftText?: string;
  rightText?: string;
  kind: "same" | "added" | "removed";
};

function buildDiffRows(left: PromptVersion, right: PromptVersion) {
  const rows: DiffRow[] = [];
  let leftLine = 1;
  let rightLine = 1;

  for (const part of diffLines(left.prompt, right.prompt)) {
    const lines = part.value.replace(/\n$/, "").split("\n");

    if (lines.length === 1 && lines[0] === "") {
      continue;
    }

    for (const line of lines) {
      if (part.added) {
        rows.push({
          rightLineNumber: rightLine,
          rightText: line,
          kind: "added",
        });
        rightLine += 1;
        continue;
      }

      if (part.removed) {
        rows.push({
          leftLineNumber: leftLine,
          leftText: line,
          kind: "removed",
        });
        leftLine += 1;
        continue;
      }

      rows.push({
        leftLineNumber: leftLine,
        rightLineNumber: rightLine,
        leftText: line,
        rightText: line,
        kind: "same",
      });
      leftLine += 1;
      rightLine += 1;
    }
  }

  return rows;
}

export function PromptDiffViewer() {
  const families = useMemo(
    () => Array.from(new Set(promptVersions.map((version) => version.family))),
    [],
  );
  const [family, setFamily] = useState(families[0]);

  const familyVersions = useMemo(
    () =>
      promptVersions
        .filter((version) => version.family === family)
        .sort((left, right) => left.releasedAt.localeCompare(right.releasedAt)),
    [family],
  );

  const [baseId, setBaseId] = useState(familyVersions.at(-2)?.id ?? familyVersions[0]?.id ?? "");
  const [compareId, setCompareId] = useState(familyVersions.at(-1)?.id ?? familyVersions[0]?.id ?? "");

  const baseVersion = familyVersions.find((version) => version.id === baseId) ?? familyVersions[0];
  const compareVersion =
    familyVersions.find((version) => version.id === compareId) ?? familyVersions.at(-1) ?? familyVersions[0];

  const diffRows = useMemo(() => {
    if (!baseVersion || !compareVersion) {
      return [];
    }

    return buildDiffRows(baseVersion, compareVersion);
  }, [baseVersion, compareVersion]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {families.map((familyOption) => (
          <Button
            key={familyOption}
            type="button"
            variant="outline"
            size="sm"
            className={cn(
              "rounded-full border-white/10 bg-black/20 px-4 text-white/62 hover:text-white",
              family === familyOption && "border-cyan-300/35 bg-cyan-300/10 text-white",
            )}
            onClick={() => {
              setFamily(familyOption);
              const scopedVersions = promptVersions
                .filter((version) => version.family === familyOption)
                .sort((left, right) => left.releasedAt.localeCompare(right.releasedAt));
              setBaseId(scopedVersions.at(-2)?.id ?? scopedVersions[0]?.id ?? "");
              setCompareId(scopedVersions.at(-1)?.id ?? scopedVersions[0]?.id ?? "");
            }}
          >
            {familyOption}
          </Button>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {[baseVersion, compareVersion].map((version, index) => {
          const isBase = index === 0;

          return (
            <Card key={version.id} className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-white">{isBase ? "Base version" : "Compare version"}</CardTitle>
                <CardDescription className="text-white/55">
                  {version.version} on {formatDateTime(version.releasedAt)}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3">
                  {familyVersions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      className={cn(
                        "rounded-2xl border px-4 py-3 text-left transition-all",
                        option.id === version.id
                          ? "border-cyan-300/30 bg-cyan-300/10"
                          : "border-white/8 bg-black/20 hover:border-white/15 hover:bg-white/[0.06]",
                      )}
                      onClick={() => (isBase ? setBaseId(option.id) : setCompareId(option.id))}
                    >
                      <div className="mb-1 flex items-center justify-between gap-3">
                        <span className="font-medium text-white">{option.version}</span>
                        <span className="text-xs uppercase tracking-[0.24em] text-white/35">
                          {option.model}
                        </span>
                      </div>
                      <p className="text-sm leading-6 text-white/56">{option.changeSummary}</p>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {baseVersion && compareVersion ? (
        <Card className="rounded-[1.8rem] border-white/10 bg-white/6 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white">
              {baseVersion.version} to {compareVersion.version}
            </CardTitle>
            <CardDescription className="text-white/55">
              Side-by-side prompt diff with added and removed lines highlighted.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-0 overflow-hidden rounded-[1.5rem] border border-white/8 bg-black/25 lg:grid-cols-2">
              <div className="border-b border-white/8 px-4 py-3 text-sm font-medium text-white/72 lg:border-b-0 lg:border-r">
                {baseVersion.version}
              </div>
              <div className="px-4 py-3 text-sm font-medium text-white/72">{compareVersion.version}</div>

              <div className="max-h-[720px] overflow-auto border-r border-white/8">
                {diffRows.map((row, index) => (
                  <div
                    key={`left-${index}`}
                    className={cn(
                      "grid grid-cols-[64px_1fr] gap-3 border-t border-white/6 px-4 py-2 text-sm",
                      row.kind === "removed" && "bg-rose-400/10",
                    )}
                  >
                    <span className="font-mono text-xs text-white/28">{row.leftLineNumber ?? ""}</span>
                    <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-[13px] leading-6 text-white/78">
                      {row.leftText ?? ""}
                    </pre>
                  </div>
                ))}
              </div>

              <div className="max-h-[720px] overflow-auto">
                {diffRows.map((row, index) => (
                  <div
                    key={`right-${index}`}
                    className={cn(
                      "grid grid-cols-[64px_1fr] gap-3 border-t border-white/6 px-4 py-2 text-sm",
                      row.kind === "added" && "bg-emerald-400/10",
                    )}
                  >
                    <span className="font-mono text-xs text-white/28">{row.rightLineNumber ?? ""}</span>
                    <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-[13px] leading-6 text-white/78">
                      {row.rightText ?? ""}
                    </pre>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
