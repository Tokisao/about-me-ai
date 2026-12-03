"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TELEGRAM_HANDLE } from "@/lib/links";
import TopBar from "./TopBar";
import Dock, { type AppId } from "./Dock";
import Window from "./Window";
import Stickers from "./Stickers";
import AboutWindow from "./AboutWindow";
import ProjectsWindow from "./ProjectsWindow";
import PlayerWindow from "./PlayerWindow";
import GoalsWindow from "./GoalsWindow";

type WinState = { open: boolean; min: boolean; z: number };

const ORDER: AppId[] = ["about", "projects", "player", "goals"];

// three windows open by default, the motivation window waits in the dock
const defaults = (): Record<AppId, WinState> => ({
  about: { open: true, min: false, z: 12 },
  projects: { open: true, min: false, z: 11 },
  player: { open: true, min: false, z: 10 },
  goals: { open: false, min: false, z: 13 },
});

const config: Record<AppId, {
  title: string; headerBg: string; headerText: string; width: number; position: React.CSSProperties;
}> = {
  about: { title: "about_me.md", headerBg: "#FF5E7E", headerText: "#162630", width: 440, position: { left: "2%", top: 20 } },
  projects: { title: "projects/", headerBg: "#2D7DD2", headerText: "#FFFFFF", width: 400, position: { left: "34%", top: 70 } },
  player: { title: "vibe_player.app", headerBg: "#A7F3D0", headerText: "#162630", width: 330, position: { right: "2%", top: 20 } },
  goals: { title: "why_skywhisper.txt", headerBg: "#FDE047", headerText: "#162630", width: 420, position: { left: "22%", top: "34%" } },
};

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(max-width: 767px)");
    const sync = () => setMobile(q.matches);
    sync();
    setReady(true);
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, []);
  return { mobile, ready };
}

export default function DayanaOS() {
  const { mobile, ready } = useIsMobile();
  const desktopRef = useRef<HTMLDivElement>(null);
  const zTop = useRef(20);
  const [wins, setWins] = useState(defaults);
  const [resetKey, setResetKey] = useState(0); // bumping it remounts windows + stickers at their start positions
  const [toast, setToast] = useState<string | null>(null);

  const patch = useCallback((id: AppId, next: Partial<WinState>) => {
    setWins((w) => ({ ...w, [id]: { ...w[id], ...next } }));
  }, []);

  const front = (id: AppId) => {
    if (wins[id].z === zTop.current) return;
    patch(id, { z: ++zTop.current });
  };

  // dock click: open -> restore -> minimize (if already on top) -> bring to front
  const toggle = (id: AppId) => {
    const w = wins[id];
    if (!w.open) patch(id, { open: true, min: false, z: ++zTop.current });
    else if (w.min) patch(id, { min: false, z: ++zTop.current });
    else if (w.z === zTop.current) patch(id, { min: true });
    else patch(id, { z: ++zTop.current });
  };

  const reset = () => {
    zTop.current = 20;
    setWins(defaults());
    setResetKey((k) => k + 1);
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // clipboard may be blocked; still show feedback
    }
    setToast("Copied!");
    setTimeout(() => setToast(null), 1800);
  };

  const body: Record<AppId, React.ReactNode> = {
    about: <AboutWindow />,
    projects: <ProjectsWindow />,
    player: <PlayerWindow />,
    goals: <GoalsWindow onCopy={copy} />,
  };

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden">
      <TopBar onReset={reset} />

      {/* desktop: windows float freely; phones: scrollable vertical stack */}
      <div
        ref={desktopRef}
        className={`relative flex-1 overflow-x-hidden ${mobile ? "flex flex-col gap-4 overflow-y-auto p-4 pb-28" : "overflow-hidden"}`}
      >
        {ready && (
          <>
            <Stickers key={`s-${resetKey}`} isMobile={mobile} desktopRef={desktopRef} />
            <AnimatePresence>
              {ORDER.filter((id) => wins[id].open).map((id) => {
                const c = config[id];
                return (
                  <Window
                    key={`${id}-${resetKey}`}
                    title={c.title}
                    headerBg={c.headerBg}
                    headerText={c.headerText}
                    width={c.width}
                    position={c.position}
                    z={wins[id].z}
                    minimized={wins[id].min}
                    isMobile={mobile}
                    desktopRef={desktopRef}
                    onFocus={() => front(id)}
                    onClose={() => patch(id, { open: false, min: false })}
                    onMinimize={() => patch(id, { min: true })}
                  >
                    {body[id]}
                  </Window>
                );
              })}
            </AnimatePresence>
          </>
        )}
      </div>

      <Dock
        isActive={(id) => ({ open: wins[id].open, visible: wins[id].open && !wins[id].min })}
        onToggle={toggle}
        onCopyHandle={() => copy(`@${TELEGRAM_HANDLE}`)}
      />

      {/* toast */}
      <div aria-live="polite" className="pointer-events-none fixed bottom-24 left-1/2 z-[1100] -translate-x-1/2">
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="rounded-full border-2 border-ink bg-white px-5 py-2.5 font-mono text-xs font-medium text-ink shadow-[4px_4px_0px_#162630]"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
