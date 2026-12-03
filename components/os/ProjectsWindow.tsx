"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const projects = [
  {
    title: "Movie Website",
    stack: ["HTML", "CSS", "Bootstrap 5", "jQuery", "Git"],
    text: "A team web project: search, genre filtering, a lightbox, CRUD, and a workflow built on branches and Pull Requests.",
    href: "https://github.com/Tokisao/movie-website",
  },
  {
    title: "Recipe Manager",
    stack: ["Java", "OOP", "Git"],
    text: "An app for organizing recipes, with a carefully designed data structure.",
    href: "https://github.com/Tokisao/Recipe-Manager-",
  },
  {
    title: "Library Management System",
    stack: ["OOP", "Algorithms", "Git"],
    text: "A system for tracking books, readers, and loans.",
    href: "https://github.com/Tokisao/library.m.s",
  },
];

export default function ProjectsWindow() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ul className="divide-y-2 divide-ink">
      {projects.map((p, i) => {
        const isOpen = open === i;
        return (
          <li key={p.title}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-mint-wash"
            >
              <span className="font-display text-lg text-ink">{p.title}</span>
              <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown size={18} className="text-ink" aria-hidden />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5">
                    <p className="leading-relaxed text-body">{p.text}</p>
                    <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tech stack">
                      {p.stack.map((s) => (
                        <li key={s} className="rounded-md border border-ink/70 bg-mint-wash px-2 py-1 font-mono text-xs text-ink">
                          {s}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-btn mt-4 bg-white text-sm text-ink hover:bg-mint-soft"
                    >
                      Open GitHub ↗
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
