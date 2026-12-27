import { createHmac } from "node:crypto";

// Tells two senders apart without keeping their address. Vercel sets x-forwarded-for itself.
export function senderHash(request: Request) {
  const address = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  return createHmac("sha256", process.env.DATABASE_URL ?? "").update(address).digest("hex");
}
