import { getRestaurant } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const restaurant = await getRestaurant(Number((await params).id));
  if (!restaurant) return Response.json({ error: "Restaurant not found" }, { status: 404 });
  // JSON.stringify drops undefined: the page-only list stays out of the API.
  return Response.json({ ...restaurant, listed: undefined });
}
