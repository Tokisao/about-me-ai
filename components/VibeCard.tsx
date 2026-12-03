"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { vibes } from "./vibes";

export default function VibeCard() {
  const [v, setV] = useState(0);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);

  const vibe = vibes[v];
  const track = vibe.tracks[t];

  // wrap around the playlist in either direction
  const step = (d: number) => setT((i) => (i + d + vibe.tracks.length) % vibe.tracks.length);
  // switching vibe resets the playlist to its first track
  const pickVibe = (i: number) => {
    setV(i);
    setT(0);
  };

  return (
    <article className="nb-card relative w-[min(92vw,390px)] p-6">
      {/* header + mood badge */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-body">Now playing</span>
        <span className="font-mono text-xs text-body">
          {t + 1}/{vibe.tracks.length}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={vibe.mood}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-3 inline-block rounded-2xl border-2 border-ink px-3 py-1.5 text-xs font-medium leading-snug"
          style={{ backgroundColor: vibe.accent, color: vibe.onAccent }}
        >
          {vibe.mood}
        </motion.p>
      </AnimatePresence>

      {/* record player */}
      <div className="relative mx-auto mt-6 h-60 w-60">
        {/* tonearm swings in when playing */}
        <motion.div
          animate={{ rotate: playing ? 18 : -8 }}
          transition={{ type: "spring", stiffness: 80, damping: 14 }}
          style={{ transformOrigin: "90% 8%" }}
          className="absolute -right-3 -top-2 z-10 h-28 w-1.5 rounded-full bg-ink"
        >
          <span className="absolute -bottom-1 left-1/2 h-4 w-3 -translate-x-1/2 rounded-sm bg-ink" />
        </motion.div>

        <div
          data-paused={!playing}
          className="vinyl relative h-full w-full rounded-full border-2 border-ink shadow-[4px_4px_0px_#162630]"
          style={{
            background: "repeating-radial-gradient(circle at center, #162630 0 2px, #22384A 2px 4px)",
          }}
        >
          {/* light reflection */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "conic-gradient(from 30deg, transparent 0 20%, rgba(255,255,255,0.18) 28%, transparent 36% 70%, rgba(255,255,255,0.14) 78%, transparent 86%)",
            }}
          />
          {/* center label, recolored per vibe */}
          <div
            className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink transition-colors duration-500"
            style={{ backgroundColor: vibe.accent }}
          >
            <span className="font-display text-2xl" style={{ color: vibe.onAccent }}>D</span>
            <span className="absolute h-2.5 w-2.5 rounded-full border-2 border-ink bg-paper" style={{ top: "calc(50% + 20px)" }} />
          </div>
        </div>
      </div>

      {/* track info + equalizer */}
      <div className="mt-6 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={track.title}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22 }}
            >
              <p className="truncate font-display text-xl text-ink">{track.title}</p>
              <p className="truncate text-sm text-body">{track.artist}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div data-paused={!playing} className="eq flex h-8 items-end gap-1" aria-hidden>
          {[0, 0.25, 0.1, 0.4, 0.18].map((d, i) => (
            <span
              key={i}
              className="eq-bar w-1.5 rounded-full border border-ink transition-colors duration-500"
              style={{
                height: "100%",
                backgroundColor: vibe.accent,
                animationDelay: `${d}s`,
                animationDuration: `${0.9 + i * 0.12}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* transport controls */}
      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          onClick={() => step(-1)}
          aria-label="Previous track"
          className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-mint-soft"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z" /></svg>
        </button>
        <button
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause" : "Play"}
          className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink shadow-[3px_3px_0px_#162630] transition-all hover:-translate-y-0.5 active:translate-y-0 active:shadow-[1px_1px_0px_#162630]"
          style={{ backgroundColor: vibe.accent, color: vibe.onAccent }}
        >
          {playing ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          )}
        </button>
        <button
          onClick={() => step(1)}
          aria-label="Next track"
          className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-mint-soft"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5l11 7-11 7z" /></svg>
        </button>
      </div>

      {/* vibe switcher */}
      <div role="tablist" aria-label="Coding vibe" className="mt-5 flex flex-wrap justify-center gap-2">
        {vibes.map((x, i) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={i === v}
            onClick={() => pickVibe(i)}
            className={`rounded-full border-2 border-ink px-3 py-1.5 text-xs font-medium transition-colors ${
              i === v ? "" : "bg-white text-ink hover:bg-mint-soft"
            }`}
            style={i === v ? { backgroundColor: x.accent, color: x.onAccent } : undefined}
          >
            {x.label}
          </button>
        ))}
      </div>
    </article>
  );
}
