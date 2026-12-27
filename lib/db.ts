import { neon } from "@neondatabase/serverless";

export function db() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  // no-store: every page load must compute from the latest facts.
  return neon(url, { fetchOptions: { cache: "no-store" } });
}

// Database ids are positive 32-bit whole numbers.
export function isId(value: unknown): value is number {
  return Number.isInteger(value) && (value as number) > 0 && (value as number) <= 2147483647;
}
