"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import { GITHUB_URL, TELEGRAM_HANDLE, TELEGRAM_URL } from "@/lib/links";

export default function Goals() {
  const [toast, setToast] = useState<string | null>(null);

  const copy = async (text: string, message: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // clipboard can be blocked (e.g. insecure context); still confirm so the UI doesn't feel broken
    }
    setToast(message);
    setTimeout(() => setToast(null), 2200);
  };

  return (
    <section id="goals" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <div className="rounded-3xl border-2 border-ink bg-mint-wash p-8 shadow-[6px_6px_0px_#162630] sm:p-12">
          <h2 className="max-w-2xl font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Why SkyWhisper &amp; MonoLotus
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/80">
            I want to combine my engineering background with my love of good UI in real products:
            learn a modern stack (Next.js, Firebase, Stripe, Trigger.dev) and learn to use AI agents
            (Claude Code) as a superpower for fast prototyping and shipping features to production.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button onClick={() => copy(GITHUB_URL, "Link copied ✨")} className="nb-btn bg-coral text-white">
              Copy GitHub
            </button>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-btn bg-ocean text-white"
            >
              Message on Telegram ↗
            </a>
            <button
              onClick={() => copy(`@${TELEGRAM_HANDLE}`, "Handle copied ✨")}
              title="Click to copy"
              className="rounded-full border-2 border-ink bg-white px-4 py-2 font-mono text-sm text-ink transition-colors hover:bg-mint-soft"
            >
              @{TELEGRAM_HANDLE}
            </button>
          </div>
        </div>
      </Reveal>

      {/* toast */}
      <div aria-live="polite" className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="rounded-full border-2 border-ink bg-white px-5 py-3 text-sm font-medium text-ink shadow-[4px_4px_0px_#162630]"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
