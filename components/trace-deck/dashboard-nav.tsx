"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BadgeDollarSign,
  ClipboardPenLine,
  FileWarning,
  Import,
  LayoutDashboard,
  PlayCircle,
  ShieldCheck,
} from "lucide-react";

import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", description: "Overview and live health", icon: LayoutDashboard },
  { href: "/runs", label: "Runs", description: "Trace search and replay", icon: PlayCircle },
  { href: "/prompts", label: "Prompts", description: "Versions and diffing", icon: ClipboardPenLine },
  { href: "/evals", label: "Evals", description: "Scorecards and regressions", icon: ShieldCheck },
  { href: "/costs", label: "Costs", description: "Spend and efficiency", icon: BadgeDollarSign },
  { href: "/reports/edge-router-cache", label: "Reports", description: "Incident writeups", icon: FileWarning },
  { href: "/import", label: "Import", description: "Payload preview demo", icon: Import },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <>
      <nav className="hidden lg:flex lg:flex-col lg:gap-2">
        {navItems.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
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

      <div className="scrollbar-none flex gap-2 overflow-x-auto pb-1 lg:hidden">
        {navItems.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all",
                active
                  ? "border-cyan-300/35 bg-cyan-300/10 text-white"
                  : "border-white/8 bg-white/[0.04] text-white/60 hover:text-white",
              )}
            >
              <Icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="rounded-[1.6rem] border border-white/8 bg-white/[0.04] p-5">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-cyan-100">
            <Activity className="size-4.5" />
          </div>
          <div>
            <p className="text-sm font-medium text-white">Live control plane</p>
            <p className="text-xs text-white/48">Premium mock data, wired like a real product</p>
          </div>
        </div>
        <p className="text-sm leading-7 text-white/58">
          TraceDeck centers the operator workflow: runs, prompts, evals, spend, and incident response in one dark-first surface.
        </p>
      </div>
    </>
  );
}
