export type PayloadKind = "run" | "report" | "unknown";

export function inferPayloadKind(value: unknown): PayloadKind {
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

export function getImportValidationMessage(kind: PayloadKind) {
  switch (kind) {
    case "run":
      return "Parsed a run payload with trace, model, and cost fields.";
    case "report":
      return "Parsed an incident report payload with severity and related runs.";
    default:
      return "JSON parsed successfully, but the shape does not match the current run or report contract.";
  }
}
