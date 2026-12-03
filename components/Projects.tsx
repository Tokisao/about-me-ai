import Reveal from "./Reveal";

const projects = [
  {
    title: "Movie Website",
    badge: "Web / Team Project",
    badgeBg: "#FF5E7E",
    badgeText: "#FFFFFF",
    description:
      "A multi-page movie portal with dynamic search, genre filtering, a lightbox gallery, and full CRUD. Built as a team using branches and Pull Requests.",
    stack: ["HTML", "CSS", "Bootstrap 5", "jQuery", "Git"],
    href: "https://github.com/Tokisao/movie-website",
  },
  {
    title: "Recipe Manager",
    badge: "Backend / OOP",
    badgeBg: "#2D7DD2",
    badgeText: "#FFFFFF",
    description:
      "An app for organizing and managing recipes, with a carefully designed data structure and business logic.",
    stack: ["Java", "OOP", "Git"],
    href: "https://github.com/Tokisao/Recipe-Manager-",
  },
  {
    title: "Library Management System",
    badge: "Algorithms & Logic",
    badgeBg: "#A7F3D0",
    badgeText: "#162630",
    description:
      "A system for tracking books, readers, and loans, with a focus on clean object-oriented architecture.",
    stack: ["OOP", "Data Structures", "Git"],
    href: "https://github.com/Tokisao/library.m.s",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <h2 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">Projects</h2>
        <p className="mt-3 max-w-xl text-lg text-body">
          Things I built to learn how software holds together: from team workflows to clean OOP design.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1} className="h-full">
            <article className="nb-card flex h-full flex-col p-6">
              <span
                className="self-start rounded-full border-2 border-ink px-3 py-1 text-xs font-semibold"
                style={{ backgroundColor: p.badgeBg, color: p.badgeText }}
              >
                {p.badge}
              </span>
              <h3 className="mt-5 font-display text-2xl font-medium text-ink">{p.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-body">{p.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
                {p.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-md border border-ink/70 bg-mint-wash px-2 py-1 font-mono text-xs text-ink"
                  >
                    {s}
                  </li>
                ))}
              </ul>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn mt-6 bg-white text-ink hover:bg-mint-soft"
              >
                Open on GitHub ↗
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
