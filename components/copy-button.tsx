"use client";

import { useState } from "react";
import { Icon } from "@/components/icon";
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
      className="flex min-h-12 shrink-0 items-center gap-2 border-l border-line px-4 text-sm text-muted hover:text-ink"
    >
      <Icon name={isCopied ? "check" : "copy"} className="size-4" />
      <span aria-live="polite">{isCopied ? ui.copied[lang] : ui.copy[lang]}</span>
    </button>
  );
}
