import type { HeroPick } from "@/lib/types";
import { OrderPrinter } from "./order-printer";

export function Hero({ places, cities, reviews, city, picks }: {
  places: number; cities: number; reviews: number; city: string | null; picks: HeroPick[];
}) {
  const where = city ?? `${cities} cities`;
  return (
    // Reaches past the page column to both edges of the window.
    <section className="kitchen -mt-4 mx-[calc(50%-50vw)] overflow-hidden text-white">
      <OrderPrinter key={city ?? "all"} picks={picks}>
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ffd23f]">
          {places} {places === 1 ? "place" : "places"} · {reviews} {reviews === 1 ? "review" : "reviews"} · {where}
        </p>
        <h1 className="mt-4 font-display text-[3.25rem] font-black uppercase leading-[0.92] tracking-tighter sm:text-7xl lg:text-[5.5rem]">
          Stuck on the menu?
          <span className="mt-2 block text-[#ffd23f]">Print your order.</span>
        </h1>
        <p className="mt-5 max-w-md text-lg text-white/85">Dishes people actually loved, straight off the kitchen printer. Not feeling it? Tear it off.</p>
      </OrderPrinter>

      {picks.length > 0 && (
        <div aria-hidden className="pb-8 pt-2">
          <Ribbon picks={picks} className="-rotate-2 bg-[#ffd23f] text-[#1d2a6d]" />
          <Ribbon picks={[...picks].reverse()} className="-mt-3 rotate-2 bg-[#fffdf6] text-[#1d2a6d]" backwards />
        </div>
      )}
    </section>
  );
}

// Dish names on an endless loop: the list is drawn twice and slides by half.
function Ribbon({ picks, className, backwards = false }: { picks: HeroPick[]; className: string; backwards?: boolean }) {
  const run = Array.from({ length: Math.ceil(8 / picks.length) }, () => picks).flat();
  return (
    <div className={`ribbon relative -mx-6 overflow-hidden py-2.5 shadow-lg ${className}`}>
      <ul className={`flex w-max ${backwards ? "marquee-back" : "marquee"}`}>
        {[...run, ...run].map((p, i) => (
          <li key={i} className="flex items-center gap-2 whitespace-nowrap px-4 text-lg font-black uppercase tracking-tight">
            {p.dish}
            <span className="text-sm font-semibold normal-case opacity-60">{p.name}</span>
            <span className="pl-4">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
