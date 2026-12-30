import type { ReactNode } from "react";
import { landing } from "@/content/landing";
import type { Lang } from "@/lib/i18n";

const Rose = ({ children }: { children: ReactNode }) => <span className="text-rose">{children}</span>;
const Green = ({ children }: { children: ReactNode }) => <span className="text-green">{children}</span>;

const lines: ReactNode[] = [
  <>
    <Rose>import</Rose> sys
  </>,
  "",
  <>
    name = sys.argv[<Green>1</Green>]
  </>,
  <>
    print(<Rose>f</Rose>
    <Green>&quot;Hello, {"{name}"}!&quot;</Green>)
  </>,
];

/** The same project in the app and in Termux. A drawing, and labelled as one. */
export function HeroDrawing({ lang }: { lang: Lang }) {
  const { app, host, caption } = landing.diagram;
  return (
    <figure>
      <div className="font-mono text-[0.8125rem] leading-6" translate="no">
        <div className="overflow-hidden rounded-xl border border-line bg-canvas">
          <p className="border-b border-line bg-side px-4 py-2 font-sans text-sm text-muted">{app[lang]}</p>
          <p className="border-b border-line px-4 py-2">~/projects/hello/main.py</p>
          <ol className="py-3">
            {lines.map((line, index) => (
              <li key={index} className="flex gap-4 px-4">
                <span className="w-4 shrink-0 text-right text-muted select-none">{index + 1}</span>
                <span className="whitespace-pre">{line}</span>
              </li>
            ))}
          </ol>
          <p aria-hidden className="flex justify-between gap-2 overflow-hidden border-t border-line bg-side px-4 py-2 text-muted">
            {["Esc", "Tab", "Ctrl", "Alt", "←", "↓", "↑", "→"].map((key) => (
              <span key={key}>{key}</span>
            ))}
          </p>
        </div>
        <div aria-hidden className="ml-8 h-8 w-px bg-accent" />
        <div className="overflow-hidden rounded-xl border border-line bg-side">
          <p className="border-b border-line px-4 py-2 font-sans text-sm text-muted">{host[lang]}</p>
          <div className="px-4 py-3">
            <p>
              <Green>~/projects/hello $</Green> python main.py Ayu
            </p>
            <p>Hello, Ayu!</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-muted">{caption[lang]}</figcaption>
    </figure>
  );
}
