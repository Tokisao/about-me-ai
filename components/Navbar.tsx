"use client";
import { motion } from "framer-motion";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#craft", label: "Craft" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -32, opacity: 0, filter: "blur(8px)" }}
      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      className="fixed left-1/2 top-5 z-50 -translate-x-1/2"
    >
      <nav
        aria-label="Main navigation"
        className="flex items-center gap-1 rounded-full border border-white/10 bg-[#191D2D]/60 px-2 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.4)] backdrop-blur-xl"
      >
        <a
          href="#"
          aria-label="Home"
          className="mr-1 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-lavender to-coral font-display text-lg text-night"
        >
          D
        </a>
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="hidden rounded-full px-4 py-2 text-sm text-muted transition-colors hover:bg-white/5 hover:text-ink sm:block"
          >
            {l.label}
          </a>
        ))}
        <a
          href="#contact"
          className="ml-1 rounded-full bg-ink px-4 py-2 text-sm font-medium text-night transition-transform hover:scale-[1.04]"
        >
          Say hi
        </a>
      </nav>
    </motion.header>
  );
}
