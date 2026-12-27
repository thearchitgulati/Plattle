import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zomato Lite: places to eat and honest reviews",
  description: "Ratings and reviews from people who ate there",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-line bg-white">
          <div className="mx-auto max-w-4xl px-4 py-3">
            <Link href="/" className="inline-flex items-center gap-2 text-lg font-bold">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icon.svg" alt="" width={28} height={28} />
              Zomato Lite
            </Link>
          </div>
        </header>
        <main className="mx-auto max-w-4xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-4xl px-4 pb-10 text-sm text-muted">
          A learning project, not connected with Zomato. <Link href="/privacy" className="underline">Privacy</Link>
        </footer>
      </body>
    </html>
  );
}
