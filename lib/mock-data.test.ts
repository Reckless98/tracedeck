import { describe, expect, it } from "vitest";

import {
  getPromptVersionsByFamily,
  getRunById,
  latestPromptFamilies,
  promptVersions,
  runStatusCounts,
  runs,
} from "./mock-data";

describe("mock data helpers", () => {
  it("keeps the latest prompt version for each family", () => {
    const familyCount = new Set(promptVersions.map((prompt) => prompt.family)).size;

    expect(latestPromptFamilies).toHaveLength(familyCount);

    for (const latestPrompt of latestPromptFamilies) {
      const expected = [...getPromptVersionsByFamily(latestPrompt.family)].sort((left, right) =>
        right.releasedAt.localeCompare(left.releasedAt),
      )[0];

      expect(latestPrompt.id).toBe(expected.id);
    }
  });

  it("derives run status counts from the bundled run list", () => {
    const derivedCounts = runs.reduce(
      (counts, run) => {
        counts[run.status] += 1;
        return counts;
      },
      {
        completed: 0,
        failed: 0,
        running: 0,
        queued: 0,
      },
    );

    expect(runStatusCounts).toEqual(derivedCounts);
  });

  it("retrieves known runs and misses unknown ids cleanly", () => {
    expect(getRunById("run_edge_router_cache")?.agent).toBe("Astra Support Escalation");
    expect(getRunById("missing-run")).toBeUndefined();
  });
});
