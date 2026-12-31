import type { Text } from "../lib/i18n";

export type Claim = {
  title: Text;
  text: Text;
  /** A page of the docs with more. */
  doc: string;
  /** Files of the Lace Code repository that prove it. */
  sources: string[];
  /** The commit of that repository at which it was checked. */
  reviewed: string;
};

const app = "app/src/main/kotlin/io/github/theaeltra/lacecode";

export const claims: Claim[] = [
  {
    title: { en: "Native editor", id: "Editor native" },
    text: {
      en: "Highlighting, folding, several cursors, and find with regular expressions. The editor is drawn by the app, not by a web page inside it.",
      id: "Pewarnaan sintaks, folding, beberapa kursor, dan pencarian dengan regex. Editor digambar oleh aplikasi, bukan halaman web di dalamnya.",
    },
    doc: "edit",
    sources: ["README.md", `${app}/editor/EditorPainter.kt`, "crates/lace-editor/Cargo.toml"],
    reviewed: "f96baa9",
  },
  {
    title: { en: "Terminals that keep running", id: "Terminal yang tetap berjalan" },
    text: {
      en: "Your own shell from Termux, several at a time. Closing Lace Code does not stop them, as long as Termux runs.",
      id: "Shell Anda sendiri dari Termux, beberapa sekaligus. Menutup Lace Code tidak menghentikannya, selama Termux berjalan.",
    },
    doc: "terminal",
    sources: ["README.md", "crates/lace-host/src/terminals.rs"],
    reviewed: "f96baa9",
  },
  {
    title: { en: "Git with your settings", id: "Git dengan pengaturan Anda" },
    text: {
      en: "Stage a file or a single change, commit, switch branches, and sync. It is the Git in Termux, with the sign-in you already have.",
      id: "Stage satu file atau satu perubahan, commit, pindah branch, dan sinkronkan. Git yang dipakai adalah Git di Termux, dengan login yang sudah ada.",
    },
    doc: "git",
    sources: ["README.md", `${app}/workbench/SourceControl.kt`, "crates/lace-host/src/git/run.rs"],
    reviewed: "f96baa9",
  },
  {
    title: { en: "Language servers", id: "Server bahasa" },
    text: {
      en: "Completion, problems, Go to Definition, and rename. Lace Code names the command that installs a missing server.",
      id: "Completion, daftar masalah, Go to Definition, dan rename. Lace Code menunjukkan perintah untuk memasang server yang belum ada.",
    },
    doc: "language-servers",
    sources: [`${app}/language/KnownServers.kt`, "crates/lace-host/src/lsp.rs"],
    reviewed: "f96baa9",
  },
  {
    title: { en: "AI agents you can check", id: "Agent AI yang bisa diperiksa" },
    text: {
      en: "Use the built-in agent with GitHub Copilot or your own API key, or run OpenCode or Gemini CLI. After each turn you see the changed files and can take changes back.",
      id: "Pakai agent bawaan dengan GitHub Copilot atau API key sendiri, atau jalankan OpenCode maupun Gemini CLI. Setelah setiap giliran, Anda melihat file yang berubah dan bisa membatalkannya.",
    },
    doc: "agents",
    sources: ["README.md", `${app}/agent/ModelService.kt`, `${app}/workbench/TurnReview.kt`],
    reviewed: "f96baa9",
  },
  {
    title: { en: "Your website, inside the app", id: "Website Anda, di dalam aplikasi" },
    text: {
      en: "Build a website and see it without switching to a browser. It opens pages that run on this phone, at localhost.",
      id: "Buat website dan lihat hasilnya tanpa pindah ke browser. Yang bisa dibuka adalah halaman di ponsel ini, di localhost.",
    },
    doc: "website",
    sources: ["README.md", `${app}/workbench/WebPreview.kt`, "crates/lace-agent/src/tools/browser.rs"],
    reviewed: "f96baa9",
  },
  {
    title: { en: "Servers over SSH", id: "Server lewat SSH" },
    text: {
      en: "Open projects on a Linux server with your own keys and ~/.ssh/config. Files, terminals, and Git are then those of the server.",
      id: "Buka proyek di server Linux dengan kunci dan ~/.ssh/config Anda sendiri. File, terminal, dan Git yang dipakai adalah milik server itu.",
    },
    doc: "ssh",
    sources: ["README.md", "crates/lace-host/src/ssh.rs"],
    reviewed: "f96baa9",
  },
  {
    title: { en: "Themes and extensions", id: "Tema dan extension" },
    text: {
      en: "Color themes, icons, and snippets from Open VSX, and JavaScript extensions that use a part of the VS Code API.",
      id: "Tema warna, ikon, dan snippet dari Open VSX, serta extension JavaScript yang memakai sebagian API VS Code.",
    },
    doc: "extensions",
    sources: ["README.md", "extension-host/src/api.mjs"],
    reviewed: "f96baa9",
  },
];

type Point = { title: Text; text: Text };

export const landing = {
  heroTitle: {
    en: "Your Termux projects, in a native Android editor",
    id: "Proyek Termux Anda, di editor Android native",
  },
  heroText: {
    en: "Write, run, and commit code on your phone. Your files and tools stay in Termux, and you never start an SSH server to reach them.",
    id: "Tulis, jalankan, dan commit kode di ponsel. File dan tool Anda tetap di Termux, dan Anda tidak perlu menyalakan server SSH untuk mengaksesnya.",
  },
  heroNote: {
    en: "The screens on this page are redrawn from the app, with example projects.",
    id: "Layar di halaman ini digambar ulang dari aplikasi, dengan proyek contoh.",
  },
  websiteNew: { en: "New in 0.4.0", id: "Baru di 0.4.0" },
  website: [
    {
      title: { en: "Ask for it", id: "Minta agent menjalankannya" },
      text: {
        en: "Lace's agent starts the server in a terminal tab that you can watch and close.",
        id: "Agent Lace menjalankan server di tab terminal yang bisa Anda lihat dan tutup.",
      },
    },
    {
      title: { en: "See the page", id: "Lihat halamannya" },
      text: {
        en: "The page opens in the place of the editor, with the errors of the server right below it.",
        id: "Halaman terbuka di tempat editor, dan kesalahan server terlihat tepat di bawahnya.",
      },
    },
    {
      title: { en: "Let the agent try it", id: "Biarkan agent mencobanya" },
      text: {
        en: "It clicks, types, and takes pictures on the same page that you see.",
        id: "Agent mengeklik, mengetik, dan mengambil gambar di halaman yang juga Anda lihat.",
      },
    },
  ] satisfies Point[],
  themesLabel: { en: "Theme of the screen", id: "Tema layar" },
  more: { en: "Read more", id: "Selengkapnya" },
  howTitle: { en: "Set up once, then just open it", id: "Atur sekali, lalu tinggal buka" },
  how: [
    {
      title: { en: "Install both apps", id: "Pasang kedua aplikasi" },
      text: {
        en: "Termux from GitHub or F-Droid, and the Lace Code APK from this page.",
        id: "Termux dari GitHub atau F-Droid, dan APK Lace Code dari halaman ini.",
      },
    },
    {
      title: { en: "Follow the checklist", id: "Ikuti daftar langkahnya" },
      text: {
        en: "You allow one permission and paste one command into Termux. The app tells you which step is missing.",
        id: "Anda memberi satu izin dan menempelkan satu perintah ke Termux. Aplikasi menunjukkan langkah yang belum selesai.",
      },
    },
    {
      title: { en: "Pick a project", id: "Pilih proyek" },
      text: {
        en: "From then on, opening Lace Code connects to Termux by itself.",
        id: "Setelah itu, Lace Code terhubung ke Termux dengan sendirinya setiap kali dibuka.",
      },
    },
  ] satisfies Point[],
  safetyTitle: { en: "What it can access", id: "Yang bisa diakses aplikasi" },
  safety: [
    {
      title: { en: "New folders start untrusted", id: "Folder baru belum dipercaya" },
      text: {
        en: "Git, tasks, language servers, agents, and extensions stay off in a folder until you trust it.",
        id: "Git, task, server bahasa, agent, dan extension tidak berjalan di sebuah folder sampai Anda memercayainya.",
      },
    },
    {
      title: { en: "Keys stay encrypted in the app", id: "Kunci tersimpan terenkripsi di aplikasi" },
      text: {
        en: "API keys are encrypted with the Android Keystore and never written to Termux storage.",
        id: "API key dienkripsi dengan Android Keystore dan tidak pernah ditulis ke penyimpanan Termux.",
      },
    },
    {
      title: { en: "Agents and extensions have no sandbox", id: "Agent dan extension tidak dibatasi sandbox" },
      text: {
        en: "Once you turn one on, it can do everything Termux can. Lace Code asks first, but cannot limit it afterwards.",
        id: "Setelah diaktifkan, keduanya bisa melakukan semua yang bisa dilakukan Termux. Lace Code bertanya lebih dulu, tetapi tidak bisa membatasinya setelah itu.",
      },
    },
  ] satisfies Point[],
  safetyLink: { en: "More about security", id: "Selengkapnya tentang keamanan" },
  limitsTitle: { en: "Before you install", id: "Sebelum memasang" },
  limits: {
    en: [
      "It has been tested on one phone, with Android 16. Expect problems on others.",
      "It needs a 64-bit ARM device (arm64-v8a) with Android 8.0 or later.",
      "The built-in agent has been used with GitHub Copilot. With an API key it has not been verified yet.",
      "Extensions that need web views, debuggers, or notebooks do not work.",
    ],
    id: [
      "Aplikasi baru diuji di satu ponsel, dengan Android 16. Di perangkat lain mungkin ada masalah.",
      "Perangkat harus ARM 64-bit (arm64-v8a) dengan Android 8.0 atau lebih baru.",
      "Agent bawaan sudah dipakai dengan GitHub Copilot. Dengan API key, agent ini belum diverifikasi.",
      "Extension yang membutuhkan web view, debugger, atau notebook tidak berfungsi.",
    ],
  },
  limitsLink: { en: "All requirements and limits", id: "Semua syarat dan batasan" },
};
