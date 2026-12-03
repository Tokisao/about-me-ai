"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { vibes } from "../vibes";

export default function PlayerWindow() {
  const [v, setV] = useState(0);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);

  const vibe = vibes[v];
  const track = vibe.tracks[t];
  const step = (d: number) => setT((i) => (i + d + vibe.tracks.length) % vibe.tracks.length);

  return (
    <div className="p-5">
      {/* vinyl */}
      <div className="relative mx-auto h-40 w-40">
        <div
          data-paused={!playing}
          className="vinyl relative h-full w-full rounded-full border-2 border-ink shadow-[3px_3px_0px_#162630]"
          style={{ background: "repeating-radial-gradient(circle at center, #162630 0 2px, #22384A 2px 4px)" }}
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "conic-gradient(from 30deg, transparent 0 20%, rgba(255,255,255,0.18) 28%, transparent 36% 70%, rgba(255,255,255,0.14) 78%, transparent 86%)",
            }}
          />
          <div
            className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink transition-colors duration-500"
            style={{ backgroundColor: vibe.accent }}
          >
            <span className="font-display text-lg" style={{ color: vibe.onAccent }}>D</span>
          </div>
        </div>
      </div>

      {/* track + equalizer */}
      <div className="mt-4 flex items-end justify-between gap-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={track.title}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="min-w-0"
          >
            <p className="truncate font-display text-lg text-ink">{track.title}</p>
            <p className="truncate text-sm text-body">{track.artist}</p>
          </motion.div>
        </AnimatePresence>
        <div data-paused={!playing} className="eq flex h-6 items-end gap-1" aria-hidden>
          {[0, 0.25, 0.1, 0.4].map((d, i) => (
            <span
              key={i}
              className="eq-bar w-1.5 rounded-full border border-ink transition-colors duration-500"
              style={{ height: "100%", backgroundColor: vibe.accent, animationDelay: `${d}s`, animationDuration: `${0.9 + i * 0.12}s` }}
            />
          ))}
        </div>
      </div>

      {/* controls */}
      <div className="mt-3 flex items-center justify-center gap-3">
        <button onClick={() => step(-1)} aria-label="Previous track" className="flex h-9 w-9 items-center justify-center rounded-full text-ink hover:bg-mint-soft">
          <SkipBack size={16} fill="currentColor" />
        </button>
        <button
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause" : "Play"}
          className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink shadow-[2px_2px_0px_#162630] transition-all hover:-translate-y-0.5 active:translate-y-0 active:shadow-none"
          style={{ backgroundColor: vibe.accent, color: vibe.onAccent }}
        >
          {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
        </button>
        <button onClick={() => step(1)} aria-label="Next track" className="flex h-9 w-9 items-center justify-center rounded-full text-ink hover:bg-mint-soft">
          <SkipForward size={16} fill="currentColor" />
        </button>
      </div>

      {/* vibe switcher */}
      <div role="tablist" aria-label="Coding vibe" className="mt-4 flex flex-wrap justify-center gap-2">
        {vibes.map((x, i) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={i === v}
            onClick={() => { setV(i); setT(0); }}
            className={`rounded-full border-2 border-ink px-2.5 py-1 text-xs font-medium transition-colors ${i === v ? "" : "bg-white text-ink hover:bg-mint-soft"}`}
            style={i === v ? { backgroundColor: x.accent, color: x.onAccent } : undefined}
          >
            {x.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-center text-xs text-body">{vibe.mood}</p>
    </div>
  );
}
