import type { Metadata } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const sans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans" });
const serif = Source_Serif_4({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-source-serif" });

export const metadata: Metadata = {
  title: "Zomato Lite: know what to order before you go",
  description: "Short, honest restaurant reviews from people who ate there",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <header className="bg-ink text-paper">
          <div className="mx-auto flex max-w-5xl items-baseline justify-between px-4 py-4">
            <Link href="/" className="whitespace-nowrap font-display text-2xl font-bold italic">Zomato <span className="text-marker">Lite</span></Link>
            <span className="hidden font-ticket text-xs uppercase tracking-widest sm:block">real meals, real talk</span>
          </div>
        </header>
        <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4">
          <main className="flex-1 pt-3">{children}</main>
          <footer className="py-8 text-center text-xs text-muted">
            A student project, not connected with Zomato. Demo: some restaurants and their reviews are fictional. <Link href="/privacy" className="underline">Privacy</Link>
          </footer>
        </div>
      </body>
    </html>
  );
}
