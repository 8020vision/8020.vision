import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/metadata";
import { projects } from "@/lib/site";

/** Public routes only. Private work (Atonal) is never listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    "/",
    "/work",
    "/services",
    "/about",
    "/contact",
    "/events",
    "/sound",
  ];

  return [
    ...pages.map((p) => ({
      url: absoluteUrl(p),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p === "/" ? 1 : 0.8,
    })),
    ...projects
      .filter((p) => p.hasCaseStudy)
      .map((p) => ({
        url: absoluteUrl(`/work/${p.slug}`),
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
  ];
}
