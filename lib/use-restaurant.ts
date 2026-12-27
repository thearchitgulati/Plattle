"use client";

import { useEffect, useState } from "react";
import type { RestaurantPage } from "./types";

export function useRestaurant(id: string) {
  const [data, setData] = useState<RestaurantPage | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/restaurants/${encodeURIComponent(id)}`, { cache: "no-store" })
      .then(async (res) => {
        const body = await res.json();
        if (res.ok) setData(body);
        else setError(body.error);
      })
      .catch(() => setError("Could not load the restaurant. Please try again."));
  }, [id]);

  return { data, error };
}
