import Link from "next/link";
import { Photo } from "./photo";

export type Dish = { id: number; dish: string; photo: string | null };

// A wall of food: three columns drifting past each other.
export function FoodWall({ dishes }: { dishes: Dish[] }) {
  return (
    <div className="food-wall grid h-[30rem] grid-cols-3 gap-3 overflow-hidden lg:h-[36rem]">
      {[0, 1, 2].map((column) => {
        const mine = dishes.filter((_, i) => i % 3 === column);
        const list = mine.length ? mine : dishes;
        // Repeated so the loop has no gap; the copies are hidden from keyboards and screen readers.
        const once = Array.from({ length: Math.ceil(4 / list.length) }, () => list).flat();
        return (
          <div key={column} className={column === 1 ? "wall-column down" : "wall-column"}>
            {[...once, ...once].map((d, i) => (
              <Link key={i} href={`/restaurant/${d.id}`} aria-hidden={i >= list.length || undefined} tabIndex={i >= list.length ? -1 : undefined} className="relative mb-3 block overflow-hidden">
                <Photo src={d.photo} className="aspect-[3/4] w-full" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-2 pt-8 text-sm font-extrabold leading-tight text-white">{d.dish}</span>
              </Link>
            ))}
          </div>
        );
      })}
    </div>
  );
}
