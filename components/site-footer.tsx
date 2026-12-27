import Link from "next/link";

const link = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-rule pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 pt-8 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="font-display text-xl font-bold tracking-tight">Zomato <span className="text-tomato dark:text-marker">Lite</span></p>
          <p className="mt-1 text-sm text-muted">Real meals, real talk. A learning project.</p>
          <nav aria-label="Footer" className="mt-3 flex gap-6 text-sm font-bold">
            <Link href="/#places" className={link}>All places</Link>
            <Link href="/privacy" className={link}>Privacy</Link>
          </nav>
        </div>
        <div className="space-y-2 text-xs leading-relaxed text-muted">
          <h2 className="text-sm font-bold text-ink">Disclaimer</h2>
          <p>Zomato Lite is a demonstration built as a learning project. It is not affiliated with, endorsed by or run by Zomato. The Zomato name belongs to its owner.</p>
          <p>Some restaurants and reviews shown here are fictional and exist only to show how the product works. Please do not rely on them to choose where to eat.</p>
          <p>Reviews are the personal opinions of the people who wrote them and are not checked by us. Confirm dishes, prices, opening hours and allergens with the restaurant.</p>
          <p>Photos come from Unsplash. They show dishes, not the actual restaurants or their food.</p>
        </div>
      </div>
    </footer>
  );
}
