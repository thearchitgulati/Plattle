import Link from "next/link";

const link = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-rule pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 pt-8 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="font-display text-xl font-bold tracking-tight">Plat<span className="text-tomato dark:text-marker">tle</span></p>
          <p className="mt-1 text-sm text-muted">Real meals, real talk. A learning project.</p>
          <nav aria-label="Footer" className="mt-3 flex gap-6 text-sm font-bold">
            <Link href="/#places" className={link}>All places</Link>
            <Link href="/privacy" className={link}>Privacy</Link>
            <a href="https://github.com/thearchitgulati/zomato-lite" target="_blank" rel="noreferrer" aria-label="Source code on GitHub" className="inline-flex size-11 items-center justify-center hover:opacity-65">
              <svg aria-hidden width="20" height="20" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" /></svg>
            </a>
          </nav>
        </div>
        <div className="space-y-2 text-xs leading-relaxed text-muted">
          <h2 className="text-sm font-bold text-ink">Disclaimer</h2>
          <p>Plattle is a demonstration built as a learning project.</p>
          <p>Some restaurants and reviews shown here are fictional and exist only to show how the product works. Please do not rely on them to choose where to eat.</p>
          <p>Reviews are the personal opinions of the people who wrote them and are not checked by us. Confirm dishes, prices, opening hours and allergens with the restaurant.</p>
          <p>Photos come from Unsplash. They show dishes, not the actual restaurants or their food.</p>
        </div>
      </div>
    </footer>
  );
}
