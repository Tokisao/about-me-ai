"use client";
import { motion } from "framer-motion";
import { Copy, Disc3, FolderOpen, Github, Send, Sparkles, User, type LucideIcon } from "lucide-react";
import { GITHUB_URL, TELEGRAM_URL } from "@/lib/links";

export type AppId = "about" | "projects" | "player" | "goals";

const apps: { id: AppId; label: string; icon: LucideIcon; bg: string; color: string }[] = [
  { id: "about", label: "About", icon: User, bg: "#FF5E7E", color: "#162630" },
  { id: "projects", label: "Projects", icon: FolderOpen, bg: "#2D7DD2", color: "#FFFFFF" },
  { id: "player", label: "Player", icon: Disc3, bg: "#A7F3D0", color: "#162630" },
  { id: "goals", label: "Why SkyWhisper?", icon: Sparkles, bg: "#FDE047", color: "#162630" },
];

const item =
  "relative flex h-11 w-11 items-center justify-center rounded-xl border-2 border-ink shadow-[2px_2px_0px_#162630]";

function Tip({ children }: { children: string }) {
  return (
    <span className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md border-2 border-ink bg-white px-2 py-0.5 font-mono text-[10px] text-ink group-hover:block group-focus-visible:block md:block md:opacity-0 md:group-hover:opacity-100">
      {children}
    </span>
  );
}

const hover = { y: -8, scale: 1.12 };
const spring = { type: "spring" as const, stiffness: 400, damping: 17 };

export default function Dock({
  isActive,
  onToggle,
  onCopyHandle,
}: {
  isActive: (id: AppId) => { open: boolean; visible: boolean };
  onToggle: (id: AppId) => void;
  onCopyHandle: () => void;
}) {
  return (
    <nav
      aria-label="Dock"
      className="fixed bottom-4 left-1/2 z-[1000] flex -translate-x-1/2 items-center gap-2 rounded-2xl border-2 border-ink bg-white px-3 py-2 shadow-[4px_4px_0px_#162630] sm:gap-3 sm:px-4"
    >
      {apps.map(({ id, label, icon: Icon, bg, color }) => {
        const s = isActive(id);
        return (
          <motion.button
            key={id}
            onClick={() => onToggle(id)}
            aria-label={label}
            aria-pressed={s.visible}
            whileHover={hover}
            whileTap={{ scale: 0.92 }}
            transition={spring}
            className={`${item} group`}
            style={{ backgroundColor: bg, color }}
          >
            <Icon size={20} aria-hidden />
            <Tip>{label}</Tip>
            {s.open && <span className="absolute -bottom-2 h-1 w-1 rounded-full bg-ink" />}
          </motion.button>
        );
      })}

      <span className="mx-0.5 h-8 w-0.5 bg-ink/20" aria-hidden />

      <motion.a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        whileHover={hover}
        whileTap={{ scale: 0.92 }}
        transition={spring}
        className={`${item} group bg-ink text-white`}
      >
        <Github size={20} aria-hidden />
        <Tip>GitHub</Tip>
      </motion.a>

      <motion.a
        href={TELEGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Telegram"
        whileHover={hover}
        whileTap={{ scale: 0.92 }}
        transition={spring}
        className={`${item} group bg-coral text-white`}
      >
        <Send size={20} aria-hidden />
        <Tip>Telegram</Tip>
      </motion.a>

      <motion.button
        onClick={onCopyHandle}
        aria-label="Copy Telegram handle"
        whileHover={hover}
        whileTap={{ scale: 0.92 }}
        transition={spring}
        className="group relative flex h-8 w-8 items-center justify-center rounded-lg border-2 border-ink bg-white text-ink"
      >
        <Copy size={14} aria-hidden />
        <Tip>Copy @handle</Tip>
      </motion.button>
    </nav>
  );
}
