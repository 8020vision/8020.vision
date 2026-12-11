import Image from "next/image";
import clsx from "clsx";

import {
  type HeroFrame,
  RotatingHero,
} from "@/components/case-studies/rotating-hero";
import { Eyebrow, Section } from "@/components/section";
import { type Img, type Project } from "@/lib/site";

/**
 * Shared layout for the iPhone app case studies: Camelot Trainer and Music
 * Notes Trainer. Built from Figma "241021 80/20 VISION", pages "Work / Camelot
 * Trainer" (Desktop 2201:5311, Mobile 2201:5991) and "Work / Music Notes
 * Trainer" (Desktop 2201:2661, Mobile 2201:3322). Both pages share one
 * template, so the copy and artwork live in `appStudies` below.
 */

type Responsive = { desktop: Img; mobile: Img };

/** "The 20%" landmark cards: an artwork plus either key neighbours (Camelot) or a clef note. */
type Landmark = {
  img: Img;
  label: string;
  rows?: [string, string][];
  note?: { name: string; detail: string };
};

/**
 * Store links. Leave null until the apps are live: badges only render with a real URL,
 * so the page never shows a download button that goes nowhere.
 */
const storeLinks: Record<
  string,
  { appStore?: string; googlePlay?: string } | null
> = {
  "camelot-trainer": null,
  "music-notes-trainer": null,
};

type AppStudy = {
  label: string;
  summary: string;
  lockup: {
    mark: string;
    word: string;
    /** Wordmark size at the mobile hero lockup (desktop is always 96 / 49). */
    mobile: { mark: number; text: number; gap: number };
  };
  /** 160px photographic strip under the nav (CDJ booth, piano keys). */
  strip: Responsive;
  hero: { label: string; mobileAspect: string; frames: HeroFrame[] };
  description: string[];
  twenty: {
    title: string;
    body: string;
    tone: string;
    cards: Landmark[];
  };
  practice: {
    title: string;
    intro: string;
    steps: { title: string; body: string; img: Img }[];
  };
  benefits: {
    title: string;
    intro: string;
    items: { title: string; body: string }[];
  };
  cta: { title: string; body: string; icon: Img; phone: Img };
  credit: string;
};

/** "Camelot Trainer / Horizontal lockup" and its Music Notes Trainer sister. */
function Lockup({
  mark,
  word,
  size,
  className,
  as: Tag = "p",
}: {
  mark: string;
  word: string;
  size: { mark: number; text: number; gap: number };
  className?: string;
  as?: "h1" | "p";
}) {
  return (
    <Tag
      className={clsx("flex shrink-0 items-center", className)}
      style={{ gap: size.gap }}
    >
      <img
        alt=""
        height={size.mark}
        src={mark}
        style={{ width: size.mark, height: size.mark }}
        width={size.mark}
      />
      <span
        className="whitespace-nowrap font-app font-bold leading-none text-[#f7f7f7] max-[359px]:!text-[20px]"
        style={{ fontSize: size.text }}
      >
        {word}
      </span>
    </Tag>
  );
}

/** Store badges, rendered only for stores with a real listing URL. */
function StoreBadges({ slug }: { slug: string }) {
  const links = storeLinks[slug];

  if (!links?.appStore && !links?.googlePlay) return null;

  return (
    <div className="flex items-start gap-[11px] md:gap-[15px]">
      {links.appStore && (
        <a
          className="focus-ring rounded-lg"
          href={links.appStore}
          rel="noreferrer"
          target="_blank"
        >
          <Image
            alt="Download on the App Store"
            className="h-10 w-auto md:h-[60px]"
            height={180}
            src="/work/badge-app-store.webp"
            width={540}
          />
        </a>
      )}
      {links.googlePlay && (
        <a
          className="focus-ring rounded-lg"
          href={links.googlePlay}
          rel="noreferrer"
          target="_blank"
        >
          <Image
            alt="Get it on Google Play"
            className="h-10 w-auto md:h-[60px]"
            height={180}
            src="/work/badge-google-play.webp"
            width={608}
          />
        </a>
      )}
    </div>
  );
}

const ct = "/work/camelot-trainer";
const mn = "/work/music-notes-trainer";

const camelotKeys: [string, string][] = [
  ["8A", "A minor"],
  ["3B", "D flat major"],
  ["9B", "G major"],
  ["5A", "C minor"],
  ["10A", "B minor"],
  ["2B", "F sharp major"],
  ["11B", "A major"],
];

const neighbors = (code: string, rows: [string, string][]): Landmark => ({
  img: {
    src: `${ct}/wheel-${code.toLowerCase()}.webp`,
    alt: `Camelot wheel with ${code} selected. From ${code}: ${rows.map((r) => r.join(" ")).join(", ")}.`,
    width: 416,
    height: 416,
  },
  label: `From ${code}`,
  rows,
});

const landmark = (
  code: string,
  clef: string,
  line: string,
  alt: string,
): Landmark => ({
  img: {
    src: `${mn}/staff-${code.toLowerCase()}.webp`,
    alt,
    width: 470,
    height: 470,
  },
  label: clef,
  note: { name: code, detail: line },
});

const strip = (dir: string, alt: string): Responsive => ({
  desktop: { src: `${dir}/strip-desktop.webp`, alt, width: 2400, height: 800 },
  mobile: { src: `${dir}/strip-mobile.webp`, alt, width: 780, height: 160 },
});

export const appStudies: Record<string, AppStudy> = {
  "camelot-trainer": {
    label: "Work  /  Software  /  Harmonic mixing",
    summary: "For DJs who obsess over in-key mixing.",
    lockup: {
      mark: `${ct}/mark.svg`,
      word: "camelot trainer",
      mobile: { mark: 40, text: 20.4, gap: 11 },
    },
    strip: strip(ct, "A Pioneer CDJ booth in low light"),
    hero: {
      label:
        "Camelot Trainer on iPhone: the Camelot wheel and a flashcard, cycling through 8A A minor, 3B D flat major, 9B G major, 5A C minor, 10A B minor, 2B F sharp major and 11B A major",
      mobileAspect: "aspect-[342/302]",
      frames: camelotKeys.map(([code]) => ({
        desktop: `${ct}/hero/${code.toLowerCase()}-desktop.webp`,
        mobile: `${ct}/hero/${code.toLowerCase()}-mobile.webp`,
      })),
    },
    description: [
      "Camelot Trainer is a flashcard app that teaches DJs the Camelot wheel in both directions. See 8A, name A minor. See A minor, name 8A. Learn all 24 keys and know which tracks will mix in key before you cue the next one.",
      "The cards use spaced repetition based on the Leitner system. Miss a key and it comes back sooner. Keep getting it right and it shows up less often, so every short session goes where you need it.",
      "Going back to back with another DJ? Their library might show Camelot codes, key names or Open Key. Know them all and you can mix in key with anyone.",
    ],
    twenty: {
      title: "Learn one key. Find the rest.",
      tone: "#292430",
      body: "You don’t have to memorize 24 keys at once. Start at 8A, which is A minor. One step around the wheel gives you 7A and 9A. Switch the letter and you get 8B, its relative major. Those same three moves work from any key, and each step clockwise adds a sharp while each step counterclockwise adds a flat.",
      cards: [
        neighbors("8A", [
          ["7A", "D minor"],
          ["9A", "E minor"],
          ["8B", "C major"],
        ]),
        neighbors("8B", [
          ["7B", "F major"],
          ["9B", "G major"],
          ["8A", "A minor"],
        ]),
        neighbors("9B", [
          ["8B", "C major"],
          ["10B", "D major"],
          ["9A", "E minor"],
        ]),
        neighbors("7B", [
          ["6B", "B♭ major"],
          ["8B", "C major"],
          ["7A", "D minor"],
        ]),
      ],
    },
    practice: {
      title: "See the code. Name the key.",
      intro:
        "Every key in both directions, 48 cards in all, so you’re ready whether your partner’s library shows Camelot codes or key names.",
      steps: [
        {
          title: "Flashcards in both directions",
          body: "See 8A and name A minor, or see A minor and name 8A. Say your answer out loud, then tap the card to flip it.",
          img: {
            src: `${ct}/recall.webp`,
            alt: "Flashcards screen showing the Camelot code 8A on the front of a card",
            width: 819,
            height: 924,
          },
        },
        {
          title: "Swipe right when you know it",
          body: "Knew it? Swipe right and the card moves up a box, so you see it less often. Missed it? Swipe left and it comes back a few cards later.",
          img: {
            src: `${ct}/grade.webp`,
            alt: "The answer card for 8A, A minor, tilted mid-swipe with a Got it stamp",
            width: 819,
            height: 924,
          },
        },
        {
          title: "Turn misses into a quick retry",
          body: "The deck summary shows your first-try recall, how many keys you’ve mastered and each code you missed, with one tap to practice just those.",
          img: {
            src: `${ct}/revisit.webp`,
            alt: "Deck complete screen with the score, the missed keys and a button to practice them again",
            width: 819,
            height: 924,
          },
        },
      ],
    },
    benefits: {
      title: "Built for your next B2B.",
      intro:
        "Most DJs glance at the key column and hope for the best. Camelot Trainer puts the wheel in your head, so you can mix in key with any partner and any library.",
      items: [
        {
          title: "Practice in minutes",
          body: "Up to 20 cards a session and four new keys a day. Run through a deck between sets or while your new tracks analyze.",
        },
        {
          title: "Spend time where it counts",
          body: "Spaced repetition based on the Leitner system brings back missed keys sooner and spaces out the ones you know, up to a month apart.",
        },
        {
          title: "Ready for any library",
          body: "Mixed In Key shows Camelot codes, Traktor shows Open Key, and many players just show the key name. The app lines all three up.",
        },
        {
          title: "The wheel, one tap away",
          body: "Tap any key on the wheel to see its relative major or minor and every compatible key, so the next move is always clear.",
        },
        {
          title: "Memory hooks built in",
          body: "8B is C major. Clockwise adds a sharp, counterclockwise adds a flat. A few simple hooks turn 24 keys into one pattern.",
        },
        {
          title: "No account needed",
          body: "Your progress stays on your phone and works offline, so you can practice anywhere, even in a booth with no signal.",
        },
      ],
    },
    cta: {
      title: "Start with 8A.",
      body: "Download Camelot Trainer and learn your first keys in under a minute. A few minutes a day is all it takes to know all 24 keys by code and by name.",
      icon: {
        src: `${ct}/app-icon.webp`,
        alt: "Camelot Trainer app icon",
        width: 240,
        height: 240,
      },
      phone: {
        src: `${ct}/cta-dark.webp`,
        alt: "Camelot Trainer flashcard for 8A, A minor, swiped right with a Got it stamp",
        width: 1184,
        height: 1280,
      },
    },
    credit: "Product design  /  Visual identity  /  iOS",
  },
  "music-notes-trainer": {
    label: "Work  /  Software  /  Music education",
    summary:
      "Learn how to read music notes.\nThen learn how to hear music notes.",
    lockup: {
      mark: `${mn}/mark.svg`,
      word: "music notes trainer",
      mobile: { mark: 40, text: 25.5, gap: 15 },
    },
    strip: strip(mn, "Piano keys in low light"),
    hero: {
      label:
        "Music Notes Trainer on iPhone: a staff flashcard and listening practice, cycling through the notes G, E, A, F, D, B and C on the treble and bass clefs",
      mobileAspect: "aspect-[342/366]",
      frames: ["g", "e", "a", "f", "d", "bm", "cm"].map((n) => ({
        desktop: `${mn}/hero/${n}-desktop.webp`,
        mobile: `${mn}/hero/${n}-mobile.webp`,
      })),
    },
    description: [
      "Music Notes Trainer turns a few minutes of screen time into a sight-reading quiz. Name the note on the staff, flip the card, see what you got right this time. Increase your foundational musical knowledge as you aim to recall all 26 musical note cards.",
      "These Leitner system-based spaced repetition flashcards build your knowledge over time, giving you lasting memory recall on music notes. Miss a note and it comes back sooner. Keep naming it correctly and the gap grows.",
      "Switch to Listening to see if your ears can beat your eyes. Give it a few rounds. The next time a note lands on a ledger line, you might just play it before you finish counting.",
    ],
    twenty: {
      title: "Learn one note. Read the rest.",
      tone: "#20292b",
      body: "You don’t have to memorize every line and space at once. Start with two landmarks. The treble clef curls around G on the second line. The two dots of the bass clef sit on either side of F on the fourth line. Every other note is a step up or down from one you already know.",
      cards: [
        landmark(
          "G4",
          "Treble clef",
          "Second line",
          "Treble clef staff with a quarter note on the second line: G4",
        ),
        landmark(
          "F3",
          "Bass clef",
          "Fourth line",
          "Bass clef staff with a quarter note on the fourth line: F3",
        ),
      ],
    },
    practice: {
      title: "Read it. Hear it. Remember it.",
      intro:
        "Three ways to practice, one goal: name any note on the staff by sight or by sound, without counting lines.",
      steps: [
        {
          title: "Flashcards that adapt to you",
          body: "A note appears on the staff. Say its name, then tap to flip. Knew it? Swipe right and it moves up a box, so you see it less often. Missed it? Swipe left and it comes back soon.",
          img: {
            src: `${mn}/reveal.webp`,
            alt: "A treble clef staff card flipped to reveal G, tilted mid-swipe with a Got it stamp",
            width: 819,
            height: 924,
          },
        },
        {
          title: "Train your ear to name the pitch",
          body: "Play a mystery note on piano, then pick its letter and choose flat, natural or sharp. Not sure? Play the reference A at 440 Hz and compare the two.",
          img: {
            src: `${mn}/pitch.webp`,
            alt: "Listening practice screen with a play button, note letters and accidentals",
            width: 819,
            height: 924,
          },
        },
        {
          title: "Every note, one tap away",
          body: "The note chart lays out both clefs, from C4 to A5 in treble and E2 to C4 in bass, ledger lines included. Tap any note to hear exactly how it sounds.",
          img: {
            src: `${mn}/clefs.webp`,
            alt: "Note chart screen showing every note on the treble and bass staves",
            width: 819,
            height: 924,
          },
        },
      ],
    },
    benefits: {
      title: "Built to make it stick.",
      intro:
        "Most people learn notes by cramming a chart, then forget half of it a week later. Music Notes Trainer is built around how memory actually works.",
      items: [
        {
          title: "Practice in minutes",
          body: "A session is a short stack of cards. Run through one while your coffee brews or right before you sit down to play.",
        },
        {
          title: "Spend time where it counts",
          body: "Spaced repetition based on the Leitner system brings back missed notes sooner and spaces out the ones you know, so no rep is wasted.",
        },
        {
          title: "Read and hear together",
          body: "Every flashcard has a Hear note button, so a note’s name, its place on the staff and its sound stick as one memory.",
        },
        {
          title: "Treble, bass or both",
          body: "Practice the clef you read, or mix them. Useful whether you play piano, guitar, cello, sing in a choir or are just starting out.",
        },
        {
          title: "Sharps and flats too",
          body: "Listening practice goes past the white keys. Name the letter, then the accidental, and hear how close you were.",
        },
        {
          title: "Watch notes stick",
          body: "Each card shows its box and when it’s due next, so you can watch shaky notes turn into ones you name on sight.",
        },
      ],
    },
    cta: {
      title: "Start with G.",
      body: "Download Music Notes Trainer and name your first note in under a minute. A few minutes a day is all it takes to know all 26 notes by sight and by sound.",
      icon: {
        src: `${mn}/app-icon.webp`,
        alt: "Music Notes Trainer app icon",
        width: 240,
        height: 240,
      },
      phone: {
        src: `${mn}/cta-dark.webp`,
        alt: "Music Notes Trainer flashcard revealing G on the treble clef, swiped right with a Got it stamp",
        width: 1184,
        height: 1280,
      },
    },
    credit: "Product design  /  Visual identity  /  iOS",
  },
};

const headline =
  "text-[32px] font-semibold leading-[1.05] tracking-[-0.04em] text-fg md:text-[49px]";

function LandmarkCard({ card, tone }: { card: Landmark; tone: string }) {
  return (
    <div
      className="flex items-center gap-6 overflow-hidden rounded-lg border border-line p-5 sm:gap-10 md:h-[320px] md:gap-[26px] md:p-0 md:pl-[55px] lg:gap-[26px]"
      style={{ background: tone }}
    >
      <Image
        alt={card.img.alt}
        className={clsx(
          "h-auto shrink-0",
          card.note
            ? "w-[120px] sm:w-[160px] md:w-[235px]"
            : "w-[120px] sm:w-[160px] md:w-[208px]",
        )}
        height={card.img.height}
        sizes="235px"
        src={card.img.src}
        width={card.img.width}
      />
      <div
        className={clsx(
          "flex min-w-0 flex-col",
          card.note ? "md:ml-[39px]" : "md:ml-[0px]",
        )}
      >
        <p className="font-mono text-[12px] uppercase text-[#b9a6ff]">
          {card.label}
        </p>
        {card.rows && (
          <dl className="mt-3 grid grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-2 md:mt-[30px] md:gap-x-[30px] md:gap-y-[21px]">
            {card.rows.map(([code, name]) => (
              <div key={code} className="contents">
                <dt className="font-app text-[20px] font-bold text-[#f2f0eb] md:text-[24px]">
                  {code}
                </dt>
                <dd className="text-[16px] text-muted md:text-[19px]">
                  {name}
                </dd>
              </div>
            ))}
          </dl>
        )}
        {card.note && (
          <>
            <p className="mt-1 font-app text-[40px] font-bold leading-[1.2] text-[#f2f0eb] md:mt-[10px] md:text-[56px]">
              {card.note.name}
            </p>
            <p className="mt-1 text-[16px] text-muted md:mt-[6px] md:text-[19px]">
              {card.note.detail}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export function AppCaseStudy({ project }: { project: Project }) {
  const s = appStudies[project.slug];
  const desktopLockup = { mark: 96, text: 49, gap: 26 };

  return (
    <>
      {/* Photographic strip with top and bottom fades */}
      <div className="relative h-20 overflow-hidden bg-obsidian md:h-40">
        <Image
          fill
          priority
          alt=""
          className="object-cover md:hidden"
          sizes="100vw"
          src={s.strip.mobile.src}
        />
        <Image
          fill
          priority
          alt=""
          className="hidden object-cover md:block"
          sizes="100vw"
          src={s.strip.desktop.src}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0a0a0b_0%,rgba(10,10,11,0)_30%,rgba(10,10,11,0)_70%,#0a0a0b_100%)]" />
      </div>

      {/* Project introduction */}
      <Section innerClassName="flex flex-col gap-6 pb-12 pt-8 md:gap-10 md:pt-16">
        <Eyebrow className="text-[#b9a6ff]">{s.label}</Eyebrow>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-[50px]">
          <Lockup
            as="h1"
            className="md:hidden"
            mark={s.lockup.mark}
            size={s.lockup.mobile}
            word={s.lockup.word}
          />
          <Lockup
            as="h1"
            className="hidden md:flex"
            mark={s.lockup.mark}
            size={desktopLockup}
            word={s.lockup.word}
          />
          <p className="whitespace-pre-line text-[17px] leading-[1.42] text-[#f2f0eb] md:text-[21px] lg:max-w-[489px]">
            {s.summary}
          </p>
        </div>
        <RotatingHero
          priority
          frames={s.hero.frames}
          label={s.hero.label}
          mobileAspect={s.hero.mobileAspect}
        />
        <div className="flex flex-col gap-[1.42em] text-[17px] leading-[1.42] text-[#f2f0eb] md:text-[21px] lg:ml-auto lg:w-[780px]">
          {s.description.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </Section>

      {/* The 20% */}
      <Section
        className="pb-14 pt-16 md:pb-[84px] md:pt-[100px]"
        innerClassName="flex flex-col gap-6 md:gap-10"
      >
        <Eyebrow className="text-[#b9a6ff]">The 20%</Eyebrow>
        <div className="flex flex-col gap-4 md:gap-[22px] lg:max-w-[1000px]">
          <h2 className={headline}>{s.twenty.title}</h2>
          <p className="text-[17px] leading-[1.48] text-muted md:text-[20px]">
            {s.twenty.body}
          </p>
        </div>
        <div className="mt-4 grid gap-4 md:mt-8 md:gap-8 lg:grid-cols-2">
          {s.twenty.cards.map((card) => (
            <LandmarkCard key={card.img.src} card={card} tone={s.twenty.tone} />
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section
        className="pb-14 pt-16 md:pb-[84px] md:pt-[100px]"
        innerClassName="flex flex-col gap-[26px] md:gap-8"
        tone="card"
      >
        <Eyebrow className="text-[#b9a6ff]">How it works</Eyebrow>
        <div className="flex flex-col gap-[14px]">
          <h2 className={headline}>{s.practice.title}</h2>
          <p className="max-w-[810px] text-[17px] leading-[1.45] text-muted md:text-[20px]">
            {s.practice.intro}
          </p>
        </div>
        <ol className="grid gap-8 md:grid-cols-3 md:gap-[26px]">
          {s.practice.steps.map((step) => (
            <li key={step.title} className="flex flex-col gap-3 md:gap-4">
              <Image
                alt={step.img.alt}
                className="h-auto w-full rounded-lg border border-line"
                height={step.img.height}
                sizes="(min-width: 1440px) 410px, (min-width: 768px) 33vw, 100vw"
                src={step.img.src}
                width={step.img.width}
              />
              <h3 className="text-[21px] font-medium leading-[1.2] text-fg md:text-[25px]">
                {step.title}
              </h3>
              <p className="text-[16px] leading-[1.45] text-muted md:text-[18px]">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Why it works */}
      <Section
        className="pb-14 pt-16 md:pb-[84px] md:pt-[100px]"
        innerClassName="flex flex-col gap-6 md:gap-[30px]"
      >
        <Eyebrow className="text-[#b9a6ff]">Why it works</Eyebrow>
        <div className="flex flex-col gap-[14px]">
          <h2 className={headline}>{s.benefits.title}</h2>
          <p className="max-w-[810px] text-[17px] leading-[1.45] text-muted md:text-[20px]">
            {s.benefits.intro}
          </p>
        </div>
        <ol className="grid gap-4 md:grid-cols-2 md:gap-[26px] lg:grid-cols-3">
          {s.benefits.items.map((item, i) => (
            <li
              key={item.title}
              className="flex flex-col gap-[10px] rounded-lg border border-line bg-card p-[22px] lg:min-h-[215px]"
            >
              <Eyebrow className="text-[#b9a6ff]">
                {String(i + 1).padStart(2, "0")}
              </Eyebrow>
              <h3 className="text-[21px] font-medium leading-[1.2] text-fg md:text-[25px]">
                {item.title}
              </h3>
              <p className="text-[16px] leading-[1.45] text-muted md:text-[18px]">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Download CTA */}
      <Section
        className="overflow-hidden"
        innerClassName="flex flex-col gap-10 pb-14 pt-14 lg:flex-row lg:items-center lg:justify-between lg:gap-20 lg:pb-[84px] lg:pt-[100px]"
      >
        <div className="flex flex-col gap-[19px] md:gap-[26px] lg:w-[760px]">
          <Lockup
            mark={s.lockup.mark}
            size={{
              mark: 40,
              text: s.lockup.mobile.text,
              gap: s.lockup.mobile.gap * 0.75,
            }}
            word={s.lockup.word}
          />
          <h2 className="text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#f2f0eb] md:text-[64px]">
            {s.cta.title}
          </h2>
          <p className="max-w-[700px] text-[17px] leading-[1.45] text-muted md:text-[20px]">
            {s.cta.body}
          </p>
          <StoreBadges slug={project.slug} />
        </div>
        <div className="relative mx-auto aspect-[440/600] w-full max-w-[342px] lg:mx-0 lg:w-[440px] lg:max-w-none">
          <Image
            alt={s.cta.phone.alt}
            className="absolute left-[-17.3%] top-[-3.33%] h-auto w-[134.6%] max-w-none"
            height={s.cta.phone.height}
            sizes="(min-width: 1024px) 592px, 460px"
            src={s.cta.phone.src}
            width={s.cta.phone.width}
          />
        </div>
      </Section>

      {/* Project credit */}
      <Section
        className="py-10 md:py-[64px]"
        innerClassName="flex flex-col gap-3"
        tone="card"
      >
        <Eyebrow className="text-[#b9a6ff]">Project credit</Eyebrow>
        <p className="text-[22px] font-medium leading-[1.2] text-fg md:text-[30px]">
          Designed by 80/20 VISION LLC.
        </p>
        <p className="whitespace-pre-wrap text-[14px] leading-[1.45] text-muted md:text-[17px]">
          {s.credit}
        </p>
      </Section>
    </>
  );
}
