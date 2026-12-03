"use client";
import { motion, type Variants } from "framer-motion";
import VibeCard from "./VibeCard";

const headline =
  "Hi, I'm Dayana. I design logic, build interfaces, and bring ideas to life with AI.".split(" ");

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.45 } },
};
const word: Variants = {
  hidden: { y: "110%", rotate: 4, opacity: 0 },
  show: {
    y: "0%",
    rotate: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};
const fade = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: "easeOut" } },
});

export default function Hero() {
  return (
    <section className="mx-auto grid min-h-screen max-w-6xl items-center gap-14 px-6 pb-16 pt-32 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
      {/* left column */}
      <div>
        <motion.div
          variants={fade(0.2)}
          initial="hidden"
          animate="show"
          className="inline-flex items-center gap-2.5 rounded-full border border-mint/30 bg-mint/10 px-4 py-2 text-sm text-ink/90"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="pulse-dot absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint" />
          </span>
          Open to AI Product Engineering
        </motion.div>

        {/* flex + gap guarantees real spacing between animated words */}
        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          aria-label={headline.join(" ")}
          className="mt-7 flex flex-wrap gap-x-3 gap-y-1 font-display text-5xl font-medium leading-[1.08] tracking-tight sm:gap-x-4 sm:text-6xl lg:text-[4.2rem]"
        >
          {headline.map((w, i) => (
            <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em]">
              <motion.span variants={word} className="inline-block will-change-transform">
                {w}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          variants={fade(1.5)}
          initial="hidden"
          animate="show"
          className="mt-7 max-w-xl text-lg leading-relaxed text-muted"
        >
          2nd-year Software Engineering student at AITU. I love it when a clear, beautiful screen is
          backed by clean architecture. Outside of code, I get lost in games, hunt for the perfect
          focus tracks, and knit to reset my head.
        </motion.p>

        <motion.div
          variants={fade(1.7)}
          initial="hidden"
          animate="show"
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <a
            href="#projects"
            className="rounded-full bg-gradient-to-r from-lavender to-coral px-7 py-3.5 font-medium text-night shadow-[0_10px_30px_rgba(167,139,250,0.3)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(251,113,133,0.4)]"
          >
            View projects
          </a>
          <a
            href="https://github.com/Tokisao"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-ink backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-lavender/60 hover:bg-white/10"
          >
            GitHub Profile
          </a>
        </motion.div>
      </div>

      {/* right column */}
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: 2 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 1, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="justify-self-center lg:justify-self-end"
      >
        <VibeCard />
      </motion.div>
    </section>
  );
}
