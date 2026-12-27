import type { MetadataRoute } from "next";

// Lets "Add to Home Screen" (iPhone) and "Add to Dock" (Mac) open it like an app.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Zomato Lite",
    short_name: "Zomato Lite",
    start_url: "/",
    display: "standalone",
    background_color: "#f2f2f7",
    theme_color: "#1d2a6d",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
