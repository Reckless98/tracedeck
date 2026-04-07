import { describe, expect, it } from "vitest";

import { formatDate, formatDateTime, formatDuration, formatPercent } from "./format";

describe("format helpers", () => {
  it("formats durations across milliseconds, minutes, and hours", () => {
    expect(formatDuration(840)).toBe("840ms");
    expect(formatDuration(184000)).toBe("3m 4s");
    expect(formatDuration(3660000)).toBe("1h 1m");
  });

  it("renders UTC timestamps consistently", () => {
    expect(formatDateTime("2026-04-07T06:18:00Z")).toBe("Apr 7, 2026 06:18 UTC");
    expect(formatDate("2026-04-07T06:18:00Z")).toBe("Apr 7, 2026");
  });

  it("keeps percentage precision explicit", () => {
    expect(formatPercent(96.34, 1)).toBe("96.3%");
  });
});
