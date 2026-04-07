import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function MetricCard({
  label,
  value,
  delta,
  detail,
  icon,
  className,
}: {
  label: string;
  value: string;
  delta?: string;
  detail: string;
  icon?: ReactNode;
  className?: string;
}) {
  const positive = !delta || !delta.startsWith("-");

  return (
    <Card
      className={cn(
        "rounded-[1.75rem] border-white/10 bg-white/6 shadow-[0_24px_72px_-40px_rgba(0,0,0,0.8)] backdrop-blur-xl",
        className,
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
        <div className="space-y-2">
          <CardTitle className="text-xs font-semibold uppercase tracking-[0.28em] text-white/46">
            {label}
          </CardTitle>
          <div className="text-3xl font-semibold tracking-tight text-white">{value}</div>
        </div>
        {icon ? (
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/8 text-cyan-100">
            {icon}
          </div>
        ) : null}
      </CardHeader>
      <CardContent className="flex items-center justify-between gap-4 pt-0">
        <p className="text-sm leading-6 text-white/58">{detail}</p>
        {delta ? (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium",
              positive
                ? "bg-emerald-400/12 text-emerald-200"
                : "bg-rose-400/12 text-rose-200",
            )}
          >
            {positive ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
            {delta}
          </span>
        ) : null}
      </CardContent>
    </Card>
  );
}
