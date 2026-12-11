export const siteConfig = {
  name: "80/20 VISION",
  url: "https://www.8020.vision",
  description:
    "80/20 VISION is an independent design and software studio. We design and build thoughtful digital products for people who want to do things better.",
  tagline: "DESIGN · SOFTWARE · EVENTS · MUSIC",
  nav: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
  ],
};

export type Discipline = "Design" | "Software" | "Events" | "Music";

export type Img = { src: string; alt: string; width: number; height: number };

/** Real case study copy. Source of truth: Notion, Marketing > Website > Work > MasterCal. */
export type CaseStudy = {
  /** Hero eyebrow, e.g. "MasterCal · Software · 2026". */
  label: string;
  brief: string;
  liveUrl?: string;
  cover: Img;
  twenty: string;
  twentyAccent?: string;
  workTitle: string;
  workIntro: string;
  details: { title: string; body: string }[];
  images: Img[];
  resultTitle: string;
  stats: { value: string; label: string }[];
  credits: string;
};

export type Project = {
  slug: string;
  title: string;
  meta: string;
  line: string;
  disciplines: Discipline[];
  /** Placeholder cards from the design have no case study yet. */
  hasCaseStudy: boolean;
  featured?: boolean;
  /** Small caps category on product cards, e.g. "MUSIC EDUCATION". */
  category: string;
  /** One-line product promise on cards. */
  tagline: string;
  /** 44px app icon on product cards. */
  icon: string;
  /** 4:3 card image for Home and Work. */
  image?: Img;
  caseStudy?: CaseStudy;
};

/**
 * Public portfolio, in featured order: Music Notes Trainer, Camelot Trainer, MasterCal.
 * Atonal is kept private in lib/private.ts and is not published anywhere on the site.
 */
export const projects: Project[] = [
  {
    slug: "music-notes-trainer",
    title: "Music Notes Trainer",
    meta: "80/20 VISION · Software",
    line: "Sight-reading and ear training for treble and bass clefs.",
    disciplines: ["Software", "Music"],
    hasCaseStudy: true,
    category: "Music education",
    tagline: "Learn to read music, one note at a time.",
    icon: "/products/mnt-icon.webp",
    featured: true,
    image: {
      src: "/products/mnt-card.webp",
      alt: "Music Notes Trainer on iPhone: a treble clef prompt and a card swiped right with Got it",
      width: 1176,
      height: 734,
    },
  },
  {
    slug: "camelot-trainer",
    title: "Camelot Trainer",
    meta: "80/20 VISION · Software",
    line: "A pocket practice deck for the 24 keys of harmonic mixing.",
    disciplines: ["Software", "Music"],
    hasCaseStudy: true,
    category: "Harmonic mixing",
    tagline: "Know your keys. Mix with confidence.",
    icon: "/products/ct-icon.webp",
    featured: true,
    image: {
      src: "/products/ct-card.webp",
      alt: "Camelot Trainer on iPhone: the Camelot wheel on 8A and a flashcard",
      width: 1176,
      height: 734,
    },
  },
  {
    slug: "mastercal",
    title: "MasterCal",
    meta: "MasterCal · Software · In development",
    line: "Every LA night worth going to, straight into your own calendar.",
    disciplines: ["Software", "Events"],
    hasCaseStudy: true,
    category: "Event discovery",
    tagline: "Find your next night out.",
    icon: "/products/mc-icon.webp",
    featured: true,
    image: {
      src: "/products/mc-card.webp",
      alt: "MasterCal Explore view: the LA venue map above a week of events",
      width: 1176,
      height: 734,
    },
    caseStudy: {
      label: "MasterCal · Software · 2026 · In development",
      brief:
        "Finding a good night out in LA means checking venue sites, ticket apps and feeds, then typing it all into your calendar by hand. MasterCal is our own launch: one public calendar of LA music events that goes straight into yours.",
      liveUrl: "https://mastercal.vercel.app/",
      cover: {
        src: "/work/mastercal/explore.webp",
        alt: "MasterCal Explore view: the LA venue map above a week of events",
        width: 2400,
        height: 1350,
      },
      twenty:
        "Finding the event was never the hard part. Getting it into your own calendar was.",
      twentyAccent:
        "So every screen serves one path: find it, save it, and it’s on your phone.",
      workTitle: "One calendar, built around one path.",
      workIntro:
        "We started with twelve desktop wireframes and cut anything that didn’t move someone from a listing to their own calendar. What was left became four pieces.",
      details: [
        {
          title: "A calendar, not a feed.",
          body: "Explore opens on this week, events stacked by start time, Pacific time throughout. A night belongs to the evening it starts, so a 1 AM set still sits on Friday.",
        },
        {
          title: "Save, then subscribe.",
          body: "Favorites and custom calendars live in MasterCal. Add one event as a file, or subscribe to a whole calendar and Apple, Google or Outlook pick up changes on their own.",
        },
        {
          title: "Facts you can check.",
          body: "Every listing links back to its source and shows when it was last checked. Saving never buys a ticket. We send you to the people who sell them.",
        },
        {
          title: "An agent that keeps it fresh.",
          body: "Collectors re-check each venue every few hours, Claude extracts the listings, duplicates merge, and a person approves each one before it goes live.",
        },
      ],
      images: [
        {
          src: "/work/mastercal/decision-event.webp",
          alt: "Event details panel for Andy C at Avalon Hollywood, with source and calendar actions",
          width: 1180,
          height: 902,
        },
        {
          src: "/work/mastercal/decision-add.webp",
          alt: "Add this event dialog, choosing Google Calendar, Apple Calendar or Outlook",
          width: 1180,
          height: 902,
        },
      ],
      resultTitle: "Live in preview. Pilot next.",
      stats: [
        {
          value: "3",
          label: "calendar apps it hands off to: Apple, Google, Outlook",
        },
        { value: "4 wk", label: "pilot with 30 to 50 people in LA" },
        { value: "0", label: "tickets sold or RSVPs taken, on purpose" },
      ],
      credits:
        "Credits · 80/20 VISION (own launch) · Design + build: Josh · 2026 · mastercal.vercel.app",
    },
  },
];

/** Secondary event listings shown under the product cards on Work. */
export const eventListings: {
  label: string;
  title: string;
  meta: string;
  disciplines: Discipline[];
}[] = [
  {
    label: "Events / Miami",
    title: "Sunset Penthouse",
    meta: "Event project",
    disciplines: ["Events"],
  },
];

/** Work page filters (the Games filter was removed with Atonal). */
export const disciplines: Discipline[] = ["Software", "Events", "Music"];
