"use client";

import { useState, type ReactNode } from "react";

const themes = [
  { id: "frappe", name: "Catppuccin Frappé", colors: ["#303446", "#ca9ee6", "#a6d189"] },
  { id: "dark", name: "Lace Dark", colors: ["#121314", "#48a0c7", "#ff7b72"] },
  { id: "light", name: "Lace Light", colors: ["#ffffff", "#0069cc", "#cf222e"] },
];

export function ThemePicker({ label, text, children }: { label: string; text: ReactNode; children: ReactNode }) {
  const [current, setCurrent] = useState(themes[0].id);
  return (
    <div data-app-theme={current} className="grid h-full gap-8 md:grid-cols-2 md:gap-12">
      <div className="self-center md:py-14">
        {text}
        <div role="group" aria-label={label} className="mt-6 flex flex-wrap gap-2">
          {themes.map(({ id, name, colors }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === current}
              onClick={() => setCurrent(id)}
              className="flex min-h-12 items-center gap-2.5 rounded-full bg-white/40 px-4 text-sm font-medium transition-colors hover:bg-white/60 aria-pressed:bg-coal aria-pressed:text-white"
            >
              <span aria-hidden className="flex -space-x-1.5">
                {colors.map((color) => (
                  <span key={color} className="size-4 rounded-full border border-coal/20" style={{ background: color }} />
                ))}
              </span>
              {name}
            </button>
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}
