import type { CSSProperties, ReactNode } from "react";
import { Code } from "@/components/app/code";
import { Icon, type IconName } from "@/components/icon";
import { screenLabels, screenText as words } from "@/content/screens";
import type { Lang } from "@/lib/i18n";

type ScreenProps = { lang: Lang };

/** Screen readers get `label` and skip the drawn content. */
function Phone({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="img" aria-label={label} className="phone w-full select-none" translate="no">
      <div aria-hidden className="phone-screen">
        <div className="flex h-9 shrink-0 items-center justify-between px-7 pt-1 text-sm font-semibold">
          <span>08.18</span>
          <span className="h-3 w-6 rounded-full border border-current p-px">
            <span className="block h-full w-3/4 rounded-full bg-current" />
          </span>
        </div>
        {children}
        <span className="absolute bottom-1.5 left-1/2 h-1 w-26 -translate-x-1/2 rounded-full bg-app-ink" />
      </div>
    </div>
  );
}

const Card = ({ className = "", children }: { className?: string; children: ReactNode }) => (
  <div className={`mx-1 min-h-0 overflow-hidden rounded-xl border border-app-line ${className}`}>{children}</div>
);

function TitleBar({ name }: { name: string }) {
  return (
    <div className="flex h-12 shrink-0 items-center gap-6 px-4">
      <Icon name="menu" />
      <span className="-mx-3 flex h-9 flex-1 items-center gap-2 rounded-lg bg-app-raised px-3">
        {name} <Icon name="down" className="size-3" />
      </span>
      <Icon name="play" />
      <Icon name="terminal" />
      <Icon name="spark" />
      <Icon name="more" />
    </div>
  );
}

const StatusBar = ({ right }: { right?: string }) => (
  <div className="flex h-13 shrink-0 items-start gap-3 px-3 pt-2 text-sm text-app-muted">
    <span className="flex items-center gap-1">
      <Icon name="branch" className="size-3.5" /> main
    </span>
    <span className="ml-auto">{right}</span>
  </div>
);

export function StartScreen({ lang }: ScreenProps) {
  const actions: { icon: IconName; text: string }[] = [
    { icon: "folder", text: words.openFolder[lang] },
    { icon: "folderAdd", text: words.newProject[lang] },
    { icon: "branch", text: words.clone[lang] },
  ];
  return (
    <Phone label={screenLabels.start[lang]}>
      <div className="flex flex-1 flex-col px-5">
        <Icon name="gear" className="mt-3 size-5 self-end text-app-muted" />
        <p className="mt-6 mb-6 text-2xl">Lace Code</p>
        <div className="space-y-2">
          {actions.map(({ icon, text }, index) => (
            <p
              key={icon}
              className={`flex h-13 items-center gap-3 rounded-xl px-4 ${index ? "bg-app-raised" : "bg-app-button text-white"}`}
            >
              <Icon name={icon} /> {text}
            </p>
          ))}
          <p className="inline-flex h-11 items-center rounded-lg bg-app-button px-5 text-white">{words.connect[lang]}</p>
        </div>
        <p className="mt-9 mb-3 text-app-muted">{words.recent[lang]}</p>
        {["Lace-Code", "bakery-site", "portfolio", "notes-api"].map((name) => (
          <p key={name} className="flex items-center gap-3 py-2">
            <Icon name="folder" className="size-5 text-app-muted" />
            <span>
              <span className="block text-app-accent">{name}</span>
              <span className="block text-xs text-app-muted">~/projects/{name}</span>
            </span>
          </p>
        ))}
      </div>
    </Phone>
  );
}

const tree: { name: string; color: string; isFolder?: boolean }[] = [
  { name: "app", color: "#ef5350", isFolder: true },
  { name: "crates", color: "#c0ca33", isFolder: true },
  { name: "docs", color: "#0288d1", isFolder: true },
  { name: "extension-host", color: "#90a4ae", isFolder: true },
  { name: "gradle", color: "#0097a7", isFolder: true },
  { name: "tools", color: "#1e88e5", isFolder: true },
  { name: ".gitignore", color: "#e64a19" },
  { name: "build.gradle.kts", color: "#c61ad9" },
  { name: "Cargo.lock", color: "#ffd54f" },
  { name: "Cargo.toml", color: "#ef6350" },
  { name: "LICENSE", color: "#ff5722" },
  { name: "README.md", color: "#42a5f5" },
];

export function ExplorerScreen({ lang }: ScreenProps) {
  const views: IconName[] = ["files", "search", "branch", "blocks"];
  return (
    <Phone label={screenLabels.explorer[lang]}>
      <div className="mb-8 flex min-h-0 flex-1 px-1">
        <div className="flex w-12 flex-col items-center gap-1 text-app-muted">
          {views.map((name, index) => (
            <span key={name} className={`grid size-10 place-items-center rounded-lg ${index ? "" : "bg-app-button text-white"}`}>
              <Icon name={name} />
            </span>
          ))}
          <Icon name="gear" className="mt-auto mb-3 size-5" />
        </div>
        <div className="w-60 rounded-xl border border-app-line bg-app-side">
          <p className="px-4 pt-4 text-xs tracking-wide">EXPLORER</p>
          <p className="flex items-center gap-4 px-4 py-3 font-bold">
            <span className="mr-auto">Lace-Code</span>
            <Icon name="fileAdd" />
            <Icon name="folderAdd" />
            <Icon name="reload" />
          </p>
          {tree.map(({ name, color, isFolder }) => (
            <p key={name} className={`mx-1 flex h-9.5 items-center gap-2 rounded-lg px-2 ${name === "crates" ? "bg-app-raised" : ""}`}>
              <Icon name="right" className={`size-3.5 text-app-muted ${isFolder ? "" : "invisible"}`} />
              <svg viewBox="0 0 16 16" fill={color} className="size-4 shrink-0">
                <path d={isFolder ? "M1 3.5h5l1.5 1.5H15v8.5H1Z" : "M3 1.5h7l3 3v10H3Z"} />
              </svg>
              {name}
            </p>
          ))}
        </div>
      </div>
    </Phone>
  );
}

const firstLine = 41;
// From crates/lace-host/src/main.rs of Lace Code.
const source = `#[tokio::main]
async fn main() -> ExitCode {
    if let Some(socket) = std::env::var_os(ssh::QUESTIONS) {
        return ssh::ask(socket.as_ref()).await;
    }
    let mut args = std::env::args().skip(1);
    let result = match (args.next().as_deref(), args.next()) {
        (Some("connect"), None) => start::connect().await,
        (Some("start"), None) => start::start().await,
        (Some("serve"), None) => start::serve().await,
        (Some("agent"), None) => agent().await,
        (Some("status"), None) => ask(Command::Status).await,
        (Some("--version"), None) => {
            println!("lace-host {VERSION}");
            Ok(())
        }
        _ => {
            eprintln!("{USAGE}");
            return ExitCode::from(2);
        }
    };
    match result {
        Ok(()) => ExitCode::SUCCESS,
        Err(error) => {
            eprintln!("lace-host: {error}");
            ExitCode::FAILURE
        }
    }
}`.split("\n");

export function EditorScreen({ lang, isWriting }: ScreenProps & { isWriting?: boolean }) {
  return (
    <Phone label={screenLabels.editor[lang]}>
      <TitleBar name="main.rs" />
      <Card className="flex-1 bg-app-card">
        <p className="flex bg-app-side">
          <span className="flex h-9 items-center gap-3 border-t-2 border-app-accent bg-app-card px-4 italic">
            main.rs <Icon name="close" className="size-3.5" />
          </span>
        </p>
        <p className="flex items-center gap-1.5 px-3 py-2 text-sm text-app-muted">
          <Icon name="back" className="mr-2 size-4" /> crates <Icon name="right" className="size-3" /> lace-host
          <Icon name="right" className="size-3" /> src <Icon name="right" className="size-3" />
          <span className="text-app-ink">main.rs</span>
        </p>
        <div className={`font-mono text-xs ${isWriting ? "write" : ""}`}>
          {source.map((line, index) => (
            <p key={index} className="flex h-5 items-center" style={{ "--line": index } as CSSProperties}>
              <span className="w-9 shrink-0 pr-3 text-right text-app-muted">{firstLine + index}</span>
              <span className="whitespace-pre">
                <Code line={line} />
              </span>
            </p>
          ))}
        </div>
      </Card>
      <StatusBar right="Rust" />
    </Phone>
  );
}

function Chat({ lang, title, notice, children }: ScreenProps & { title: string; notice?: ReactNode; children: ReactNode }) {
  return (
    <>
      <div className="flex min-h-0 flex-1 flex-col bg-app-side">
        <div className="flex h-12 shrink-0 items-center gap-5 px-4">
          <span className="mr-auto truncate">{title}</span>
          <Icon name="add" />
          <Icon name="history" />
          <Icon name="more" />
          <Icon name="close" />
        </div>
        {children}
        {notice}
        <div className="m-2 rounded-xl border border-app-line bg-app-raised/50 p-3">
          <p className="text-app-muted">{words.ask[lang]}</p>
          <p className="mt-6 flex items-center gap-3 text-sm text-app-muted">
            <Icon name="add" className="size-5 text-app-ink" />
            <span className="flex items-center gap-1">
              Lace <Icon name="down" className="size-3" />
            </span>
            <span className="flex items-center gap-1">
              Edit <Icon name="down" className="size-3" />
            </span>
            <Icon name="send" className="ml-auto size-5" />
          </p>
        </div>
      </div>
      <div className="h-6 shrink-0" />
    </>
  );
}

const Message = ({ children }: { children: ReactNode }) => (
  <p className="ml-10 self-end rounded-xl bg-app-raised px-4 py-2.5">{children}</p>
);

const Step = ({ icon = "check", children }: { icon?: IconName; children: ReactNode }) => (
  <p className="flex items-center gap-2.5 text-sm">
    <Icon name={icon} className={`size-4 ${icon === "check" ? "text-app-green" : "text-app-muted"}`} />
    <span className="truncate">{children}</span>
    <Icon name="right" className="ml-auto size-3 text-app-muted" />
  </p>
);

export function ChatScreen({ lang }: ScreenProps) {
  const suggestions = [words.suggestExplain, words.suggestFix, words.suggestTest];
  return (
    <Phone label={screenLabels.chat[lang]}>
      <Chat lang={lang} title={words.newChat[lang]}>
        <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
          <Icon name="spark" className="size-9 text-app-muted" />
          <p className="text-lg font-medium">{words.welcome[lang]}</p>
          <p className="text-sm leading-5 text-app-muted">{words.explained[lang]}</p>
          {suggestions.map((text) => (
            <p key={text.en} className="rounded-lg border border-app-line px-4 py-2.5 text-app-accent">
              {text[lang]}
            </p>
          ))}
        </div>
      </Chat>
    </Phone>
  );
}

export function AnswerScreen({ lang }: ScreenProps) {
  return (
    <Phone label={screenLabels.answer[lang]}>
      <Chat lang={lang} title={words.howQuestion[lang]}>
        <div className="flex flex-1 flex-col gap-5 px-4 pt-3">
          <Message>{words.howQuestion[lang]}</Message>
          <Step icon="thought">{words.thoughts[lang]}</Step>
          <Step>{words.looked[lang]}</Step>
          <p className="text-lg font-bold">{words.howTitle[lang]}</p>
          <p>{words.howLead[lang]}</p>
          <div className="space-y-2.5">
            {words.howPoints[lang].map((point) => (
              <p key={point} className="flex gap-3">
                <span className="text-app-muted">•</span> {point}
              </p>
            ))}
          </div>
        </div>
      </Chat>
    </Phone>
  );
}

export function RunScreen({ lang }: ScreenProps) {
  const notice = (
    <p className="mx-2 flex items-center gap-3 rounded-lg border border-app-line bg-app-raised px-4 py-3 text-sm">
      {words.started[lang]} <span className="ml-auto font-semibold text-app-accent">{words.show[lang]}</span>
    </p>
  );
  return (
    <Phone label={screenLabels.run[lang]}>
      <Chat lang={lang} title={words.runQuestion[lang]} notice={notice}>
        <div className="steps flex flex-1 flex-col gap-5 px-4 pt-3">
          <Message>{words.runQuestion[lang]}</Message>
          <Step icon="thought">{words.thoughts[lang]}</Step>
          <Step>npm run dev</Step>
          <Step>Open http://localhost:3000</Step>
          <p>{words.runAnswer[lang]}</p>
        </div>
      </Chat>
    </Phone>
  );
}

export function PreviewScreen({ lang }: ScreenProps) {
  return (
    <Phone label={screenLabels.preview[lang]}>
      <TitleBar name="bakery-site" />
      <Card className="flex h-80 shrink-0 flex-col">
        <div className="flex items-center gap-4 bg-app-card px-4 py-2">
          <Icon name="close" />
          <Icon name="back" />
          <span className="flex-1 truncate rounded-lg bg-app-raised px-3 py-1.5 text-sm">http://localhost:3000</span>
          <Icon name="reload" />
          <Icon name="link" />
        </div>
        <div className="relative flex-1 overflow-hidden bg-[#fff6e6] px-5 pt-7 text-[#3b2415]">
          <p className="w-52 text-2xl leading-8 font-bold">{words.shopTitle[lang]}</p>
          <p className="mt-3 w-44 text-sm">{words.shopText[lang]}</p>
          <p className="mt-4 inline-block rounded-full bg-[#c4501b] px-5 py-2 text-sm font-semibold text-white">{words.shopOrder[lang]}</p>
          <svg viewBox="0 0 120 80" className="absolute -right-5 -bottom-2 w-42">
            <path d="M8 62C2 30 34 10 66 12s50 24 46 46c-2 14-98 18-104 4Z" fill="#d98a3d" />
            <path d="M34 26c8 4 12 12 12 22M56 18c8 5 13 14 13 26M79 20c7 5 11 13 11 22" fill="none" stroke="#f7d9a6" strokeWidth="6" strokeLinecap="round" />
          </svg>
        </div>
      </Card>
      <Card className="mt-1 flex-1 bg-app-side">
        <div className="flex items-center gap-5 px-3 text-app-accent">
          <span className="mr-auto flex items-center gap-4 border-b-2 border-app-accent py-2.5">
            npm run dev <Icon name="close" className="size-3.5" />
          </span>
          <Icon name="add" />
          <Icon name="keyboard" />
          <Icon name="up" />
        </div>
        <div className="space-y-1 p-3 font-mono text-xs">
          <p>&gt; bakery-site@1.0.0 dev</p>
          <p>&gt; vite</p>
          <p className="pt-3">
            <span className="text-app-green">VITE</span> ready in 412 ms
          </p>
          <p className="pt-3">
            <span className="text-app-green">➜</span> Local: <span className="text-app-accent">http://localhost:3000/</span>
          </p>
          <span className="caret mt-2 block h-3.5 w-1.5 bg-app-ink" />
        </div>
      </Card>
      <StatusBar />
    </Phone>
  );
}

export function TestScreen({ lang }: ScreenProps) {
  const order = words.shopOrder[lang];
  return (
    <Phone label={screenLabels.test[lang]}>
      <Chat lang={lang} title={words.testQuestion[lang]}>
        <div className="steps flex flex-1 flex-col gap-5 px-4 pt-3">
          <Message>{words.testQuestion[lang]}</Message>
          <Step>Press “{order}”</Step>
          <Step>Look at the page</Step>
          <div className="rounded-lg bg-[#fff6e6] p-4 text-[#3b2415]">
            <p className="font-bold">{words.shopTitle[lang]}</p>
            <p className="mt-3 flex items-center rounded-lg border border-[#d9b991] bg-white px-3 py-2 text-sm">
              Ayu <span className="caret ml-0.5 h-3.5 w-px bg-current" />
            </p>
            <p className="mt-2 rounded-lg bg-[#c4501b] py-2 text-center text-sm font-semibold text-white">{order}</p>
          </div>
          <p>{words.testAnswer[lang]}</p>
        </div>
      </Chat>
    </Phone>
  );
}
