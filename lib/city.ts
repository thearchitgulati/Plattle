import { cookies, headers } from "next/headers";
import { ALIASES, CITY_COOKIE } from "./cities";

// Which city to show: the one asked for, else the one remembered, else the host's guess from the network.
// "all" means the visitor chose every city, so we stop guessing.
export async function currentCity(cities: string[], asked?: string) {
  const match = (name: string) => cities.find((c) => c.toLowerCase() === name.toLowerCase()) ?? null;
  const chosen = asked ?? (await cookies()).get(CITY_COOKIE)?.value;
  if (chosen === "all") return { city: null, known: true };
  if (chosen && match(chosen)) return { city: match(chosen), known: true };
  let guess = "";
  try {
    guess = decodeURIComponent((await headers()).get("x-vercel-ip-city") ?? "").trim();
  } catch {}
  const city = match(ALIASES[guess.toLowerCase()] ?? guess);
  return { city, known: city !== null };
}
