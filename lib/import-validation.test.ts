import { describe, expect, it } from "vitest";

import { getImportValidationMessage, inferPayloadKind } from "./import-validation";
import { demoImportPayload } from "./mock-data";

describe("import validation helpers", () => {
  it("detects run payloads from the bundled sample", () => {
    expect(inferPayloadKind(demoImportPayload.run)).toBe("run");
  });

  it("detects report payloads from the bundled sample", () => {
    expect(inferPayloadKind(demoImportPayload.report)).toBe("report");
  });

  it("returns a clear fallback message for unknown payloads", () => {
    expect(inferPayloadKind({ foo: "bar" })).toBe("unknown");
    expect(getImportValidationMessage("unknown")).toContain("does not match");
  });
});
