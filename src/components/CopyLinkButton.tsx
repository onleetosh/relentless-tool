"use client";

import { useState } from "react";

export default function CopyLinkButton({ text, eventId }: { text: string; eventId: string }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function copyLink() {
    setCopied(false);
    setError(null);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch (err) {
      setError(err instanceof Error ? `Copy failed: ${err.message}` : "Copy failed.");
    }
  }

  return (
    <div className="shrink-0">
      <button
        type="button"
        className="btn-secondary px-2 py-1 text-xs"
        aria-label={`Copy client form URL for event ${eventId}`}
        onClick={copyLink}
      >
        {copied ? "Copied" : "Copy"}
      </button>
      {error && (
        <span className="block max-w-48 text-xs text-red-700" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
