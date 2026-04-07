import { LogoMark } from "@/components/trace-deck/logo-mark";

const loadingCards = [
  "Rebuilding run context",
  "Refreshing prompt history",
  "Assembling incident state",
];

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-4xl rounded-[2rem] border border-white/10 bg-black/35 p-8 shadow-[0_30px_90px_-44px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
        <div className="flex justify-center">
          <LogoMark />
        </div>
        <div className="mx-auto mt-8 max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/65">Loading trace</p>
          <h1 className="mt-4 font-heading text-4xl text-white">Preparing the next operator view.</h1>
          <p className="mt-4 text-base leading-8 text-white/58">
            TraceDeck is assembling run context, prompt history, and incident state so the next
            screen lands fully formed.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {loadingCards.map((card) => (
            <div
              key={card}
              className="rounded-[1.6rem] border border-white/8 bg-white/[0.04] p-5 animate-pulse"
            >
              <div className="h-2 w-24 rounded-full bg-white/12" />
              <div className="mt-4 h-7 w-40 rounded-full bg-white/10" />
              <div className="mt-5 h-2 w-full rounded-full bg-white/8" />
              <div className="mt-3 h-2 w-4/5 rounded-full bg-white/8" />
              <p className="mt-5 text-sm text-white/45">{card}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
