import type { HeroPick } from "@/lib/types";
import { Thali } from "./thali";

export function Hero({ places, cities, reviews, city, picks }: {
  places: number; cities: number; reviews: number; city: string | null; picks: HeroPick[];
}) {
  const where = city ?? `${cities} cities`;
  return (
    // Reaches past the page column to both edges of the window.
    <section className="kitchen -mt-4 mx-[calc(50%-50vw)] overflow-hidden text-white">
      <Thali key={city ?? "all"} picks={picks}>
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ffd23f]">
          {places} {places === 1 ? "place" : "places"} · {reviews} {reviews === 1 ? "review" : "reviews"} · {where}
        </p>
        <h1 className="mt-3 font-display text-[2.5rem] font-black uppercase leading-[0.92] tracking-tighter sm:text-6xl">
          Can’t decide?
          <span className="mt-2 block text-[#ffd23f]">Spin the thali.</span>
        </h1>
        <p className="mt-3 max-w-md text-base sm:text-lg text-white/85">Every bowl is a dish people loved. Flick the plate and see where it lands.</p>
      </Thali>
    </section>
  );
}
