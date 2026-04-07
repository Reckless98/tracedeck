import Link from "next/link";

import { LogoMark } from "@/components/trace-deck/logo-mark";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl rounded-[2rem] border border-white/10 bg-black/35 p-8 text-center backdrop-blur-2xl">
        <div className="mb-8 flex justify-center">
          <LogoMark />
        </div>
        <p className="text-xs uppercase tracking-[0.3em] text-white/40">Route lost in the trace</p>
        <h1 className="mt-4 font-heading text-4xl text-white">This view is missing from the control plane.</h1>
        <p className="mt-4 text-base leading-8 text-white/58">
          The path could not be resolved against the bundled mock dataset. The rest of TraceDeck is very much alive.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard"
            className={cn(
              buttonVariants({ size: "lg" }),
              "rounded-full bg-white text-slate-950 hover:bg-white/90",
            )}
          >
            Go to dashboard
          </Link>
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "rounded-full border-white/10 bg-white/6 text-white hover:bg-white/10",
            )}
          >
            Back to landing
          </Link>
        </div>
      </div>
    </div>
  );
}
