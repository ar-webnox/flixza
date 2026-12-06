import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "FLIXZA – Movies, TV & Anime",
    short_name: "FLIXZA",
    description: "Discover movies, TV series and anime in a cinematic neon-lit interface.",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    background_color: "#07060c",
    theme_color: "#07060c",
    lang: "en",
    dir: "ltr",
    categories: ["entertainment", "video"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Movies", url: "/movies", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Explore", url: "/explore", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "My List", url: "/my-list", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Search", url: "/search", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
