export const langs = ["en", "id"] as const;
export type Lang = (typeof langs)[number];
export type Text = Record<Lang, string>;

export const isLang = (value: string): value is Lang => langs.some((lang) => lang === value);
export const otherLang = (lang: Lang): Lang => (lang === "en" ? "id" : "en");

/** The words of the site itself. Texts of the pages are in content/. */
export const ui = {
  tagline: {
    en: "A code editor for Android that opens your Termux projects directly.",
    id: "Editor kode Android yang langsung membuka proyek Termux Anda.",
  },
  skip: { en: "Skip to content", id: "Langsung ke isi" },
  docs: { en: "Docs", id: "Dokumentasi" },
  docsTitle: { en: "Documentation", id: "Dokumentasi" },
  docsLead: {
    en: "Start with the installation. The guides are for single tasks, the reference is for looking things up.",
    id: "Mulai dari pemasangan. Panduan membahas satu tugas per halaman, referensi untuk mencari rincian.",
  },
  allPages: { en: "All pages", id: "Semua halaman" },
  onThisPage: { en: "On this page", id: "Di halaman ini" },
  previous: { en: "Previous", id: "Sebelumnya" },
  next: { en: "Next", id: "Berikutnya" },
  switchLang: { en: "Bahasa Indonesia", id: "English" },
  search: { en: "Search", id: "Cari" },
  searchHint: { en: "Search the docs", id: "Cari di dokumentasi" },
  searchEmpty: { en: "Try “trust”, “ssh”, or “Ctrl+P”.", id: "Coba “percayai”, “ssh”, atau “Ctrl+P”." },
  searchNone: { en: "Nothing found. Try a shorter word.", id: "Tidak ada hasil. Coba kata yang lebih pendek." },
  searchFailed: { en: "Couldn't load the search. Close it and try again.", id: "Pencarian gagal dimuat. Tutup, lalu coba lagi." },
  close: { en: "Close", id: "Tutup" },
  copy: { en: "Copy", id: "Salin" },
  copied: { en: "Copied", id: "Disalin" },
  command: { en: "Command", id: "Perintah" },
  keys: { en: "Keys", id: "Tombol" },
  server: { en: "Server", id: "Server" },
  languages: { en: "Languages", id: "Bahasa" },
  install: { en: "Install command", id: "Perintah pemasangan" },
  download: { en: "Download the APK", id: "Unduh APK" },
  readDocs: { en: "Read the docs", id: "Baca dokumentasi" },
  source: { en: "Source code", id: "Kode sumber" },
  report: { en: "Report a problem", id: "Laporkan masalah" },
  license: { en: "MIT License", id: "Lisensi MIT" },
  credits: {
    en: "Inspired by Visual Studio Code. Interface icons in the app: Codicons by Microsoft, CC BY 4.0. Code font: JetBrains Mono, SIL OFL 1.1. Agent skills: pstack by Lauren Tan, MIT.",
    id: "Terinspirasi oleh Visual Studio Code. Ikon antarmuka di aplikasi: Codicons dari Microsoft, CC BY 4.0. Font kode: JetBrains Mono, SIL OFL 1.1. Skill agent: pstack dari Lauren Tan, MIT.",
  },
  trademarks: {
    en: "Lace Code is an independent project. It is not made, endorsed, or sponsored by Microsoft, GitHub, or any other company named here. All names belong to their owners.",
    id: "Lace Code adalah proyek independen. Proyek ini tidak dibuat, didukung, atau disponsori oleh Microsoft, GitHub, atau perusahaan lain yang disebut di sini. Semua nama adalah milik pemiliknya masing-masing.",
  },
} satisfies Record<string, Text>;
