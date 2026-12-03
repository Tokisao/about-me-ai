"use client";
import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";

export default function TopBar({ onReset }: { onReset: () => void }) {
  // null until mounted so server and client markup match
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative z-[1000] flex shrink-0 items-center justify-between border-b-2 border-ink bg-white px-4 py-2 font-mono text-xs">
      <div className="flex items-center gap-3">
        <span className="font-semibold">
          ✦ DayanaOS <span className="hidden text-body sm:inline">v2.6</span>
        </span>
        <button
          onClick={onReset}
          aria-label="Reset Windows"
          className="flex items-center gap-1.5 rounded-md border-2 border-ink px-2 py-0.5 transition-colors hover:bg-mint-soft"
        >
          <RotateCcw size={12} aria-hidden />
          <span className="hidden sm:inline">Reset Windows</span>
        </button>
      </div>

      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5 rounded-full border-2 border-ink bg-mint-soft px-2.5 py-0.5">
          <span className="h-2 w-2 animate-pulse rounded-full bg-mint" />
          Open to Internship<span className="hidden md:inline"> (SkyWhisper &amp; MonoLotus)</span>
        </span>
        <span className="hidden tabular-nums text-body sm:inline" suppressHydrationWarning>
          {now
            ? `${now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} · ${now.toLocaleTimeString("en-GB")}`
            : ""}
        </span>
      </div>
    </div>
  );
}
