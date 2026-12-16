import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Community of St. John New Zealand",
    short_name: "St. John NZ",
    description: "The Community of St. John in New Zealand.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f0e7",
    theme_color: "#365c72",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
