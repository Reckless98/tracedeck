"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BadgeDollarSign, ClipboardPenLine, FileWarning, Import, LayoutDashboard, PlayCircle, ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", description: "Overview and live health", icon: LayoutDashboard },
  { href: "/runs", label: "Runs", description: "Trace search and replay", icon: PlayCircle },
  { href: "/prompts", label: "Prompts", description: "Versions and diffing", icon: ClipboardPenLine },
  { href: "/evals", label: "Evals", description: "Scorecards and regressions", icon: ShieldCheck },
  { href: "/costs", label: "Costs", description: "Spend and efficiency", icon: BadgeDollarSign },
  {
    href: "/reports/edge-router-cache",
    label: "Reports",
    description: "Incident writeups",
    icon: FileWarning,
    matchPrefix: "/reports",
  },
  { href: "/import", label: "Import", description: "Local payload preview", icon: Import },
];

type DashboardNavProps = {
  variant?: "desktop" | "mobile";
};

export function DashboardNav({ variant = "desktop" }: DashboardNavProps) {
  const pathname = usePathname();

  if (variant === "mobile") {
    return (
      <nav className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 scrollbar-none">
        {navItems.map((item) => {
          const activePrefix = item.matchPrefix ?? item.href;
          const active = pathname === item.href || pathname.startsWith(`${activePrefix}/`);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-all",
                active
                  ? "border-cyan-300/35 bg-cyan-300/10 text-white shadow-[0_18px_40px_-28px_rgba(76,214,255,0.6)]"
                  : "border-white/8 bg-white/[0.04] text-white/60 hover:text-white",
              )}
            >
              <Icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          const activePrefix = item.matchPrefix ?? item.href;
          const active = pathname === item.href || pathname.startsWith(`${activePrefix}/`);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group flex items-center gap-4 rounded-[1.35rem] border px-4 py-3 transition-all",
                active
                  ? "border-cyan-300/30 bg-cyan-300/10 text-white shadow-[0_18px_40px_-26px_rgba(76,214,255,0.7)]"
                  : "border-white/8 bg-white/[0.03] text-white/65 hover:border-white/14 hover:bg-white/[0.06] hover:text-white",
              )}
            >
              <div
                className={cn(
                  "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-colors",
                  active
                    ? "border-cyan-300/20 bg-cyan-300/10 text-cyan-100"
                    : "border-white/8 bg-white/[0.06] text-white/72 group-hover:border-white/14",
                )}
              >
                <Icon className="size-5" />
              </div>
              <div className="min-w-0">
                <p className="font-medium">{item.label}</p>
                <p className="truncate text-xs text-white/48">{item.description}</p>
              </div>
            </Link>
          );
        })}
      </nav>
  );
}
