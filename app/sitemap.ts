import type { MetadataRoute } from "next";
import { projects, roles } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.values(roles).map((r) => r.path),
    ...Object.keys(projects).map((slug) => `/projects/${slug}`),
  ].map((path) => ({ url: new URL(path, siteUrl).href }));
}
