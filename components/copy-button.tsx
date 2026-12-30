"use client";

import { useState } from "react";
import { ui, type Lang } from "@/lib/i18n";

export function CopyButton({ text, lang }: { text: string; lang: Lang }) {
  const [isCopied, setIsCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="min-h-12 shrink-0 border-l border-line px-4 text-sm text-muted hover:text-ink"
    >
      <span aria-live="polite">{isCopied ? ui.copied[lang] : ui.copy[lang]}</span>
    </button>
  );
}
