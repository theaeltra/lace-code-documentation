import type { Text } from "../lib/i18n";

/** The words on the redrawn screens. Those of the app are from its strings.xml, the rest are examples. */
export const screenText = {
  openFolder: { en: "Open Folder", id: "Buka Folder" },
  newProject: { en: "New Project", id: "Project Baru" },
  clone: { en: "Clone Repository", id: "Clone repository" },
  connect: { en: "Connect to SSH Server…", id: "Hubungkan ke Server SSH…" },
  recent: { en: "Recent", id: "Terakhir dibuka" },
  newChat: { en: "New chat", id: "Obrolan baru" },
  welcome: { en: "What should we work on?", id: "Mau mengerjakan apa?" },
  explained: {
    en: "The agent runs in Termux, or on the server, with full access to your files there. It asks before an action only when its own rules say so. This is not a sandbox.",
    id: "Agent berjalan di Termux, atau di server, dengan akses penuh ke berkas Anda di sana. Agent hanya meminta izin jika aturannya sendiri mengharuskan. Ini bukan sandbox.",
  },
  suggestExplain: { en: "Explain this file", id: "Jelaskan berkas ini" },
  suggestFix: { en: "Find and fix bugs in this file", id: "Cari dan perbaiki bug di berkas ini" },
  suggestTest: { en: "Write tests for this file", id: "Tulis tes untuk berkas ini" },
  ask: { en: "Ask anything", id: "Tanyakan apa saja" },
  thoughts: { en: "Thoughts", id: "Pemikiran" },
  looked: { en: "Read and searched: 7 steps", id: "Membaca dan mencari: 7 langkah" },
  show: { en: "Show", id: "Lihat" },
  started: { en: "The agent runs “npm run dev” in a terminal.", id: "Agent menjalankan “npm run dev” di terminal." },

  howQuestion: { en: "/how does the app reach Termux?", id: "/how bagaimana aplikasi menjangkau Termux?" },
  howTitle: { en: "Two programs, one connection", id: "Dua program, satu koneksi" },
  howLead: {
    en: "The app draws the editor. A small program in Termux does the work on your files.",
    id: "Aplikasi menggambar editor. Program kecil di Termux mengerjakan file Anda.",
  },
  howPoints: {
    en: ["The app asks Termux to start lace-host.", "Both sides prove that they know a secret.", "Files, Git, and shells go over that connection."],
    id: ["Aplikasi meminta Termux menjalankan lace-host.", "Kedua sisi membuktikan bahwa mereka tahu sebuah rahasia.", "File, Git, dan shell lewat koneksi itu."],
  },

  runQuestion: { en: "Start this website and show it to me.", id: "Jalankan website ini dan tampilkan." },
  runAnswer: { en: "The server is ready at localhost:3000.", id: "Server siap di localhost:3000." },
  testQuestion: { en: "Try the order form.", id: "Coba formulir pesanannya." },
  testAnswer: {
    en: "The form works. Without a name it shows no message, so I would add one.",
    id: "Formulirnya berfungsi. Tanpa nama, tidak ada pesan yang muncul, jadi sebaiknya ditambahkan.",
  },
  shopTitle: { en: "Fresh bread, every morning", id: "Roti hangat, setiap pagi" },
  shopText: { en: "Order before nine and pick it up at ten.", id: "Pesan sebelum jam sembilan, ambil jam sepuluh." },
  shopOrder: { en: "Order", id: "Pesan" },

  changes: { en: "Changes", id: "Perubahan" },
  commitAll: { en: "Commit All", id: "Commit semua" },
  commitMessage: { en: "Add the order form", id: "Tambah formulir pesanan" },
} satisfies Record<string, Text | Record<keyof Text, string[]>>;

/** What a screen shows, for people who do not see it. */
export const screenLabels = {
  start: {
    en: "The start screen of Lace Code with Open Folder, New Project, Clone Repository, and the recent projects",
    id: "Layar awal Lace Code dengan Buka Folder, Project Baru, Clone repository, dan proyek yang terakhir dibuka",
  },
  explorer: {
    en: "The Explorer of Lace Code with the folders and files of a project",
    id: "Explorer di Lace Code dengan folder dan file sebuah proyek",
  },
  editor: {
    en: "The editor of Lace Code with a Rust file in color",
    id: "Editor Lace Code dengan file Rust yang diwarnai",
  },
  chat: {
    en: "A new chat with the agent, with three suggestions and the field for a message",
    id: "Obrolan baru dengan agent, dengan tiga saran dan kolom pesan",
  },
  answer: {
    en: "The agent explains how the app reaches Termux after it read the project",
    id: "Agent menjelaskan cara aplikasi menjangkau Termux setelah membaca proyek",
  },
  run: {
    en: "The agent starts a server, and a notice offers to show its terminal",
    id: "Agent menjalankan server, dan sebuah pemberitahuan menawarkan untuk melihat terminalnya",
  },
  preview: {
    en: "A website at localhost:3000 above the terminal in which its server runs",
    id: "Website di localhost:3000 di atas terminal tempat servernya berjalan",
  },
  test: {
    en: "The agent opened the page, typed into a field, pressed a button, and reports what it found",
    id: "Agent membuka halaman, mengetik di sebuah kolom, menekan tombol, dan melaporkan temuannya",
  },
} satisfies Record<string, Text>;
