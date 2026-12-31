import type { Metadata } from "next";
import Link from "next/link";
import { fontVariables } from "@/lib/font";
import "./globals.css";

export const metadata: Metadata = { title: "404 · Lace Code" };

/** The language of an unknown address is not known, so this page speaks both. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <main className="mx-auto max-w-xl px-4 py-20">
          <h1 className="text-3xl font-semibold tracking-tight">This page does not exist</h1>
          <p className="mt-3 leading-relaxed text-muted">
            It may have moved.{" "}
            <Link href="/en/docs" className="text-accent underline underline-offset-4">
              See all pages
            </Link>
          </p>
          <div lang="id">
            <h2 className="mt-10 text-xl font-semibold">Halaman ini tidak ada</h2>
            <p className="mt-2 leading-relaxed text-muted">
              Mungkin alamatnya sudah berubah.{" "}
              <Link href="/id/docs" className="text-accent underline underline-offset-4">
                Lihat semua halaman
              </Link>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
