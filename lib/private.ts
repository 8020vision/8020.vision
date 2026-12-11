import { type Project } from "@/lib/site";

/**
 * Private work kept for future use. Nothing in this file is linked, listed, rendered
 * or included in the sitemap. The Atonal case study component and its assets in
 * public/work/atonal are kept on purpose: do not delete them.
 */
export const privateProjects: Project[] = [
  {
    slug: "atonal",
    title: "Atonal",
    meta: "Atonal · Game · Music · Pre-production",
    line: "A hand-drawn co-op game where the notes you collect become the song you play.",
    disciplines: ["Music", "Software"],
    hasCaseStudy: true,
    category: "Game",
    tagline:
      "A hand-drawn co-op game where the notes you collect become the song you play.",
    icon: "/work/atonal/cover.webp",
    image: {
      src: "/work/atonal/cover.webp",
      alt: "Atonal cover art: Harmony plays the clarinet on a moonlit stage beside a grinning grand piano",
      width: 1600,
      height: 900,
    },
  },
];
