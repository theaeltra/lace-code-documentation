"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { SearchEntry } from "@/lib/docs";
import { ui, type Lang } from "@/lib/i18n";

const MOST = 20;

/** A word that begins with [word] counts more than one that only contains it: "rust" is also in "trust". */
function weigh(text: string, word: string) {
  let isInside = false;
  for (let at = text.indexOf(word); at >= 0; at = text.indexOf(word, at + 1)) {
    if (!at || !/[\p{L}\p{N}]/u.test(text[at - 1])) return 1;
    isInside = true;
  }
  return isInside ? 0.25 : 0;
}

function rank(entries: SearchEntry[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return entries
    .map((entry) => {
      const title = `${entry.page} ${entry.heading}`.toLowerCase();
      const text = entry.text.toLowerCase();
      const score = words.map((word) => Math.max(3 * weigh(title, word), weigh(text, word)));
      return { entry, score: score.some((part) => !part) ? 0 : score.reduce((sum, part) => sum + part, 0) };
    })
    .filter(({ score }) => score)
    .sort((a, b) => b.score - a.score)
    .slice(0, MOST)
    .map(({ entry }) => entry);
}

/** The text around the first word that was found. */
function excerpt(text: string, query: string) {
  const at = text.toLowerCase().indexOf(query.toLowerCase().trim().split(/\s+/)[0]);
  const start = Math.max(0, at - 40);
  return `${start ? "…" : ""}${text.slice(start, start + 120)}${text.length > start + 120 ? "…" : ""}`;
}

export function SearchDialog({ lang }: { lang: Lang }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [hasFailed, setHasFailed] = useState(false);
  const [query, setQuery] = useState("");

  const open = async () => {
    if (dialog.current?.open) return;
    dialog.current?.showModal();
    if (entries) return;
    setHasFailed(false);
    try {
      const response = await fetch(`/${lang}/search.json`);
      if (!response.ok) throw new Error(response.statusText);
      setEntries(await response.json());
    } catch {
      setHasFailed(true);
    }
  };

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        void open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  /** The arrows go through the input and the results. */
  const onArrow = (event: KeyboardEvent<HTMLDialogElement>) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const stops = [...event.currentTarget.querySelectorAll<HTMLElement>("input, li a")];
    const at = stops.findIndex((stop) => stop === document.activeElement);
    stops[Math.min(stops.length - 1, Math.max(0, at + step))]?.focus();
  };

  const results = entries ? rank(entries, query) : [];
  const message = hasFailed
    ? ui.searchFailed[lang]
    : !query.trim()
      ? ui.searchEmpty[lang]
      : entries && !results.length
        ? ui.searchNone[lang]
        : "";

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={ui.searchHint[lang]}
        className="-mr-3 flex size-12 items-center justify-center text-muted hover:text-ink"
      >
        <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="m13 13 4.5 4.5" strokeLinecap="round" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        aria-label={ui.searchHint[lang]}
        onKeyDown={onArrow}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className="mx-auto mt-2 max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-xl flex-col overflow-hidden rounded-xl border border-line bg-canvas text-ink backdrop:bg-black/50 open:flex sm:mt-20 sm:max-h-[70dvh]"
      >
        <div className="flex items-center border-b border-line">
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={ui.searchHint[lang]}
            placeholder={ui.searchHint[lang]}
            autoComplete="off"
            className="min-h-14 min-w-0 flex-1 bg-transparent px-4 text-base -outline-offset-2 placeholder:text-muted"
          />
          <button type="button" onClick={() => dialog.current?.close()} className="min-h-12 px-4 text-sm text-muted hover:text-ink">
            {ui.close[lang]}
          </button>
        </div>
        <p role="status" className={message ? "px-4 py-5 text-sm text-muted" : "sr-only"}>
          {message || (query.trim() && entries ? String(results.length) : "")}
        </p>
        <ul className="overflow-y-auto overscroll-contain p-2 empty:hidden">
          {results.map((entry) => (
            <li key={entry.href}>
              <Link
                href={entry.href}
                prefetch={false}
                onClick={() => dialog.current?.close()}
                className="block rounded-lg px-3 py-2.5 -outline-offset-2 hover:bg-active focus:bg-active"
              >
                <span className="block text-sm font-medium">
                  {entry.page}
                  {entry.heading && <span className="text-muted"> › {entry.heading}</span>}
                </span>
                <span className="mt-0.5 block text-sm break-words text-muted">{excerpt(entry.text, query)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
