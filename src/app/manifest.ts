import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Idea report (sample)", short_name: "Idea report", description: "A paid business report that stays inside the dashboard. Sample on fictional data.",
    start_url: "/", display: "standalone", background_color: "#0a0c10", theme_color: "#0a0c10",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
