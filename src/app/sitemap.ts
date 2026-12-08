import type { MetadataRoute } from "next"

const BASE = "https://www.carymasjid.org"
const ROUTES = [
  "",
  "/prayer-times",
  "/app",
  "/events",
  "/donate",
  "/about",
  "/contact",
  "/volunteer",
  "/youth",
  "/lecrystalmanor",
  "/revert-and-interfaith",
  "/iqra-academy",
  "/iqra-academy/sunday-school",
  "/iqra-academy/full-time-school",
  "/accessibility",
]

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({ url: `${BASE}${r}`, changeFrequency: r === "" || r === "/events" ? "daily" : "monthly", priority: r === "" ? 1 : 0.7 }))
}
