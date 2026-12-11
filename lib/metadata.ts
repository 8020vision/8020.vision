import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

/** 1200×630 share images in /public/og, one per route (Events and Sound use the home image). */
export type OgImage =
  | "home"
  | "work"
  | "services"
  | "about"
  | "start-a-project"
  | "camelot-trainer"
  | "music-notes-trainer"
  | "mastercal";

export const absoluteUrl = (path: string) =>
  new URL(path, siteConfig.url).toString();

/** Builds per-page metadata: title, description, canonical URL and absolute OG / Twitter images. */
export function pageMetadata({
  title,
  description,
  path,
  og,
}: {
  title?: string;
  description?: string;
  path: string;
  og: OgImage;
}): Metadata {
  const fullTitle = title ? `${title} · ${siteConfig.name}` : siteConfig.name;
  const desc = description ?? siteConfig.description;
  const url = absoluteUrl(path);
  const image = {
    url: absoluteUrl(`/og/${og}.jpg`),
    width: 1200,
    height: 630,
    alt: fullTitle,
    type: "image/jpeg",
  };

  return {
    title: fullTitle,
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: siteConfig.name,
      url,
      title: fullTitle,
      description: desc,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [{ url: image.url, width: 1200, height: 630, alt: fullTitle }],
    },
  };
}
