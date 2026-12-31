"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const PAUSE = 4000;

type Part = { title: string; text: string; screen: ReactNode };

/** Plays the steps once when they scroll into view. A tap on a step stops it. */
export function WebsiteStory({ parts }: { parts: Part[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!root.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsPlaying(true);
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isPlaying || current === parts.length - 1) return;
    const timer = setTimeout(() => setCurrent(current + 1), PAUSE);
    return () => clearTimeout(timer);
  }, [isPlaying, current, parts.length]);

  return (
    <div ref={root} className="mt-8 grid gap-8 lg:mt-0 lg:grid-cols-[1fr_18rem] lg:items-center lg:gap-14">
      <ol className="space-y-2">
        {parts.map(({ title, text }, index) => (
          <li key={title}>
            <button
              type="button"
              aria-pressed={index === current}
              onClick={() => {
                setIsPlaying(false);
                setCurrent(index);
              }}
              className="flex w-full gap-4 rounded-2xl p-4 text-left transition-colors hover:bg-white/30 aria-pressed:bg-white/60"
            >
              <span className="font-mono font-semibold">{index + 1}</span>
              <span>
                <span className="block font-semibold">{title}</span>
                <span className="mt-1 block leading-relaxed text-coal/80">{text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      {/* The key restarts the animation for each step. */}
      <div key={current} className="mx-auto w-full max-w-64 lg:max-w-none">
        {parts[current].screen}
      </div>
    </div>
  );
}
