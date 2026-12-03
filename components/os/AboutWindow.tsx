import { Code2, Gamepad2, Music, Scissors } from "lucide-react";

const chips = [
  {
    icon: Code2,
    bg: "#E6F2F1",
    title: "Code & Stack",
    text: "Java, C++, Python, JS, HTML/CSS, PostgreSQL, Git",
  },
  {
    icon: Gamepad2,
    bg: "#A7F3D0",
    title: "Games",
    text: "I love story-driven games for their atmosphere, thoughtful UX, and that feeling of flow.",
  },
  {
    icon: Music,
    bg: "#FEF08A",
    title: "K-pop",
    text: "My focus soundtrack: the energy, the production, and the visual storytelling behind every release.",
  },
  {
    icon: Scissors,
    bg: "#FFD6DE",
    title: "Knitting",
    text: "My way to reboot my brain after debugging: building real things by hand, loop by loop.",
  },
];

export default function AboutWindow() {
  return (
    <div className="p-5">
      <h2 className="font-display text-2xl font-medium text-ink">Hi! I&apos;m Dayana (Tokisao)</h2>
      <p className="mt-3 leading-relaxed text-body">
        2nd-year Software Engineering student at Astana IT University (GPA 3.37). I love it when a beautiful,
        responsive interface is backed by clean architecture. I want to join the SkyWhisper &amp;
        MonoLotus team to prototype fast and ship real features with Next.js and AI.
      </p>
      <ul className="mt-5 space-y-3">
        {chips.map(({ icon: Icon, bg, title, text }) => (
          <li key={title} className="flex gap-3 rounded-xl border-2 border-ink p-3" style={{ backgroundColor: bg }}>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-white">
              <Icon size={18} className="text-ink" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">{title}</p>
              <p className="text-sm leading-snug text-ink/80">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
