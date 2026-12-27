import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Glint } from "@/components/glint";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zomato Lite: know what to order before you go",
  description: "Short, honest restaurant reviews from people who ate there",
  appleWebApp: { capable: true, title: "Zomato Lite", statusBarStyle: "default" },
};

export const viewport: Viewport = { themeColor: [
  { media: "(prefers-color-scheme: light)", color: "#f2f2f7" },
  { media: "(prefers-color-scheme: dark)", color: "#0a0a12" },
], viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Glint />
        <header className="sticky top-0 z-40 px-3 pt-[calc(env(safe-area-inset-top)+0.6rem)]">
          <div className="glass mx-auto flex max-w-5xl items-center justify-between rounded-full px-5 py-3">
            <Link href="/" className="whitespace-nowrap font-display text-xl font-bold tracking-tight">Zomato <span className="text-tomato dark:text-marker">Lite</span></Link>
            <span className="hidden text-sm sm:block">Real meals, real talk</span>
          </div>
        </header>
        <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4">
          <main className="flex-1 pt-4">{children}</main>
          <footer className="py-8 text-center text-xs text-muted">
            A student project, not connected with Zomato. Demo: some restaurants and their reviews are fictional. <Link href="/privacy" className="underline">Privacy</Link>
          </footer>
        </div>
      </body>
    </html>
  );
}
