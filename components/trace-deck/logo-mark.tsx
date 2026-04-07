import Link from "next/link";

import { cn } from "@/lib/utils";

export function LogoMark({ href = "/", className }: { href?: string; className?: string }) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex items-center gap-3 text-left", className)}
    >
      <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/6 shadow-[0_18px_48px_-24px_rgba(30,195,180,0.85)] backdrop-blur-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(119,255,214,0.5),transparent_45%),radial-gradient(circle_at_75%_80%,rgba(94,159,255,0.5),transparent_45%)]" />
        <div className="relative grid grid-cols-2 gap-1">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-sky-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-100/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/70" />
        </div>
      </div>
      <div>
        <p className="font-heading text-sm uppercase tracking-[0.3em] text-white/45 transition-colors group-hover:text-white/60">
          TraceDeck
        </p>
        <p className="text-sm text-white/75">AI observability for high-risk agentic systems</p>
      </div>
    </Link>
  );
}
