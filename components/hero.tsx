import type { MenuItem } from "@/lib/types";
import { CHARACTERS } from "./dish-characters";
import { TalkingTable } from "./talking-table";

export function Hero({ city, menu }: { city: string | null; menu: MenuItem[] }) {
  const local = menu.filter((m) => !city || m.city === city);
  // Four seats: dishes people here liked come first, and any left over go to quiet company.
  const cast = CHARACTERS.map(({ id, is }) => ({ id, dish: local.find((m) => is.test(m.dish)) ?? null }));
  const seats = [...cast.filter((c) => c.dish), ...cast.filter((c) => !c.dish)].slice(0, 4);

  return (
    // Runs the full width of the window and ends in the same torn edge as the tickets.
    // Its colours are fixed, so it looks the same in dark mode.
    <section className="torn -mt-4 mx-[calc(50%-50vw)] bg-[#ffd23f] text-[#1d2a6d]">
      <div className={`mx-auto grid max-w-5xl gap-x-14 gap-y-8 px-4 pb-12 lg:grid-cols-2 lg:items-center lg:pb-14 lg:pt-16 ${city ? "pt-8" : "pt-16"}`}>
        <div className="min-w-0">
          <h1 className="font-display text-[clamp(2.5rem,13vw,4.5rem)] font-black leading-none tracking-tight">Let the food <span className="whitespace-nowrap">do the talking.</span></h1>
          <p className="mt-5 max-w-sm text-lg leading-snug">Short reviews from people who ate there, so you know what to order.</p>
          <a href="#places" className="mt-6 inline-flex min-h-12 items-center bg-[#1d2a6d] px-6 font-bold text-white transition-transform hover:-translate-y-0.5">Find a place{city ? ` in ${city}` : ""}</a>
        </div>
        {seats[0].dish && <TalkingTable key={city} seats={seats} />}
      </div>
    </section>
  );
}
