import type { ReactNode } from "react";
import { Code } from "@/components/app/code";
import { Icon } from "@/components/icon";
import { screenText as words } from "@/content/screens";
import type { Lang } from "@/lib/i18n";

const Window = ({ children }: { children: ReactNode }) => (
  <div aria-hidden translate="no" className="h-52 overflow-hidden rounded-xl border border-app-line bg-app-side text-sm text-app-ink select-none">
    {children}
  </div>
);

function TerminalArt() {
  return (
    <Window>
      <div className="flex items-center gap-5 px-4 text-app-muted">
        <span className="border-b-2 border-app-accent py-2.5 text-app-ink">bash</span>
        <span className="py-2.5">htop</span>
        <Icon name="add" className="ml-auto size-4" />
      </div>
      <div className="space-y-1 px-4 py-3 font-mono text-[0.8125rem]">
        <p>
          <span className="text-app-green">~/projects/notes-api $</span> cargo test
        </p>
        <p>running 24 tests</p>
        <p>
          test result: <span className="text-app-green">ok</span>. 24 passed
        </p>
        <p className="flex items-center gap-2">
          <span className="text-app-green">~/projects/notes-api $</span>
          <span className="caret h-4 w-2 bg-app-ink" />
        </p>
      </div>
    </Window>
  );
}

function GitArt({ lang }: { lang: Lang }) {
  const files = [
    { name: "order.ts", mark: "A", color: "text-app-green" },
    { name: "index.html", mark: "M", color: "text-app-type" },
    { name: "style.css", mark: "M", color: "text-app-type" },
  ];
  return (
    <Window>
      <div className="space-y-2.5 p-4">
        <p className="rounded-lg border border-app-line bg-app-raised/60 px-3 py-2">{words.commitMessage[lang]}</p>
        <p className="flex items-center justify-center gap-2 rounded-lg bg-app-button py-2 text-white">
          <Icon name="check" className="size-4" /> {words.commitAll[lang]}
        </p>
        <p className="flex justify-between text-app-muted">
          {words.changes[lang]} <span>{files.length}</span>
        </p>
        {files.map(({ name, mark, color }) => (
          <p key={name} className="flex justify-between">
            {name} <span className={`font-mono ${color}`}>{mark}</span>
          </p>
        ))}
      </div>
    </Window>
  );
}

function LanguageArt() {
  return (
    <Window>
      <div className="h-full bg-app-card px-4 py-4 font-mono text-[0.8125rem] leading-6">
        <p className="whitespace-pre">
          <Code line={'import { readFile } from "fs";'} />
        </p>
        <p className="flex items-center whitespace-pre">
          <Code line="const text = await read" />
          <span className="caret h-4 w-0.5 bg-app-ink" />
        </p>
        <div className="mt-1 ml-14 overflow-hidden rounded-lg border border-app-line bg-app-side">
          {["readFile", "readFileSync", "readdir"].map((name, index) => (
            <p key={name} className={`px-3 py-1 ${index ? "" : "bg-app-raised"}`}>
              <span className="text-app-accent">read</span>
              {name.slice(4)}
            </p>
          ))}
        </div>
      </div>
    </Window>
  );
}

function ServerArt() {
  return (
    <Window>
      <div className="flex h-full flex-col justify-center gap-2 p-4">
        <p className="flex items-center gap-3 rounded-lg border border-app-line p-3">
          <Icon name="files" className="size-5 text-app-accent" /> Lace Code
        </p>
        <p className="ml-5 flex items-center gap-3 font-mono text-[0.8125rem] text-app-muted">
          <span className="h-8 w-px bg-app-accent" /> ssh
        </p>
        <p className="flex items-center gap-3 rounded-lg border border-app-line p-3">
          <Icon name="server" className="size-5 text-app-accent" /> user@server
          <span className="ml-auto size-2 rounded-full bg-app-green" />
        </p>
      </div>
    </Window>
  );
}

/** `doc` names the claim in content/landing.ts. */
export const featureArt: { doc: string; Art: (props: { lang: Lang }) => ReactNode }[] = [
  { doc: "terminal", Art: TerminalArt },
  { doc: "git", Art: GitArt },
  { doc: "language-servers", Art: LanguageArt },
  { doc: "ssh", Art: ServerArt },
];
