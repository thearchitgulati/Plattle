import type { Metadata, Viewport } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import { CityPicker } from "@/components/city-picker";
import { currentCity } from "@/lib/city";
import { listCities } from "@/lib/queries";
import "./globals.css";

// Used on the ticket cards only; everything else uses the system font.
const sans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans" });
const serif = Source_Serif_4({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-source-serif" });

export const metadata: Metadata = {
  title: "Zomato Lite: know what to order before you go",
  description: "Short, honest restaurant reviews from people who ate there",
  appleWebApp: { capable: true, title: "Zomato Lite", statusBarStyle: "default" },
};

export const viewport: Viewport = { themeColor: [
  { media: "(prefers-color-scheme: light)", color: "#f2f2f7" },
  { media: "(prefers-color-scheme: dark)", color: "#000000" },
], viewportFit: "cover" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // The header must still draw if the database is unreachable.
  const cities = await listCities().catch(() => []);
  const { city } = await currentCity(cities);
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <header className="sticky top-0 z-40 border-b border-rule bg-table/85 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <Link href="/" className="logo inline-block whitespace-nowrap font-display text-xl font-bold tracking-tight">Zomato <span className="text-tomato dark:text-marker">Lite</span></Link>
            <div className="flex items-center gap-4">
              <span className="hidden text-sm md:block">Real meals, real talk</span>
              {cities.length > 0 && <Suspense><CityPicker cities={cities} city={city ?? ""} /></Suspense>}
            </div>
          </div>
        </header>
        <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4">
          <main className="flex-1 pt-4">{children}</main>
          <footer className="py-8 text-center text-xs text-muted">
            A student project, not connected with Zomato. Demo: some restaurants and their reviews are fictional. <Link href="/privacy" className="pill">Privacy</Link>
          </footer>
        </div>
      </body>
    </html>
  );
}
