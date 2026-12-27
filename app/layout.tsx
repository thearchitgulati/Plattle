import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zomato Lite: know what to order before you go",
  description: "Short, honest restaurant reviews from people who ate there",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4">
          <header className="flex items-baseline justify-between py-5">
            <Link href="/" className="whitespace-nowrap font-display text-2xl font-bold italic">Zomato Lite</Link>
            <span className="label text-right max-[359px]:hidden">real meals, real talk</span>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="py-8 text-center text-xs text-muted">
            A student project, not connected with Zomato. <Link href="/privacy" className="underline">Privacy</Link>
          </footer>
        </div>
      </body>
    </html>
  );
}
