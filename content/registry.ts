import type { Text } from "../lib/i18n";

export type SectionId = "start" | "guides" | "reference" | "concepts";

export type DocMeta = {
  slug: string;
  title: Text;
  summary: Text;
  section: SectionId;
  /** Files of the Lace Code repository that the page was checked against. */
  sources: string[];
  /** The commit of that repository at which it was checked. */
  reviewed: string;
};

export const sections: { id: SectionId; title: Text }[] = [
  { id: "start", title: { en: "Start", id: "Mulai" } },
  { id: "guides", title: { en: "Guides", id: "Panduan" } },
  { id: "reference", title: { en: "Reference", id: "Referensi" } },
  { id: "concepts", title: { en: "Background", id: "Latar belakang" } },
];

const app = "app/src/main/kotlin/io/github/theaeltra/lacecode";
const words = ["app/src/main/res/values/strings.xml", "app/src/main/res/values-in/strings.xml"];

/** The order is that of the navigation. */
export const docs: DocMeta[] = [
  {
    slug: "install",
    title: { en: "Install Lace Code", id: "Memasang Lace Code" },
    summary: {
      en: "Install the app, connect it to Termux once, and you are ready to open a project.",
      id: "Pasang aplikasi, hubungkan ke Termux sekali saja, lalu Anda siap membuka proyek.",
    },
    section: "start",
    sources: ["docs/GUIDE.md", "app/build.gradle.kts", `${app}/setup/SetupScreen.kt`, ...words],
    reviewed: "f96baa9",
  },
  {
    slug: "first-project",
    title: { en: "Your first project", id: "Proyek pertama Anda" },
    summary: {
      en: "Create a project, write a script, run it in Termux, and commit it.",
      id: "Buat proyek, tulis skrip, jalankan di Termux, lalu commit.",
    },
    section: "start",
    sources: ["docs/GUIDE.md", "docs/DESIGN.md", `${app}/workbench/Commands.kt`, ...words],
    reviewed: "f96baa9",
  },
  {
    slug: "projects",
    title: { en: "Projects and files", id: "Proyek dan file" },
    summary: {
      en: "Open, create, and clone projects, decide which folders to trust, and move files in and out.",
      id: "Membuka, membuat, dan meng-clone proyek, memilih folder tepercaya, serta mengimpor dan mengekspor file.",
    },
    section: "guides",
    sources: ["docs/GUIDE.md", "docs/DESIGN.md", "crates/lace-host/src/files/trash.rs", ...words],
    reviewed: "f96baa9",
  },
  {
    slug: "edit",
    title: { en: "Edit on a touch screen", id: "Mengedit di layar sentuh" },
    summary: {
      en: "Use the key row, several cursors, Quick Open, and the Markdown preview.",
      id: "Memakai baris tombol, beberapa kursor, Quick Open, dan pratinjau Markdown.",
    },
    section: "guides",
    sources: ["docs/GUIDE.md", "docs/DESIGN.md", ...words],
    reviewed: "f96baa9",
  },
  {
    slug: "terminal",
    title: { en: "Terminal and tasks", id: "Terminal dan task" },
    summary: {
      en: "Run commands beside your code, and start the ones you use often with one tap.",
      id: "Menjalankan perintah di samping kode, dan memulai perintah yang sering dipakai dengan satu ketukan.",
    },
    section: "guides",
    sources: ["docs/GUIDE.md", "docs/DESIGN.md", "docs/ARCHITECTURE.md", ...words],
    reviewed: "f96baa9",
  },
  {
    slug: "website",
    title: { en: "Preview your website", id: "Melihat website Anda" },
    summary: {
      en: "See the website you build inside the app, and let the agent start and test it.",
      id: "Melihat website buatan Anda di dalam aplikasi, dan meminta agent menjalankan serta mengujinya.",
    },
    section: "guides",
    sources: [
      "docs/GUIDE.md",
      "docs/DESIGN.md",
      `${app}/workbench/WebPreview.kt`,
      `${app}/workbench/WebAddress.kt`,
      "crates/lace-agent/src/tools/browser.rs",
      "crates/lace-agent/src/tools/terminal.rs",
      ...words,
    ],
    reviewed: "f96baa9",
  },
  {
    slug: "git",
    title: { en: "Git", id: "Git" },
    summary: {
      en: "Review, stage, commit, and sync changes with the Git you already set up in Termux.",
      id: "Meninjau, men-stage, commit, dan menyinkronkan perubahan dengan Git yang sudah Anda atur di Termux.",
    },
    section: "guides",
    sources: ["docs/GUIDE.md", "docs/DESIGN.md", ...words],
    reviewed: "f96baa9",
  },
  {
    slug: "language-servers",
    title: { en: "Completion and problems", id: "Completion dan masalah kode" },
    summary: {
      en: "Install a language server to get completion, problems, Go to Definition, and rename.",
      id: "Pasang server bahasa untuk mendapatkan completion, daftar masalah, Go to Definition, dan rename.",
    },
    section: "guides",
    sources: ["docs/GUIDE.md", "README.md", `${app}/language/KnownServers.kt`],
    reviewed: "f96baa9",
  },
  {
    slug: "agents",
    title: { en: "AI agents", id: "Agent AI" },
    summary: {
      en: "Chat with an agent that reads and changes your project, and review what it did.",
      id: "Mengobrol dengan agent yang membaca dan mengubah proyek Anda, lalu meninjau hasilnya.",
    },
    section: "guides",
    sources: ["docs/GUIDE.md", "README.md", `${app}/agent/ModelService.kt`, "crates/lace-agent/src/server.rs"],
    reviewed: "f96baa9",
  },
  {
    slug: "ssh",
    title: { en: "Projects on a server", id: "Proyek di server" },
    summary: {
      en: "Open the projects of a Linux server over SSH, with your own keys.",
      id: "Membuka proyek di server Linux lewat SSH, dengan kunci Anda sendiri.",
    },
    section: "guides",
    sources: ["docs/GUIDE.md", "docs/PROTOCOL.md", ...words],
    reviewed: "f96baa9",
  },
  {
    slug: "extensions",
    title: { en: "Themes and extensions", id: "Tema dan extension" },
    summary: {
      en: "Install themes, icons, snippets, and programs from Open VSX.",
      id: "Memasang tema, ikon, snippet, dan program dari Open VSX.",
    },
    section: "guides",
    sources: ["docs/GUIDE.md", "docs/DESIGN.md", ...words],
    reviewed: "f96baa9",
  },
  {
    slug: "write-extension",
    title: { en: "Write an extension", id: "Membuat extension" },
    summary: {
      en: "Create a working extension in JavaScript, test it without the app, and share it.",
      id: "Membuat extension JavaScript yang berfungsi, mengujinya tanpa aplikasi, lalu membagikannya.",
    },
    section: "guides",
    sources: ["app/src/main/assets/extension/GUIDE.md", ...words],
    reviewed: "f96baa9",
  },
  {
    slug: "troubleshooting",
    title: { en: "When something does not work", id: "Saat ada yang tidak berfungsi" },
    summary: {
      en: "Find the cause by what you see, and report what remains.",
      id: "Mencari penyebab dari gejala yang terlihat, dan melaporkan masalah yang tersisa.",
    },
    section: "guides",
    sources: ["docs/GUIDE.md", "docs/ARCHITECTURE.md", "README.md", ...words],
    reviewed: "f96baa9",
  },
  {
    slug: "requirements",
    title: { en: "Requirements and limits", id: "Syarat dan batasan" },
    summary: {
      en: "What your phone needs, what has been tested, and what does not work.",
      id: "Yang dibutuhkan ponsel Anda, yang sudah diuji, dan yang tidak berfungsi.",
    },
    section: "reference",
    sources: ["README.md", "docs/SPEC.md", "app/build.gradle.kts", "crates/lace-host/src/files/trash.rs"],
    reviewed: "f96baa9",
  },
  {
    slug: "shortcuts",
    title: { en: "Shortcuts and gestures", id: "Pintasan dan gestur" },
    summary: {
      en: "Every default shortcut of the app, and what your fingers can do in the editor.",
      id: "Semua pintasan bawaan aplikasi, dan gestur yang bisa dipakai di editor.",
    },
    section: "reference",
    sources: ["docs/DESIGN.md", `${app}/workbench/Commands.kt`],
    reviewed: "f96baa9",
  },
  {
    slug: "extension-api",
    title: { en: "Extension API", id: "API extension" },
    summary: {
      en: "The part of the VS Code API that extensions can use in Lace Code.",
      id: "Bagian API VS Code yang bisa dipakai extension di Lace Code.",
    },
    section: "reference",
    sources: ["app/src/main/assets/extension/GUIDE.md", "extension-host/tools/supported.mjs"],
    reviewed: "f96baa9",
  },
  {
    slug: "how-it-works",
    title: { en: "How Lace Code works", id: "Cara kerja Lace Code" },
    summary: {
      en: "Why there are two programs, and what happens when you open, type, and save.",
      id: "Alasan ada dua program, dan yang terjadi saat Anda membuka, mengetik, dan menyimpan.",
    },
    section: "concepts",
    sources: ["docs/ARCHITECTURE.md", "docs/PROTOCOL.md"],
    reviewed: "f96baa9",
  },
  {
    slug: "security",
    title: { en: "Security and privacy", id: "Keamanan dan privasi" },
    summary: {
      en: "What Lace Code protects, and what it cannot protect you from.",
      id: "Hal yang dilindungi Lace Code, dan hal yang tidak bisa dicegahnya.",
    },
    section: "concepts",
    sources: ["README.md", "docs/SPEC.md", "docs/PROTOCOL.md", "app/src/main/AndroidManifest.xml"],
    reviewed: "f96baa9",
  },
];
