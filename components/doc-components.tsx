import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { isValidElement, type ReactNode } from "react";
import * as screens from "@/components/app/screens";
import { CopyButton } from "@/components/copy-button";
import { facts, languageNames } from "@/lib/facts";
import { ui, type Lang } from "@/lib/i18n";

function CodeBlock({ text, lang }: { text: string; lang: Lang }) {
  return (
    <div className="flex items-start overflow-hidden rounded-lg border border-line bg-side">
      <pre tabIndex={0} className="min-w-0 flex-1 overflow-x-auto px-4 py-3 font-mono text-sm leading-6 -outline-offset-2">
        <code>{text}</code>
      </pre>
      <CopyButton text={text} lang={lang} />
    </div>
  );
}

function textOf(node: ReactNode): string {
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return typeof node === "string" || typeof node === "number" ? String(node) : "";
}

const Keys = ({ keys }: { keys: string }) => (
  <kbd className="rounded border border-line bg-side px-1.5 py-0.5 font-mono text-[0.8125rem] whitespace-nowrap">{keys}</kbd>
);

/** Cuts off the lower part of the phone unless `isWhole` is set. */
const Picture = ({ field, isWhole, children }: { field: string; isWhole?: boolean; children: ReactNode }) => (
  <div className={`panel flex justify-center px-6 pt-8 ${field} ${isWhole ? "pb-8" : "h-96"}`}>
    <div className="w-60">{children}</div>
  </div>
);

/** What a page of the docs can use. The names of the facts are those of factText in lib/facts.ts. */
export const docComponents = (lang: Lang): MDXComponents => ({
  a: ({ href = "", children }) => <Link href={href}>{children}</Link>,
  pre: ({ children }) => <CodeBlock text={textOf(children).trimEnd()} lang={lang} />,
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
  StartScreen: () => (
    <Picture field="bg-field-rose">
      <screens.StartScreen lang={lang} />
    </Picture>
  ),
  ExplorerScreen: () => (
    <Picture field="bg-field-butter">
      <screens.ExplorerScreen lang={lang} />
    </Picture>
  ),
  EditorScreen: () => (
    <Picture field="bg-field-butter">
      <screens.EditorScreen lang={lang} />
    </Picture>
  ),
  AgentScreen: () => (
    <Picture field="bg-field-mint">
      <screens.AnswerScreen lang={lang} />
    </Picture>
  ),
  PreviewScreen: () => (
    <Picture field="bg-field-sky" isWhole>
      <screens.PreviewScreen lang={lang} />
    </Picture>
  ),
  Version: () => facts.version,
  TermuxVersion: () => facts.termux,
  Services: () => facts.services.join(", "),
  LanguageServers: () => (
    <dl className="space-y-6">
      {facts.languageServers.map(({ name, languages, install }) => (
        <div key={name}>
          <dt className="mb-2">
            <strong>{languages.map((language) => languageNames[language] ?? language).join(", ")}</strong>
            <span className="text-muted"> · {name}</span>
          </dt>
          <dd>
            <CodeBlock text={install} lang={lang} />
          </dd>
        </div>
      ))}
    </dl>
  ),
  Shortcuts: () => (
    <table>
      <thead>
        <tr>
          <th scope="col">{ui.command[lang]}</th>
          <th scope="col">{ui.keys[lang]}</th>
        </tr>
      </thead>
      <tbody>
        {facts.shortcuts.map(({ command, title, keys }) => (
          <tr key={command}>
            <td>{title[lang]}</td>
            <td>
              <Keys keys={keys} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
  ExtensionApi: () => (
    <div className="divide-y divide-line border-y border-line">
      {facts.extensionApi.map(({ name, members }) => (
        <details key={name}>
          <summary className="min-h-12 cursor-pointer py-3 font-mono text-sm">
            {name} <span className="text-muted">({members.length})</span>
          </summary>
          <ul className="flex list-none! flex-wrap gap-x-4 gap-y-1 pb-4 pl-4! font-mono text-sm">
            {members.map((member) => (
              <li key={member} className="mt-0!">
                {member}
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  ),
});
