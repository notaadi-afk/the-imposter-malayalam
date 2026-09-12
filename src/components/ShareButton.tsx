import { useState } from "react";

export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const shareData = {
      title: "Manglish Imposter",
      text: "One phone. One imposter. Come find out who. 🎭",
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled the share sheet — not an error, do nothing.
      }
      return;
    }

    // Fallback for browsers without Web Share support.
    try {
      await navigator.clipboard.writeText(shareData.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access can fail (permissions, insecure context) — fail
      // silently rather than showing a scary error for a non-critical action.
    }
  }

  return (
    <button
      onClick={handleShare}
      className="rounded-full border border-ink/15 px-4 py-2 font-body text-xs font-semibold text-ink/70 transition active:scale-95"
    >
      {copied ? "Link copied!" : "🔗 Share Game"}
    </button>
  );
}
