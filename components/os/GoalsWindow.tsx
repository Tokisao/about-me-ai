import { Copy, Send } from "lucide-react";
import { TELEGRAM_HANDLE, TELEGRAM_URL } from "@/lib/links";

export default function GoalsWindow({ onCopy }: { onCopy: (text: string) => void }) {
  return (
    <div className="p-5">
      <h2 className="font-display text-2xl font-medium text-ink">Why SkyWhisper?</h2>
      <p className="mt-3 leading-relaxed text-body">
        I want to combine my engineering background with my love of good UI in real products: learn
        a modern stack (Next.js, Firebase, Stripe, Trigger.dev) and use AI agents (Claude Code) as a
        superpower for fast prototyping and shipping features to production.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button onClick={() => onCopy(`@${TELEGRAM_HANDLE}`)} className="nb-btn gap-2 bg-coral text-sm text-white">
          <Copy size={15} aria-hidden /> Copy contact
        </button>
        <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="nb-btn gap-2 bg-white text-sm text-ink hover:bg-mint-soft">
          <Send size={15} aria-hidden /> Message on Telegram ↗
        </a>
      </div>
    </div>
  );
}
