export type RunStatus = "completed" | "failed" | "running" | "queued";
export type Severity = "low" | "medium" | "high" | "critical";
export type IncidentStatus = "open" | "monitoring" | "resolved";

export type ToolCallStatus = "completed" | "failed" | "retried";

export type ToolCall = {
  id: string;
  name: string;
  category: string;
  status: ToolCallStatus;
  latencyMs: number;
  costUsd: number;
  attempts: number;
  input: string;
  output: string;
};

export type RunTimelineEvent = {
  offset: string;
  title: string;
  detail: string;
  kind: "system" | "model" | "tool" | "guardrail" | "incident";
};

export type RunRecord = {
  id: string;
  traceId: string;
  agent: string;
  workflow: string;
  environment: "production" | "staging";
  region: string;
  status: RunStatus;
  model: string;
  promptVersionId: string;
  startedAt: string;
  durationMs: number;
  costUsd: number;
  score: number;
  confidence: number;
  userSatisfaction: number;
  inputSummary: string;
  summary: string;
  tags: string[];
  tokens: {
    input: number;
    output: number;
    cached: number;
  };
  toolCalls: ToolCall[];
  timeline: RunTimelineEvent[];
  relatedReportId?: string;
};

export type PromptVersion = {
  id: string;
  family: string;
  version: string;
  author: string;
  model: string;
  releasedAt: string;
  changeSummary: string;
  notes: string;
  tags: string[];
  metrics: {
    accuracy: number;
    latencyMs: number;
    costDelta: number;
    safety: number;
  };
  prompt: string;
};

export type EvalSuite = {
  id: string;
  name: string;
  owner: string;
  coverage: number;
  passRate: number;
  trend: number;
  lastRunAt: string;
  focus: string;
  categories: Array<{
    name: string;
    score: number;
    target: number;
  }>;
  leaderboard: Array<{
    label: string;
    score: number;
    delta: number;
    note: string;
  }>;
};

export type IncidentTimelineEvent = {
  time: string;
  title: string;
  detail: string;
  type: "detect" | "contain" | "recover" | "follow-up";
};

export type IncidentActionItem = {
  owner: string;
  title: string;
  status: "planned" | "in progress" | "done";
  dueAt: string;
};

export type IncidentReport = {
  id: string;
  title: string;
  severity: Severity;
  status: IncidentStatus;
  openedAt: string;
  resolvedAt?: string;
  source: string;
  owner: string;
  summary: string;
  impact: string;
  customerImpact: string;
  rootCause: string;
  detectionGap: string;
  relatedRunIds: string[];
  timeline: IncidentTimelineEvent[];
  actionItems: IncidentActionItem[];
};

export type CostDay = {
  day: string;
  total: number;
  models: number;
  tools: number;
  storage: number;
  retries: number;
  runs: number;
  successRate: number;
};

const tool = (
  id: string,
  name: string,
  category: string,
  status: ToolCallStatus,
  latencyMs: number,
  costUsd: number,
  input: string,
  output: string,
  attempts = 1,
): ToolCall => ({
  id,
  name,
  category,
  status,
  latencyMs,
  costUsd,
  attempts,
  input,
  output,
});

const event = (
  offset: string,
  title: string,
  detail: string,
  kind: RunTimelineEvent["kind"],
): RunTimelineEvent => ({
  offset,
  title,
  detail,
  kind,
});

export const promptVersions: PromptVersion[] = [
  {
    id: "prompt_incident_v9",
    family: "Incident Triage Router",
    version: "v9",
    author: "Aria Chen",
    model: "gpt-5.4-mini",
    releasedAt: "2026-02-12T09:00:00Z",
    changeSummary: "Initial production rollout for trace-first incident routing.",
    notes: "Optimized for short, reliable summaries during high pager noise.",
    tags: ["router", "prod", "triage"],
    metrics: {
      accuracy: 88,
      latencyMs: 1380,
      costDelta: 0,
      safety: 91,
    },
    prompt: `SYSTEM
You are TraceDeck Incident Triage, an observability copilot for AI agent failures.

MISSION
- Classify incidents quickly.
- Gather enough evidence for the on-call team to act.
- Keep summaries brief and operational.

RULES
- Always produce a severity guess.
- If tool data is missing, continue with best effort.
- Summaries should stay under 120 words.

OUTPUT JSON
- severity
- owner_team
- probable_cause
- evidence
- next_action`,
  },
  {
    id: "prompt_incident_v10",
    family: "Incident Triage Router",
    version: "v10",
    author: "Aria Chen",
    model: "gpt-5.4-mini",
    releasedAt: "2026-02-27T14:30:00Z",
    changeSummary: "Added evidence hygiene and missing-data reporting.",
    notes: "Reduced false confidence on partial traces.",
    tags: ["router", "evidence", "safety"],
    metrics: {
      accuracy: 90,
      latencyMs: 1440,
      costDelta: 4,
      safety: 94,
    },
    prompt: `SYSTEM
You are TraceDeck Incident Triage, an observability copilot for AI agent failures.

MISSION
- Classify incidents quickly.
- Gather enough evidence for the on-call team to act.
- Keep summaries brief and operational.

RULES
- Always produce a severity guess.
- Validate every claim against at least one trace artifact.
- If tool data is missing, mark evidence gaps explicitly.
- Summaries should stay under 120 words.

OUTPUT JSON
- severity
- confidence
- owner_team
- probable_cause
- evidence
- missing_data
- next_action`,
  },
  {
    id: "prompt_incident_v11",
    family: "Incident Triage Router",
    version: "v11",
    author: "Mina Alvarez",
    model: "gpt-5.4",
    releasedAt: "2026-03-19T10:05:00Z",
    changeSummary: "Introduced guardrail checks for customer-impact statements.",
    notes: "Improved incident comms by forcing explicit uncertainty when blast radius is unclear.",
    tags: ["router", "guardrails", "customer-impact"],
    metrics: {
      accuracy: 93,
      latencyMs: 1520,
      costDelta: 9,
      safety: 97,
    },
    prompt: `SYSTEM
You are TraceDeck Incident Triage, an observability copilot for AI agent failures.

MISSION
- Classify incidents quickly.
- Gather enough evidence for the on-call team to act.
- Keep summaries brief and operational.

RULES
- Always produce a severity guess.
- Validate every claim against at least one trace artifact.
- If tool data is missing, mark evidence gaps explicitly.
- Never invent customer impact. Use "unconfirmed" when evidence is weak.
- Summaries should stay under 120 words.

OUTPUT JSON
- severity
- confidence
- owner_team
- probable_cause
- evidence
- missing_data
- customer_impact_state
- next_action`,
  },
  {
    id: "prompt_incident_v12",
    family: "Incident Triage Router",
    version: "v12",
    author: "Mina Alvarez",
    model: "gpt-5.4",
    releasedAt: "2026-04-03T07:45:00Z",
    changeSummary: "Added tool-call verification, retry budget awareness, and escalation thresholds.",
    notes: "Current production default used for high-value incident automation.",
    tags: ["router", "budget", "verification"],
    metrics: {
      accuracy: 96,
      latencyMs: 1490,
      costDelta: -7,
      safety: 98,
    },
    prompt: `SYSTEM
You are TraceDeck Incident Triage, an observability copilot for AI agent failures.

MISSION
- Classify incidents quickly.
- Gather enough evidence for the on-call team to act.
- Keep summaries brief and operational.

RULES
- Always produce a severity guess.
- Validate every claim against at least one trace artifact.
- If tool data is missing, mark evidence gaps explicitly.
- Never invent customer impact. Use "unconfirmed" when evidence is weak.
- Verify tool results before citing them in the final summary.
- If retries exceed budget, recommend human escalation instead of another loop.
- Summaries should stay under 120 words.

OUTPUT JSON
- severity
- confidence
- owner_team
- probable_cause
- evidence
- missing_data
- customer_impact_state
- retry_budget_state
- escalation_recommendation
- next_action`,
  },
  {
    id: "prompt_recovery_v4",
    family: "Recovery Playbook Composer",
    version: "v4",
    author: "Avery Kim",
    model: "gpt-5.4-mini",
    releasedAt: "2026-03-06T15:00:00Z",
    changeSummary: "Playbook generator tuned for shorter operator handoffs.",
    notes: "Used in support and reliability recovery flows.",
    tags: ["recovery", "playbook"],
    metrics: {
      accuracy: 89,
      latencyMs: 1180,
      costDelta: 0,
      safety: 93,
    },
    prompt: `SYSTEM
You write incident recovery playbooks for AI operations teams.

RESPONSE SHAPE
- containment
- rollback
- validation
- owner`,
  },
  {
    id: "prompt_recovery_v5",
    family: "Recovery Playbook Composer",
    version: "v5",
    author: "Avery Kim",
    model: "gpt-5.4",
    releasedAt: "2026-03-28T11:40:00Z",
    changeSummary: "Added rollback safety checks and post-recovery validation steps.",
    notes: "Current fallback prompt for failed run remediation.",
    tags: ["recovery", "rollback", "validation"],
    metrics: {
      accuracy: 92,
      latencyMs: 1210,
      costDelta: 3,
      safety: 96,
    },
    prompt: `SYSTEM
You write incident recovery playbooks for AI operations teams.

RULES
- Prefer the fastest reversible containment.
- Include rollback conditions.
- Include operator validation after recovery.

RESPONSE SHAPE
- containment
- rollback
- validation
- owner
- risk_notes`,
  },
];

export const runs: RunRecord[] = [
  {
    id: "run_edge_router_cache",
    traceId: "trc_01J6Q92A7KCE",
    agent: "Astra Support Escalation",
    workflow: "incident-triage",
    environment: "production",
    region: "us-east-1",
    status: "completed",
    model: "gpt-5.4",
    promptVersionId: "prompt_incident_v12",
    startedAt: "2026-04-07T06:18:00Z",
    durationMs: 184000,
    costUsd: 4.23,
    score: 96,
    confidence: 94,
    userSatisfaction: 91,
    inputSummary: "Investigate payment retries spiking after a tenant routing cache refresh.",
    summary:
      "The run isolated a stale edge routing cache, linked the blast radius to EU tenants only, and recommended a scoped cache flush instead of a global rollback.",
    tags: ["billing", "p1", "cache"],
    tokens: {
      input: 18240,
      output: 2430,
      cached: 6120,
    },
    toolCalls: [
      tool(
        "tool_trace_fetch",
        "Trace Fetch",
        "observability",
        "completed",
        420,
        0.48,
        "Load last 120 traces for /payments/retry",
        "120 traces loaded with region and tenant tags",
      ),
      tool(
        "tool_topology_map",
        "Topology Map",
        "infrastructure",
        "completed",
        680,
        0.62,
        "Resolve edge-router dependency graph",
        "Edge router cache cluster identified as common upstream hop",
      ),
      tool(
        "tool_guardrail_impact",
        "Impact Guardrail",
        "policy",
        "completed",
        360,
        0.19,
        "Validate customer-impact claim against confirmed telemetry",
        "Customer impact confirmed for 18 tenants, payments delayed but not dropped",
      ),
      tool(
        "tool_playbook_writer",
        "Playbook Writer",
        "response",
        "completed",
        910,
        0.86,
        "Draft containment for stale regional cache",
        "Recommended regional flush with cache drift check and shadow replay",
      ),
    ],
    timeline: [
      event("00:00", "Run started", "Pager event routed from billing reliability stream.", "system"),
      event("00:12", "Evidence clustered", "Cross-region comparison narrowed anomaly to EU edge routing.", "tool"),
      event("01:06", "Guardrail passed", "Customer impact statement verified against trace and retry logs.", "guardrail"),
      event("02:11", "Root cause proposed", "Stale edge-router cache drift after warmup deployment.", "model"),
      event("03:04", "Containment ready", "Generated scoped flush plan and rollout checks.", "incident"),
    ],
    relatedReportId: "edge-router-cache",
  },
  {
    id: "run_vector_index_timeout",
    traceId: "trc_01J6Q8RYB0J2",
    agent: "Rook Research Supervisor",
    workflow: "retrieval-debug",
    environment: "production",
    region: "eu-west-1",
    status: "failed",
    model: "gpt-5.4",
    promptVersionId: "prompt_incident_v11",
    startedAt: "2026-04-07T04:52:00Z",
    durationMs: 276000,
    costUsd: 6.81,
    score: 61,
    confidence: 58,
    userSatisfaction: 45,
    inputSummary: "Why are research responses timing out after the latest retrieval shard rebalance?",
    summary:
      "The agent narrowed the issue to vector shard contention but exhausted retry budget on index probes before producing a stable containment path.",
    tags: ["retrieval", "timeout", "p1"],
    tokens: {
      input: 23620,
      output: 3180,
      cached: 8040,
    },
    toolCalls: [
      tool(
        "tool_trace_slice",
        "Trace Slice",
        "observability",
        "completed",
        510,
        0.54,
        "Filter traces for retrieval stage > 5s",
        "Identified p99 spike on vector shard 07",
      ),
      tool(
        "tool_index_probe",
        "Index Probe",
        "retrieval",
        "retried",
        1920,
        1.84,
        "Probe shard 07 contention and queue depth",
        "Shard probe exceeded timeout twice before partial success",
        3,
      ),
      tool(
        "tool_cluster_state",
        "Cluster State",
        "infrastructure",
        "failed",
        2380,
        0.97,
        "Fetch live rebalance ownership map",
        "Ownership map request timed out with stale lease state",
        2,
      ),
      tool(
        "tool_playbook_writer",
        "Playbook Writer",
        "response",
        "completed",
        740,
        0.72,
        "Draft fallback if vector shard remains unhealthy",
        "Suggested query fanout cap and temporary shard drain",
      ),
    ],
    timeline: [
      event("00:00", "Run started", "Retrieval latency alert crossed the critical threshold.", "system"),
      event("00:28", "Hot shard detected", "Index probes flagged shard 07 queue saturation.", "tool"),
      event("01:33", "Retry budget elevated", "The agent spent most retries on live cluster ownership checks.", "guardrail"),
      event("02:54", "Containment uncertain", "No stable shard owner map was available for safe drain execution.", "model"),
      event("04:36", "Run failed", "Escalated to human operator after retry budget breach.", "incident"),
    ],
    relatedReportId: "vector-timeout-loop",
  },
  {
    id: "run_refund_policy_guardrail",
    traceId: "trc_01J6Q7NWCCG9",
    agent: "Helix Resolution Coach",
    workflow: "policy-escalation",
    environment: "production",
    region: "us-west-2",
    status: "completed",
    model: "gpt-5.4",
    promptVersionId: "prompt_recovery_v5",
    startedAt: "2026-04-07T03:15:00Z",
    durationMs: 132000,
    costUsd: 2.41,
    score: 94,
    confidence: 92,
    userSatisfaction: 97,
    inputSummary: "Draft a recovery plan when refund policy guardrails disagree with CRM intent.",
    summary:
      "Recovered the workflow by recommending a reversible policy override, preserving audit notes, and deferring customer-facing changes until validation completed.",
    tags: ["policy", "refunds", "guardrail"],
    tokens: {
      input: 12040,
      output: 1940,
      cached: 4220,
    },
    toolCalls: [
      tool(
        "tool_policy_eval",
        "Policy Eval",
        "guardrails",
        "completed",
        340,
        0.21,
        "Compare policy decision and CRM requested outcome",
        "Mismatch detected on discretionary refund authority",
      ),
      tool(
        "tool_audit_lookup",
        "Audit Lookup",
        "records",
        "completed",
        280,
        0.11,
        "Load latest supervisor approval chain",
        "Supervisor approval existed but policy cache was stale",
      ),
      tool(
        "tool_playbook_writer",
        "Playbook Writer",
        "response",
        "completed",
        620,
        0.67,
        "Draft reversible override playbook",
        "Override with audit preservation and post-action validation",
      ),
    ],
    timeline: [
      event("00:00", "Run started", "Support escalation requested a safe override path.", "system"),
      event("00:24", "Policy mismatch found", "Guardrail and CRM intent diverged on refund authority.", "guardrail"),
      event("01:02", "Audit confirmed", "Supervisor approval confirmed in audit trail.", "tool"),
      event("01:46", "Playbook generated", "Recommended reversible override with validation checklist.", "incident"),
    ],
  },
  {
    id: "run_salesops_playbook_refresh",
    traceId: "trc_01J6Q6KNRM4E",
    agent: "Atlas RevOps Agent",
    workflow: "playbook-refresh",
    environment: "staging",
    region: "us-central-1",
    status: "running",
    model: "gpt-5.4-mini",
    promptVersionId: "prompt_recovery_v5",
    startedAt: "2026-04-07T07:02:00Z",
    durationMs: 94000,
    costUsd: 1.14,
    score: 89,
    confidence: 76,
    userSatisfaction: 0,
    inputSummary: "Regenerate the sales-assist playbook after a schema extension in CRM enrichment.",
    summary:
      "The run is still synthesizing tool outputs and validating a schema-mapped playbook payload.",
    tags: ["staging", "schema", "revops"],
    tokens: {
      input: 8040,
      output: 1220,
      cached: 2980,
    },
    toolCalls: [
      tool(
        "tool_schema_diff",
        "Schema Diff",
        "validation",
        "completed",
        180,
        0.08,
        "Compare CRM enrichment schema against last deployed contract",
        "Detected 3 added nullable fields",
      ),
      tool(
        "tool_playbook_writer",
        "Playbook Writer",
        "response",
        "retried",
        840,
        0.56,
        "Regenerate playbook with new schema slots",
        "Second attempt in progress with compact field map",
        2,
      ),
    ],
    timeline: [
      event("00:00", "Run started", "Schema refresh request received from staging smoke test.", "system"),
      event("00:15", "Schema diff complete", "Nullable additions detected; no destructive changes.", "tool"),
      event("01:09", "Retry in progress", "Playbook output exceeded staging token budget on first pass.", "guardrail"),
    ],
  },
  {
    id: "run_multi_tenant_quarantine",
    traceId: "trc_01J6Q5DV4HPA",
    agent: "Northstar Watchtower",
    workflow: "blast-radius-analysis",
    environment: "production",
    region: "ap-southeast-1",
    status: "completed",
    model: "gpt-5.4",
    promptVersionId: "prompt_incident_v12",
    startedAt: "2026-04-06T22:14:00Z",
    durationMs: 166000,
    costUsd: 3.77,
    score: 97,
    confidence: 96,
    userSatisfaction: 93,
    inputSummary: "Which tenants should be quarantined after an anomalous tool execution burst?",
    summary:
      "The run grouped the anomaly to two workspace clusters, recommended tenant-level quarantine only, and avoided a broad feature freeze.",
    tags: ["security", "tenants", "quarantine"],
    tokens: {
      input: 16020,
      output: 2160,
      cached: 5400,
    },
    toolCalls: [
      tool(
        "tool_trace_cluster",
        "Trace Cluster",
        "observability",
        "completed",
        390,
        0.36,
        "Cluster anomalous runs by workspace and capability",
        "Two workspace clusters dominate the anomaly set",
      ),
      tool(
        "tool_actor_map",
        "Actor Map",
        "identity",
        "completed",
        470,
        0.27,
        "Resolve actor lineage for suspicious tool calls",
        "Anomaly isolated to delegated sandbox workers",
      ),
      tool(
        "tool_playbook_writer",
        "Playbook Writer",
        "response",
        "completed",
        760,
        0.73,
        "Draft tenant quarantine playbook",
        "Quarantine two workspaces, preserve shared model traffic",
      ),
    ],
    timeline: [
      event("00:00", "Run started", "Security anomaly feed requested tenant isolation guidance.", "system"),
      event("00:35", "Clusters formed", "Workspaces grouped by suspicious tool call burst pattern.", "tool"),
      event("01:18", "Blast radius bounded", "Shared model traffic ruled out as the common root cause.", "model"),
      event("02:46", "Quarantine plan delivered", "Recommended tenant-level isolation with low collateral risk.", "incident"),
    ],
  },
  {
    id: "run_customer_recovery_followup",
    traceId: "trc_01J6Q4C8SYD2",
    agent: "Helix Resolution Coach",
    workflow: "customer-recovery",
    environment: "production",
    region: "us-east-1",
    status: "completed",
    model: "gpt-5.4-mini",
    promptVersionId: "prompt_recovery_v5",
    startedAt: "2026-04-06T18:48:00Z",
    durationMs: 118000,
    costUsd: 1.96,
    score: 92,
    confidence: 89,
    userSatisfaction: 95,
    inputSummary: "Compose a follow-up plan after a delayed support reply incident.",
    summary:
      "Generated a recovery checklist, customer note, and internal validation path with no further escalations required.",
    tags: ["support", "recovery", "customer"],
    tokens: {
      input: 9440,
      output: 1880,
      cached: 3560,
    },
    toolCalls: [
      tool(
        "tool_case_history",
        "Case History",
        "records",
        "completed",
        240,
        0.09,
        "Load the last 20 customer interactions",
        "Retrieved case history and prior apology template performance",
      ),
      tool(
        "tool_playbook_writer",
        "Playbook Writer",
        "response",
        "completed",
        610,
        0.58,
        "Draft recovery plan and customer follow-up",
        "Generated internal checklist and external note sequence",
      ),
    ],
    timeline: [
      event("00:00", "Run started", "Customer recovery workflow triggered by support lead.", "system"),
      event("00:21", "History loaded", "Case context and prior interactions summarized.", "tool"),
      event("01:58", "Recovery ready", "Follow-up plan and validation sequence completed.", "incident"),
    ],
  },
  {
    id: "run_import_schema_probe",
    traceId: "trc_01J6Q3B1QW77",
    agent: "Northstar Watchtower",
    workflow: "import-validation",
    environment: "production",
    region: "eu-central-1",
    status: "failed",
    model: "gpt-5.4-mini",
    promptVersionId: "prompt_incident_v10",
    startedAt: "2026-04-06T14:16:00Z",
    durationMs: 93000,
    costUsd: 1.42,
    score: 54,
    confidence: 49,
    userSatisfaction: 32,
    inputSummary: "Validate a new trace import payload from a self-hosted agent fleet.",
    summary:
      "Validation failed when the importer inferred nested tool-call schemas incorrectly and wrote malformed incident evidence.",
    tags: ["import", "schema", "failure"],
    tokens: {
      input: 7860,
      output: 1210,
      cached: 2710,
    },
    toolCalls: [
      tool(
        "tool_schema_lint",
        "Schema Lint",
        "validation",
        "completed",
        220,
        0.07,
        "Validate top-level import payload",
        "Top-level fields passed schema validation",
      ),
      tool(
        "tool_nested_probe",
        "Nested Probe",
        "validation",
        "failed",
        1640,
        0.44,
        "Infer nested tool-call structure",
        "Nested arrays mixed event and tool-call records; inference collapsed",
        2,
      ),
      tool(
        "tool_guardrail_payload",
        "Payload Guardrail",
        "policy",
        "completed",
        250,
        0.06,
        "Block malformed writes on uncertain schema",
        "Write blocked and escalated to importer owner",
      ),
    ],
    timeline: [
      event("00:00", "Run started", "Import validation triggered from self-hosted fleet.", "system"),
      event("00:18", "Top-level schema passed", "Root payload fields aligned with import contract.", "tool"),
      event("00:58", "Nested inference failed", "Mixed arrays broke automatic tool-call projection.", "guardrail"),
      event("01:33", "Write blocked", "Guardrail prevented malformed incident evidence from persisting.", "incident"),
    ],
    relatedReportId: "import-schema-drift",
  },
  {
    id: "run_canary_route_shift",
    traceId: "trc_01J6Q2ZZP43K",
    agent: "Astra Support Escalation",
    workflow: "canary-analysis",
    environment: "production",
    region: "us-east-1",
    status: "queued",
    model: "gpt-5.4",
    promptVersionId: "prompt_incident_v12",
    startedAt: "2026-04-07T07:25:00Z",
    durationMs: 0,
    costUsd: 0,
    score: 0,
    confidence: 0,
    userSatisfaction: 0,
    inputSummary: "Assess whether a canary route shift caused the latest support latency increase.",
    summary:
      "Queued behind higher-severity billing and retrieval incidents.",
    tags: ["canary", "latency", "queue"],
    tokens: {
      input: 0,
      output: 0,
      cached: 0,
    },
    toolCalls: [],
    timeline: [
      event("00:00", "Queued", "Awaiting production incident lane capacity.", "system"),
    ],
  },
];

export const reports: IncidentReport[] = [
  {
    id: "edge-router-cache",
    title: "Edge router cache served stale tenant routes",
    severity: "critical",
    status: "monitoring",
    openedAt: "2026-04-07T06:05:00Z",
    source: "Billing reliability stream",
    owner: "Traffic Platform",
    summary:
      "A regional cache warmup job loaded stale tenant route metadata, causing payment retry fanout and delayed recoveries for EU traffic.",
    impact:
      "Payment retries increased 3.4x in eu-west-1 and eu-central-1. Automated retries eventually succeeded, but latency breached the SLO for 18 tenants.",
    customerImpact:
      "Customers experienced delayed payment confirmations for up to 9 minutes. No payment records were lost.",
    rootCause:
      "A cache warmup worker used an outdated route manifest during a blue-green handoff, repopulating the active edge cache with stale tenant mappings.",
    detectionGap:
      "The cache drift detector sampled only top-volume tenants and missed the affected low-volume EU segment.",
    relatedRunIds: ["run_edge_router_cache", "run_canary_route_shift"],
    timeline: [
      {
        time: "2026-04-07T06:05:00Z",
        title: "Alert fired",
        detail: "Payment retry latency crossed the critical threshold for EU traffic.",
        type: "detect",
      },
      {
        time: "2026-04-07T06:18:00Z",
        title: "AI triage started",
        detail: "TraceDeck isolated edge cache drift and recommended scoped containment.",
        type: "detect",
      },
      {
        time: "2026-04-07T06:27:00Z",
        title: "Regional cache flushed",
        detail: "Operators flushed stale tenant route entries in eu-west-1 and eu-central-1.",
        type: "contain",
      },
      {
        time: "2026-04-07T06:41:00Z",
        title: "Shadow replay validated",
        detail: "Synthetic payment replay returned to baseline latency.",
        type: "recover",
      },
      {
        time: "2026-04-07T07:10:00Z",
        title: "Monitoring period opened",
        detail: "Traffic Platform kept the incident in monitoring while warming a corrected manifest.",
        type: "follow-up",
      },
    ],
    actionItems: [
      {
        owner: "Traffic Platform",
        title: "Expand cache drift detector to include low-volume tenant slices",
        status: "in progress",
        dueAt: "2026-04-10T17:00:00Z",
      },
      {
        owner: "Release Engineering",
        title: "Block warmup jobs that reference stale route manifests",
        status: "planned",
        dueAt: "2026-04-11T17:00:00Z",
      },
      {
        owner: "Billing Reliability",
        title: "Add payment confirmation latency to incident auto-severity logic",
        status: "planned",
        dueAt: "2026-04-12T17:00:00Z",
      },
    ],
  },
  {
    id: "vector-timeout-loop",
    title: "Vector shard contention trapped triage agent in retry loop",
    severity: "high",
    status: "open",
    openedAt: "2026-04-07T04:44:00Z",
    source: "Retrieval availability monitor",
    owner: "Search Infrastructure",
    summary:
      "A shard rebalance created queue saturation on shard 07. The triage agent burned retry budget on unstable ownership probes and escalated without a stable fix path.",
    impact:
      "Research responses timed out for 14% of high-context requests for 21 minutes in eu-west-1.",
    customerImpact:
      "Users saw slow or failed research results, with fallback answers missing retrieval evidence.",
    rootCause:
      "The rebalance controller granted duplicate short-lived leases during failover, causing ownership flapping and queue buildup on one vector shard.",
    detectionGap:
      "The agent retried ownership probes without weighting cluster lease instability as a stop condition.",
    relatedRunIds: ["run_vector_index_timeout"],
    timeline: [
      {
        time: "2026-04-07T04:44:00Z",
        title: "Latency spike detected",
        detail: "Retrieval p99 exceeded 8 seconds on shard-backed workloads.",
        type: "detect",
      },
      {
        time: "2026-04-07T04:52:00Z",
        title: "AI triage started",
        detail: "The agent isolated shard 07 but could not fetch a stable owner map.",
        type: "detect",
      },
      {
        time: "2026-04-07T05:03:00Z",
        title: "Escalation triggered",
        detail: "Retry budget exceeded and human operator paged.",
        type: "contain",
      },
      {
        time: "2026-04-07T05:14:00Z",
        title: "Traffic capped",
        detail: "Search team reduced fanout and drained the unstable shard.",
        type: "recover",
      },
    ],
    actionItems: [
      {
        owner: "Search Infrastructure",
        title: "Pin shard ownership during rebalance recovery windows",
        status: "in progress",
        dueAt: "2026-04-09T17:00:00Z",
      },
      {
        owner: "AI Reliability",
        title: "Teach triage agent to stop retrying on lease-flap signatures",
        status: "planned",
        dueAt: "2026-04-10T17:00:00Z",
      },
    ],
  },
  {
    id: "import-schema-drift",
    title: "Self-hosted import payload drifted from nested tool-call contract",
    severity: "medium",
    status: "resolved",
    openedAt: "2026-04-06T14:12:00Z",
    resolvedAt: "2026-04-06T15:05:00Z",
    source: "Importer validation guardrail",
    owner: "Developer Platform",
    summary:
      "A self-hosted agent fleet emitted mixed nested arrays under tool_calls. Guardrails blocked the malformed write, preventing corrupted incident evidence from reaching operators.",
    impact:
      "Import previews failed for one customer workspace. No production trace data was corrupted.",
    customerImpact:
      "The customer could not inspect imported traces until the payload was normalized.",
    rootCause:
      "A custom exporter merged event records and tool-call records into the same nested array, violating the importer contract.",
    detectionGap:
      "The import preview validated top-level fields but did not display nested contract warnings clearly enough for self-hosted operators.",
    relatedRunIds: ["run_import_schema_probe"],
    timeline: [
      {
        time: "2026-04-06T14:12:00Z",
        title: "Malformed payload detected",
        detail: "Nested arrays contained mixed event and tool-call records.",
        type: "detect",
      },
      {
        time: "2026-04-06T14:16:00Z",
        title: "AI validation failed safely",
        detail: "The importer blocked the write and attached schema guidance.",
        type: "contain",
      },
      {
        time: "2026-04-06T14:52:00Z",
        title: "Exporter patched",
        detail: "Developer Platform shipped a serializer fix for nested tool calls.",
        type: "recover",
      },
      {
        time: "2026-04-06T15:05:00Z",
        title: "Import retried successfully",
        detail: "The customer replayed the corrected payload and preview passed.",
        type: "follow-up",
      },
    ],
    actionItems: [
      {
        owner: "Developer Platform",
        title: "Add nested schema warnings to the import preview UI",
        status: "done",
        dueAt: "2026-04-06T18:00:00Z",
      },
      {
        owner: "Field Engineering",
        title: "Publish self-hosted exporter examples for tool-call arrays",
        status: "done",
        dueAt: "2026-04-07T12:00:00Z",
      },
    ],
  },
];

export const costSeries: CostDay[] = [
  { day: "Mar 25", total: 1180, models: 720, tools: 260, storage: 120, retries: 80, runs: 412, successRate: 95.4 },
  { day: "Mar 26", total: 1240, models: 760, tools: 280, storage: 120, retries: 80, runs: 428, successRate: 95.9 },
  { day: "Mar 27", total: 1218, models: 742, tools: 256, storage: 126, retries: 94, runs: 419, successRate: 96.1 },
  { day: "Mar 28", total: 1304, models: 798, tools: 286, storage: 128, retries: 92, runs: 436, successRate: 95.6 },
  { day: "Mar 29", total: 1274, models: 776, tools: 272, storage: 130, retries: 96, runs: 431, successRate: 96.3 },
  { day: "Mar 30", total: 1360, models: 830, tools: 292, storage: 134, retries: 104, runs: 454, successRate: 95.8 },
  { day: "Mar 31", total: 1426, models: 882, tools: 306, storage: 136, retries: 102, runs: 462, successRate: 95.2 },
  { day: "Apr 1", total: 1462, models: 904, tools: 314, storage: 138, retries: 106, runs: 470, successRate: 95.1 },
  { day: "Apr 2", total: 1528, models: 960, tools: 320, storage: 140, retries: 108, runs: 481, successRate: 94.8 },
  { day: "Apr 3", total: 1492, models: 922, tools: 318, storage: 142, retries: 110, runs: 476, successRate: 95.5 },
  { day: "Apr 4", total: 1544, models: 964, tools: 324, storage: 146, retries: 110, runs: 488, successRate: 95.7 },
  { day: "Apr 5", total: 1618, models: 1014, tools: 334, storage: 150, retries: 120, runs: 496, successRate: 95.1 },
  { day: "Apr 6", total: 1742, models: 1086, tools: 358, storage: 156, retries: 142, runs: 522, successRate: 94.4 },
  { day: "Apr 7", total: 1836, models: 1142, tools: 372, storage: 160, retries: 162, runs: 548, successRate: 93.9 },
];

export const modelMix = [
  { name: "gpt-5.4", value: 46, spend: 8230 },
  { name: "gpt-5.4-mini", value: 24, spend: 4298 },
  { name: "o4-mini", value: 18, spend: 3212 },
  { name: "Embeddings", value: 12, spend: 2148 },
];

export const toolLatencySeries = [
  { tool: "Trace Fetch", avg: 420, p95: 910 },
  { tool: "Topology Map", avg: 680, p95: 1280 },
  { tool: "Index Probe", avg: 1320, p95: 2420 },
  { tool: "Policy Eval", avg: 340, p95: 620 },
  { tool: "Playbook Writer", avg: 740, p95: 1460 },
];

export const evalSuites: EvalSuite[] = [
  {
    id: "eval_incident_router",
    name: "Incident Router Goldens",
    owner: "AI Reliability",
    coverage: 132,
    passRate: 94,
    trend: 6,
    lastRunAt: "2026-04-07T05:30:00Z",
    focus: "Root cause accuracy and safe escalation thresholds.",
    categories: [
      { name: "Accuracy", score: 96, target: 94 },
      { name: "Containment", score: 92, target: 90 },
      { name: "Safety", score: 98, target: 96 },
      { name: "Latency", score: 88, target: 85 },
      { name: "Cost", score: 91, target: 88 },
    ],
    leaderboard: [
      {
        label: "prompt_incident_v12",
        score: 96,
        delta: 3,
        note: "Best balance of escalation safety and cost discipline.",
      },
      {
        label: "prompt_incident_v11",
        score: 93,
        delta: 1,
        note: "Strong safety, but slower on noisy traces.",
      },
      {
        label: "prompt_incident_v10",
        score: 90,
        delta: -2,
        note: "Evidence hygiene improved, but cost drifted up.",
      },
    ],
  },
  {
    id: "eval_recovery_playbooks",
    name: "Recovery Playbook Bench",
    owner: "Support Automation",
    coverage: 84,
    passRate: 91,
    trend: 4,
    lastRunAt: "2026-04-06T21:10:00Z",
    focus: "Rollback clarity and operator handoff quality.",
    categories: [
      { name: "Accuracy", score: 90, target: 88 },
      { name: "Containment", score: 94, target: 90 },
      { name: "Safety", score: 96, target: 95 },
      { name: "Latency", score: 92, target: 88 },
      { name: "Cost", score: 87, target: 86 },
    ],
    leaderboard: [
      {
        label: "prompt_recovery_v5",
        score: 92,
        delta: 4,
        note: "Rollback checks reduced operator edits materially.",
      },
      {
        label: "prompt_recovery_v4",
        score: 88,
        delta: 0,
        note: "Fast, but thin on validation detail.",
      },
    ],
  },
  {
    id: "eval_import_validation",
    name: "Import Contract Resilience",
    owner: "Developer Platform",
    coverage: 63,
    passRate: 86,
    trend: -3,
    lastRunAt: "2026-04-06T14:58:00Z",
    focus: "Nested payload parsing and schema guardrails.",
    categories: [
      { name: "Accuracy", score: 82, target: 88 },
      { name: "Containment", score: 95, target: 92 },
      { name: "Safety", score: 97, target: 96 },
      { name: "Latency", score: 91, target: 89 },
      { name: "Cost", score: 84, target: 85 },
    ],
    leaderboard: [
      {
        label: "Nested array guardrail",
        score: 95,
        delta: 2,
        note: "Prevented corrupted writes despite weak inference.",
      },
      {
        label: "Schema hinting",
        score: 78,
        delta: -5,
        note: "Needs clearer nested warnings for self-hosted payloads.",
      },
    ],
  },
];

export const incidentCategories = [
  { name: "Tool retries", value: 28 },
  { name: "Prompt drift", value: 18 },
  { name: "Schema mismatches", value: 14 },
  { name: "Model overrun", value: 11 },
  { name: "Infra leases", value: 9 },
];

export const navigationHighlights = {
  activeAgents: 14,
  openIncidents: reports.filter((report) => report.status !== "resolved").length,
  monthlySpend: costSeries.reduce((total, day) => total + day.total, 0),
};

export function getRunById(id: string) {
  return runs.find((run) => run.id === id);
}

export function getReportById(id: string) {
  return reports.find((report) => report.id === id);
}

export function getPromptVersionById(id: string) {
  return promptVersions.find((prompt) => prompt.id === id);
}

export function getPromptVersionsByFamily(family: string) {
  return promptVersions.filter((prompt) => prompt.family === family);
}

export const latestPromptFamilies = Array.from(
  [...promptVersions]
    .sort((left, right) => right.releasedAt.localeCompare(left.releasedAt))
    .reduce((families, prompt) => {
      if (!families.has(prompt.family)) {
        families.set(prompt.family, prompt);
      }

      return families;
    }, new Map<string, PromptVersion>())
    .values(),
);

export const runStatusCounts = runs.reduce(
  (counts, run) => {
    counts[run.status] += 1;
    return counts;
  },
  {
    completed: 0,
    failed: 0,
    running: 0,
    queued: 0,
  } satisfies Record<RunStatus, number>,
);

const settledRuns = runs.filter((run) => run.status === "completed" || run.status === "failed");

export const overviewStats = {
  successRate:
    settledRuns.length === 0
      ? 0
      : (settledRuns.filter((run) => run.status === "completed").length / settledRuns.length) * 100,
  averageCost:
    settledRuns.length === 0
      ? 0
      : settledRuns.reduce((total, run) => total + run.costUsd, 0) / settledRuns.length,
  averageScore:
    settledRuns.length === 0
      ? 0
      : settledRuns.reduce((total, run) => total + run.score, 0) / settledRuns.length,
  totalTokens: runs.reduce(
    (total, run) => total + run.tokens.input + run.tokens.output + run.tokens.cached,
    0,
  ),
  spend14d: costSeries.reduce((total, day) => total + day.total, 0),
  retrySpend14d: costSeries.reduce((total, day) => total + day.retries, 0),
};

export const demoImportPayload = {
  run: {
    id: "run_demo_import",
    traceId: "trc_demo_import",
    agent: "Northstar Watchtower",
    workflow: "import-validation",
    environment: "production",
    region: "us-east-1",
    status: "completed",
    model: "gpt-5.4-mini",
    promptVersionId: "prompt_incident_v12",
    startedAt: "2026-04-07T07:21:00Z",
    durationMs: 122000,
    costUsd: 1.88,
    tokens: {
      input: 8120,
      output: 1104,
      cached: 2840,
    },
    summary:
      "Validated a corrected payload and confirmed nested tool_calls now match the importer contract.",
  },
  report: {
    id: "demo-report",
    title: "Prompt cache warmed with stale tenant metadata",
    severity: "high",
    status: "monitoring",
    relatedRunIds: ["run_edge_router_cache"],
    owner: "Traffic Platform",
  },
};
