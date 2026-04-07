import type { ComponentType } from "react";
import { AlertTriangle, CheckCircle2, Clock3, LoaderCircle, ShieldAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { IncidentStatus, RunStatus, Severity } from "@/lib/mock-data";

type BadgeTone = {
  className: string;
  icon: ComponentType<{ className?: string }>;
};

const runToneMap: Record<RunStatus, BadgeTone> = {
  completed: {
    className: "border-emerald-400/20 bg-emerald-400/10 text-emerald-200",
    icon: CheckCircle2,
  },
  failed: {
    className: "border-rose-400/20 bg-rose-400/10 text-rose-200",
    icon: AlertTriangle,
  },
  running: {
    className: "border-sky-400/20 bg-sky-400/10 text-sky-200",
    icon: LoaderCircle,
  },
  queued: {
    className: "border-white/15 bg-white/8 text-white/65",
    icon: Clock3,
  },
};

const severityToneMap: Record<Severity, BadgeTone> = {
  low: {
    className: "border-emerald-400/20 bg-emerald-400/10 text-emerald-200",
    icon: CheckCircle2,
  },
  medium: {
    className: "border-amber-400/20 bg-amber-400/10 text-amber-200",
    icon: ShieldAlert,
  },
  high: {
    className: "border-orange-400/20 bg-orange-400/10 text-orange-100",
    icon: AlertTriangle,
  },
  critical: {
    className: "border-rose-400/20 bg-rose-400/10 text-rose-100",
    icon: AlertTriangle,
  },
};

const incidentToneMap: Record<IncidentStatus, BadgeTone> = {
  open: {
    className: "border-rose-400/20 bg-rose-400/10 text-rose-100",
    icon: AlertTriangle,
  },
  monitoring: {
    className: "border-sky-400/20 bg-sky-400/10 text-sky-100",
    icon: Clock3,
  },
  resolved: {
    className: "border-emerald-400/20 bg-emerald-400/10 text-emerald-100",
    icon: CheckCircle2,
  },
};

export function RunStatusBadge({ status }: { status: RunStatus }) {
  const tone = runToneMap[status];
  const Icon = tone.icon;

  return (
    <Badge className={tone.className}>
      <Icon className="size-3.5" />
      {status}
    </Badge>
  );
}

export function SeverityBadge({ severity }: { severity: Severity }) {
  const tone = severityToneMap[severity];
  const Icon = tone.icon;

  return (
    <Badge className={tone.className}>
      <Icon className="size-3.5" />
      {severity}
    </Badge>
  );
}

export function IncidentStatusBadge({ status }: { status: IncidentStatus }) {
  const tone = incidentToneMap[status];
  const Icon = tone.icon;

  return (
    <Badge className={tone.className}>
      <Icon className="size-3.5" />
      {status}
    </Badge>
  );
}
