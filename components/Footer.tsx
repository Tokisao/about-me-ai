import { GITHUB_URL, TELEGRAM_URL } from "@/lib/links";

export default function Footer() {
  const link = "font-medium text-ocean underline-offset-4 hover:underline";
  return (
    <footer className="border-t-2 border-ink/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-sm text-body sm:flex-row">
        <p>© 2026 Dayana</p>
        <p>Built with Next.js, Tailwind CSS, and Framer Motion.</p>
        <div className="flex items-center gap-4">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={link}>
            GitHub ↗
          </a>
          <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className={link}>
            Telegram ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
