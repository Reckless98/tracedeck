"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AlertTriangle, RefreshCcw } from "lucide-react";

import { LogoMark } from "@/components/trace-deck/logo-mark";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl rounded-[2rem] border border-white/10 bg-black/35 p-8 shadow-[0_30px_90px_-44px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
        <div className="flex justify-center">
          <LogoMark />
        </div>
        <div className="mt-8 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-rose-200/70">Route error</p>
          <h1 className="mt-4 font-heading text-4xl text-white">This view failed to render cleanly.</h1>
          <p className="mt-4 text-base leading-8 text-white/58">
            The control plane is still intact, but this route hit an unexpected failure while
            loading data or rendering the page.
          </p>
          {error.digest ? (
            <p className="mt-4 font-mono text-xs text-white/40">Digest: {error.digest}</p>
          ) : null}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => unstable_retry()}
            className={cn(
              buttonVariants({ size: "lg" }),
              "rounded-full bg-white text-slate-950 hover:bg-white/90",
            )}
          >
            <RefreshCcw className="size-4" />
            Try again
          </button>
          <Link
            href="/dashboard"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "rounded-full border-white/10 bg-white/6 text-white hover:bg-white/10",
            )}
          >
            <AlertTriangle className="size-4" />
            Open dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
