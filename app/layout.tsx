import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zomato Lite: know what to order before you go",
  description: "Short, honest restaurant reviews from people who ate there",
  appleWebApp: { capable: true, title: "Zomato Lite", statusBarStyle: "black" },
};

export const viewport: Viewport = { themeColor: "#1d2a6d", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-40 bg-ink/85 pt-[env(safe-area-inset-top)] text-paper backdrop-blur-xl backdrop-saturate-150">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <Link href="/" className="whitespace-nowrap font-display text-xl font-bold tracking-tight">Zomato <span className="text-marker">Lite</span></Link>
            <span className="hidden text-sm sm:block">Real meals, real talk</span>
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
