"use client";
import { animate, motion,type MotionStyle, useDragControls, useMotionValue, type Variants } from "framer-motion";

type Props = {
  title: string;
  headerBg: string;
  headerText: string;
  z: number;
  minimized: boolean;
  isMobile: boolean;
  desktopRef: React.RefObject<HTMLDivElement>;
  position: React.CSSProperties; // initial desktop position (left/right/top)
  width: number;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  children: React.ReactNode;
};

// minimized windows stay mounted (so their dragged position survives) but are hidden
const variants: Variants = {
  show: { opacity: 1, scale: 1, display: "flex" },
  min: { opacity: 0, scale: 0.85, transitionEnd: { display: "none" } },
};

export default function Window({
  title, headerBg, headerText, z, minimized, isMobile, desktopRef, position, width,
  onFocus, onClose, onMinimize, children,
}: Props) {
  const controls = useDragControls();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // spring this window back to where it started
  const snapBack = () => {
    animate(x, 0, { type: "spring", stiffness: 300, damping: 26 });
    animate(y, 0, { type: "spring", stiffness: 300, damping: 26 });
  };

  const dot = "h-3.5 w-3.5 rounded-full border-2 border-ink transition-transform hover:scale-125";
  const stop = (e: React.PointerEvent) => e.stopPropagation(); // dots must not start a drag

  return (
    <motion.section
      variants={variants}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={minimized ? "min" : "show"}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      drag={!isMobile}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0.06}
      dragConstraints={desktopRef}
      onPointerDown={onFocus}
      style={
  (isMobile
    ? { width: "100%" }
    : { position: "absolute", width, zIndex: z, x, y, ...position }) as MotionStyle
}
      className="flex flex-col overflow-hidden rounded-2xl border-2 border-ink bg-white shadow-[5px_5px_0px_#162630]"
    >
      <div
        onPointerDown={(e) => !isMobile && controls.start(e)}
        className={`flex select-none items-center gap-2 border-b-2 border-ink px-3 py-2 ${isMobile ? "" : "cursor-grab active:cursor-grabbing"}`}
        style={{ backgroundColor: headerBg, color: headerText, touchAction: isMobile ? "auto" : "none" }}
      >
        <div className="flex gap-1.5">
          <button aria-label={`Close ${title}`} onPointerDown={stop} onClick={onClose} className={dot} style={{ backgroundColor: "#FF5E7E" }} />
          <button aria-label={`Minimize ${title}`} onPointerDown={stop} onClick={onMinimize} className={dot} style={{ backgroundColor: "#FDE047" }} />
          <button aria-label={`Snap ${title} back to its place`} onPointerDown={stop} onClick={snapBack} className={dot} style={{ backgroundColor: "#10B981" }} />
        </div>
        <span className="truncate font-mono text-xs font-semibold">{title}</span>
      </div>

      <div className="overflow-y-auto" style={{ maxHeight: isMobile ? undefined : "min(62dvh, 520px)" }}>
        {children}
      </div>
    </motion.section>
  );
}
