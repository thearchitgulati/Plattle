import { cookies } from "next/headers";
import { CITY_COOKIE } from "./cities";

// Which city to show: the one asked for, else the one remembered, else all of them.
export async function currentCity(cities: string[], asked?: string) {
  const chosen = asked ?? (await cookies()).get(CITY_COOKIE)?.value;
  return { city: cities.find((c) => c.toLowerCase() === chosen?.toLowerCase()) ?? null };
}
