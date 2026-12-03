"use client";
import { useEffect, useRef, useState } from "react";
import { motion, type MotionStyle } from "framer-motion";

type Sticker =
  | {
      kind: "pill";
      label: string;
      bg: string;
      color: string;
      rotate: number;
      pos: React.CSSProperties;
    }
  | {
      kind: "image";
      id: string;
      image: string; // путь в /public/stickers
      fallbackEmoji: string;
      size: number; // размер в px
      rotate: number;
      pos: React.CSSProperties;
    };

const stickers: Sticker[] = [
  // Текстовые стикеры (без картинок)
  { kind: "pill", label: "loop by loop", bg: "#FF5E7E", color: "#162630", rotate: -5, pos: { left: "6%", top: "70%" } },
  { kind: "pill", label: "game lobby", bg: "#A7F3D0", color: "#162630", rotate: 4, pos: { left: "38%", top: "78%" } },
  { kind: "pill", label: "k-pop on repeat", bg: "#2D7DD2", color: "#FFFFFF", rotate: -3, pos: { right: "7%", top: "68%" } },
  { kind: "pill", label: "AI-powered", bg: "#FDE047", color: "#162630", rotate: 6, pos: { left: "58%", top: "6%" } },

  { kind: "image", id: "cat-sticker", image: "/stickers/cat.jpg", fallbackEmoji: "🐱", size: 84, rotate: -10, pos: { left: "18%", top: "14%" } },
  { kind: "image", id: "star-sticker", image: "/stickers/star.png", fallbackEmoji: "⭐", size: 72, rotate: 12, pos: { right: "14%", top: "22%" } },
  { kind: "image", id: "chiikawa-sticker", image: "/stickers/chiikawa.jpg", fallbackEmoji: "🐱", size: 84, rotate: -28, pos: { left: "48%", bottom: "28%" } },
  { kind: "image", id: "clawd", image: "/stickers/clawd.jpg", fallbackEmoji: "🐱", size: 130, rotate: 39, pos: { left: "48%", top: "17%" } },
  { kind: "image", id: "valo", image: "/stickers/valo.jpg", fallbackEmoji: "🐱", size: 80, rotate: 22, pos: { right: "20%", top: "18%" } },
  { kind: "image", id: "vsc", image: "/stickers/vs-code.jpg", fallbackEmoji: "🐱", size: 89, rotate: -5, pos: { right: "17%", bottom: "15%" } },
];

const pillBase =
  "inline-flex items-center rounded-full border-2 border-ink px-3.5 py-1.5 font-mono text-xs shadow-[3px_3px_0px_#162630] select-none";

function ImageSticker({ s }: { s: Extract<Sticker, { kind: "image" }> }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <span
        aria-hidden
        style={{ width: s.size, height: s.size, fontSize: s.size * 0.6 }}
        className="flex items-center justify-center select-none drop-shadow-[3px_3px_0px_#162630]"
      >
        {s.fallbackEmoji}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={s.image}
      alt=""
      draggable={false}
      onError={() => setFailed(true)}
      style={{ width: s.size, height: s.size }}
      className="pointer-events-none select-none object-contain drop-shadow-[3px_3px_0px_#162630]"
    />
  );
}

export default function Stickers({
  isMobile,
  desktopRef,
}: {
  isMobile: boolean;
  desktopRef: React.RefObject<HTMLDivElement>;
}) {
  if (isMobile) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        {stickers.map((s) =>
          s.kind === "pill" ? (
            <span key={s.label} className={pillBase} style={{ backgroundColor: s.bg, color: s.color }}>
              {s.label}
            </span>
          ) : (
            <div key={s.id} style={{ transform: `rotate(${s.rotate}deg)` }}>
              <ImageSticker s={{ ...s, size: Math.round(s.size * 0.65) }} />
            </div>
          )
        )}
      </div>
    );
  }

  return (
    <>
      {stickers.map((s) => {
        const key = s.kind === "pill" ? s.label : s.id;
        return (
          <motion.div
            key={key}
            drag
            dragMomentum={false}
            dragConstraints={desktopRef}
            whileDrag={{ scale: 1.1 }}
            initial={{ opacity: 0, scale: 0.6, rotate: s.rotate }}
            animate={{ opacity: 1, scale: 1, rotate: s.rotate }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className={
              s.kind === "pill"
                ? `${pillBase} absolute z-[5] cursor-grab active:cursor-grabbing`
                : "absolute z-[5] cursor-grab active:cursor-grabbing select-none"
            }
            style={
              s.kind === "pill"
                ? { backgroundColor: s.bg, color: s.color, ...s.pos as MotionStyle}
                : s.pos as MotionStyle
            }
          >
            {s.kind === "pill" ? s.label : <ImageSticker s={s} />}
          </motion.div>
        );
      })}
    </>
  );
}