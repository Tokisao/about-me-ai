import Reveal from "./Reveal";

const stack = ["Java", "C++", "Python", "HTML/CSS/JS", "PostgreSQL", "Linux", "Git"];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <h2 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          What I&apos;m made of
        </h2>
      </Reveal>

      {/* asymmetric bento: wide / narrow, then narrow / wide */}
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {/* 1 — engineering base (2 cols) */}
        <Reveal className="md:col-span-2">
          <div className="nb-card h-full p-7">
            <h3 className="font-display text-2xl font-medium text-ink">Engineering base and stack</h3>
            <p className="mt-3 leading-relaxed text-body">
              2nd-year Software Engineering student at Astana IT University GPA 3.37. I&apos;m
              confident in the fundamentals: algorithms, data structures, OOP, and design patterns.
              Right now I&apos;m actively leveling up on Next.js and AI-assisted development.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
              {stack.map((s) => (
                <li
                  key={s}
                  className="rounded-md border-2 border-ink bg-white px-2.5 py-1 font-mono text-xs text-ink"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* 2 — games */}
        <Reveal delay={0.1}>
          <div className="nb-card h-full p-7" style={{ backgroundColor: "#A7F3D0" }}>
            <h3 className="font-display text-2xl font-medium text-ink">Games and game-dev vibe</h3>
            <p className="mt-3 leading-relaxed text-ink/80">
              I love video games for their atmosphere, thoughtful UX, and the feeling of flow. I enjoy
              breaking down how game mechanics, balance, and responsive interfaces work.
            </p>
          </div>
        </Reveal>

        {/* 3 — knitting */}
        <Reveal delay={0.1}>
          <div className="nb-card h-full p-7" style={{ backgroundColor: "#FF5E7E" }}>
            <h3 className="font-display text-2xl font-medium text-ink">Knitting and attention to detail</h3>
            <p className="mt-3 leading-relaxed text-ink/90">
              Knitting resets my head after coding, and it teaches the same things engineering does:
              patience, persistence, and the joy of watching something real grow from single loops (or
              lines of code).
            </p>
          </div>
        </Reveal>

        {/* 4 — music, Korean, rhythm (2 cols) */}
        <Reveal delay={0.2} className="md:col-span-2">
          <div className="nb-card h-full p-7" style={{ backgroundColor: "#2D7DD2" }}>
            <h3 className="font-display text-2xl font-medium text-white">K-pop &amp; Soundtracks</h3>
            <p className="mt-3 max-w-xl leading-relaxed text-white/90">
              Good music is my main focus tool when I&apos;m deep in code. My playlist is mostly K-pop
              and game soundtracks — I love how much craft goes into the production, the visuals, and
              the storytelling behind every release.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
