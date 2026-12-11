import Image from "next/image";
import clsx from "clsx";

import {
  type HeroFrame,
  RotatingHero,
} from "@/components/case-studies/rotating-hero";
import { Section } from "@/components/section";
import { type Img, type Project } from "@/lib/site";

/**
 * Shared layout for the iPhone app case studies: Camelot Trainer and Music
 * Notes Trainer. Built from Figma "241021 80/20 VISION", pages "Work / Camelot
 * Trainer" (Desktop 2201:5311, Mobile 2201:5991) and "Work / Music Notes
 * Trainer" (Desktop 2201:2661, Mobile 2201:3322). Both pages share one
 * template, so the copy and artwork live in `appStudies` below.
 */

type Responsive = { desktop: Img; mobile: Img };

type AppStudy = {
  label: string;
  summary: string;
  lockup: {
    mark: string;
    word: string;
    /** Wordmark size at the mobile hero lockup (desktop is always 96 / 49). */
    mobile: { mark: number; text: number; gap: number };
  };
  /** Music Notes Trainer opens with a strip of piano keys under the nav. */
  interlude?: Responsive;
  hero: { label: string; mobileAspect: string; frames: HeroFrame[] };
  description: string[];
  twenty: {
    title: string;
    body: string;
    cards: Responsive[];
  };
  practice: {
    title: string;
    intro: string;
    steps: { title: string; body: string; img: Img }[];
  };
  /** A feature called out under How it works, shown with app screenshots. */
  feature?: { eyebrow: string; title: string; body: string; images: Img[] };
  benefits: {
    title: string;
    intro: string;
    items: { title: string; body: string }[];
  };
  cta: { title: string; body: string; icon: Img; phone: Img };
  credit: string;
};

/** Mono eyebrow used throughout these pages: 12px, 0.04em tracking. */
function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className: string;
}) {
  return (
    <p
      className={`whitespace-pre-wrap font-mono text-[12px] font-medium uppercase leading-[1.25] tracking-[0.04em] ${className}`}
    >
      {children}
    </p>
  );
}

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
        className="whitespace-nowrap font-app font-bold leading-none text-[#f7f7f7]"
        style={{ fontSize: size.text }}
      >
        {word}
      </span>
    </Tag>
  );
}

function ResponsiveImage({
  img,
  className,
  sizes,
}: {
  img: Responsive;
  className?: string;
  sizes: string;
}) {
  return (
    <div className={className}>
      <Image
        alt={img.mobile.alt}
        className="h-auto w-full md:hidden"
        height={img.mobile.height}
        sizes="100vw"
        src={img.mobile.src}
        width={img.mobile.width}
      />
      <Image
        alt={img.desktop.alt}
        className="hidden h-auto w-full md:block"
        height={img.desktop.height}
        sizes={sizes}
        src={img.desktop.src}
        width={img.desktop.width}
      />
    </div>
  );
}

/** Store badges exported from Figma "Store download badges". No store links yet. */
function StoreBadges() {
  return (
    <div className="flex items-start gap-[11px] md:gap-[15px]">
      <Image
        alt="Download on the App Store"
        className="h-10 w-auto md:h-[60px]"
        height={180}
        src="/work/badge-app-store.webp"
        width={540}
      />
      <Image
        alt="Get it on Google Play"
        className="h-10 w-auto md:h-[60px]"
        height={180}
        src="/work/badge-google-play.webp"
        width={608}
      />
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

const neighbors = (code: string, list: string): Responsive => {
  const slug = code.toLowerCase();
  const alt = `Camelot wheel with ${code} selected. From ${code}: ${list}.`;

  return {
    desktop: {
      src: `${ct}/neighbors-${slug}-desktop.webp`,
      alt,
      width: 1248,
      height: 640,
    },
    mobile: {
      src: `${ct}/neighbors-${slug}-mobile.webp`,
      alt,
      width: 684,
      height: 398,
    },
  };
};

const landmark = (code: string, alt: string): Responsive => {
  const slug = code.toLowerCase();

  return {
    desktop: {
      src: `${mn}/landmark-${slug}-desktop.webp`,
      alt,
      width: 1248,
      height: 640,
    },
    mobile: {
      src: `${mn}/landmark-${slug}-mobile.webp`,
      alt,
      width: 684,
      height: 352,
    },
  };
};

export const appStudies: Record<string, AppStudy> = {
  "camelot-trainer": {
    label: "Work  /  Software  /  Harmonic mixing",
    summary: "For DJs who obsess over in-key mixing.",
    lockup: {
      mark: `${ct}/mark.svg`,
      word: "camelot trainer",
      mobile: { mark: 40, text: 20.4, gap: 11 },
    },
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
      body: "You don’t have to memorize 24 keys at once. Start at 8A, which is A minor. One step around the wheel gives you 7A and 9A. Switch the letter and you get 8B, its relative major. Those same three moves work from any key, and each step clockwise adds a sharp while each step counterclockwise adds a flat.",
      cards: [
        neighbors("8A", "7A D minor, 9A E minor, 8B C major"),
        neighbors("8B", "7B F major, 9B G major, 8A A minor"),
        neighbors("9B", "8B C major, 10B D major, 9A E minor"),
        neighbors("7B", "6B B flat major, 8B C major, 7A D minor"),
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
        src: `${ct}/cta-phone.webp`,
        alt: "Camelot Trainer flashcard for 8A, A minor, swiped right with a Got it stamp",
        width: 912,
        height: 960,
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
    interlude: {
      desktop: {
        src: `${mn}/piano-desktop.webp`,
        alt: "",
        width: 2160,
        height: 240,
      },
      mobile: {
        src: `${mn}/piano-mobile.webp`,
        alt: "",
        width: 780,
        height: 160,
      },
    },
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
      body: "You don’t have to memorize every line and space at once. Start with two landmarks. The treble clef curls around G on the second line. The two dots of the bass clef sit on either side of F on the fourth line. Every other note is a step up or down from one you already know.",
      cards: [
        landmark(
          "G4",
          "Treble clef staff with a quarter note on the second line: G4",
        ),
        landmark(
          "F3",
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
    feature: {
      eyebrow: "New in Flash Cards",
      title: "Choose your clef.",
      body: "Practice treble clef, bass clef, or both in Flash Cards.",
      images: [
        {
          src: `${mn}/flash-cards-clefs-dark.webp`,
          alt: "Music Notes Trainer Flash Cards screen in dark mode with the clef picker: Treble, Bass and Both buttons, with Both selected",
          width: 786,
          height: 532,
        },
        {
          src: `${mn}/flash-cards-clefs-light.webp`,
          alt: "Music Notes Trainer Flash Cards screen in light mode with the clef picker: Treble, Bass and Both buttons, with Both selected",
          width: 786,
          height: 532,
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
          body: "Pick Treble, Bass or Both on the Flash Cards screen to practice the clef you read, or mix them. Useful whether you play piano, guitar, cello, sing in a choir or are just starting out.",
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
        src: `${mn}/cta-phone.webp`,
        alt: "Music Notes Trainer flashcard revealing G on the treble clef, swiped right with a Got it stamp",
        width: 912,
        height: 960,
      },
    },
    credit: "Product design  /  Visual identity  /  iOS",
  },
};

const headline =
  "font-display text-[31px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[49px]";

export function AppCaseStudy({ project }: { project: Project }) {
  const s = appStudies[project.slug];
  const desktopLockup = { mark: 96, text: 49, gap: 26 };

  return (
    <>
      {s.interlude && (
        <div className="bg-obsidian pt-[85px] md:pt-[107px]">
          <ResponsiveImage
            className="[&_img]:h-20 [&_img]:object-cover md:[&_img]:h-40"
            img={s.interlude}
            sizes="100vw"
          />
        </div>
      )}

      {/* Project introduction */}
      <Section
        innerClassName={clsx(
          "flex flex-col gap-6 pb-12 md:gap-10 md:pb-20",
          s.interlude ? "pt-8 md:pt-[50px]" : "pt-[117px] md:pt-[157px]",
        )}
      >
        <Eyebrow className="text-lilac">{s.label}</Eyebrow>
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
          <p className="whitespace-pre-line text-[17px] leading-[1.42] md:text-[21px] lg:max-w-[489px]">
            {s.summary}
          </p>
        </div>
        <RotatingHero
          priority
          frames={s.hero.frames}
          label={s.hero.label}
          mobileAspect={s.hero.mobileAspect}
        />
        <div className="flex flex-col gap-[1.42em] text-[17px] leading-[1.42] md:text-[21px] lg:ml-auto lg:w-[780px]">
          {s.description.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </Section>

      {/* The 20% */}
      <Section
        className="py-16 md:py-[120px]"
        innerClassName="flex flex-col gap-6 md:gap-10"
        tone="bone"
      >
        <Eyebrow className="text-ultraviolet">The 20%</Eyebrow>
        <div className="flex flex-col gap-4 md:gap-[22px]">
          <h2 className={clsx(headline, "lg:max-w-[1000px]")}>
            {s.twenty.title}
          </h2>
          <p className="text-[17px] leading-[1.48] md:text-[21px] lg:max-w-[780px]">
            {s.twenty.body}
          </p>
        </div>
        <div className="mt-4 grid gap-4 md:mt-8 md:grid-cols-2 md:gap-8">
          {s.twenty.cards.map((card) => (
            <ResponsiveImage
              key={card.desktop.src}
              img={card}
              sizes="(min-width: 1440px) 624px, 50vw"
            />
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section
        className="py-10 md:py-[68px]"
        innerClassName="flex flex-col gap-[26px] md:gap-8"
      >
        <Eyebrow className="text-lilac">How it works</Eyebrow>
        <div className="flex flex-col gap-[14px]">
          <h2 className={headline}>{s.practice.title}</h2>
          <p className="max-w-[810px] text-[17px] leading-[1.45] text-[#d2d0cf] md:text-[20px]">
            {s.practice.intro}
          </p>
        </div>
        <ol className="grid gap-8 md:grid-cols-3 md:gap-[26px]">
          {s.practice.steps.map((step) => (
            <li key={step.title} className="flex flex-col gap-3 md:gap-4">
              <Image
                alt={step.img.alt}
                className="h-auto w-full"
                height={step.img.height}
                sizes="(min-width: 1440px) 410px, (min-width: 768px) 33vw, 100vw"
                src={step.img.src}
                width={step.img.width}
              />
              <h3 className="text-[21px] font-medium leading-[1.2] md:text-[25px]">
                {step.title}
              </h3>
              <p className="text-[16px] leading-[1.45] text-[#cbc9c7] md:text-[18px]">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
        {s.feature && (
          <div className="mt-6 flex flex-col gap-8 border-t border-white/15 pt-10 md:mt-10 md:pt-14 lg:flex-row lg:items-center lg:gap-[26px]">
            <div className="flex flex-col gap-[14px] lg:w-1/3">
              <Eyebrow className="text-lilac">{s.feature.eyebrow}</Eyebrow>
              <h3 className="font-display text-[26px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[36px]">
                {s.feature.title}
              </h3>
              <p className="text-[17px] leading-[1.45] text-[#d2d0cf] md:text-[20px]">
                {s.feature.body}
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 md:gap-[26px] lg:w-2/3">
              {s.feature.images.map((img) => (
                <Image
                  key={img.src}
                  alt={img.alt}
                  className="h-auto w-full rounded-[16px] border border-white/10 md:rounded-[24px]"
                  height={img.height}
                  sizes="(min-width: 1440px) 410px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  src={img.src}
                  width={img.width}
                />
              ))}
            </div>
          </div>
        )}
      </Section>

      {/* Why it works */}
      <Section
        className="py-10 md:py-[68px]"
        innerClassName="flex flex-col gap-6 md:gap-[30px]"
        tone="bone"
      >
        <Eyebrow className="text-ultraviolet">Why it works</Eyebrow>
        <div className="flex flex-col gap-[14px]">
          <h2 className={headline}>{s.benefits.title}</h2>
          <p className="max-w-[810px] text-[17px] leading-[1.45] md:text-[20px]">
            {s.benefits.intro}
          </p>
        </div>
        <ol className="grid gap-7 md:grid-cols-3 md:gap-x-8 md:gap-y-10">
          {s.benefits.items.map((item, i) => (
            <li
              key={item.title}
              className="flex flex-col gap-[10px] border-t border-obsidian/15 pt-5"
            >
              <Eyebrow className="text-ultraviolet">
                {String(i + 1).padStart(2, "0")}
              </Eyebrow>
              <h3 className="text-[21px] font-medium leading-[1.2] md:text-[25px]">
                {item.title}
              </h3>
              <p className="text-[16px] leading-[1.45] text-[#404040] md:text-[18px]">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Download CTA */}
      <Section
        className="overflow-hidden"
        innerClassName="relative flex flex-col pb-14 pt-14 lg:min-h-[744px] lg:flex-row lg:items-center lg:justify-between lg:py-[72px]"
      >
        <div className="lg:absolute lg:left-20 lg:top-[72px]">
          <Lockup
            className="md:hidden"
            mark={s.lockup.mark}
            size={{
              mark: 26,
              text: s.lockup.mobile.text * 0.65,
              gap: s.lockup.mobile.gap * 0.65,
            }}
            word={s.lockup.word}
          />
          <Lockup
            className="hidden md:flex"
            mark={s.lockup.mark}
            size={s.lockup.mobile}
            word={s.lockup.word}
          />
        </div>
        <div className="mt-8 flex flex-col gap-[19px] md:mt-12 md:gap-[26px] lg:mt-[55px] lg:w-[760px]">
          <Image
            alt={s.cta.icon.alt}
            className="size-14 md:size-20"
            height={s.cta.icon.height}
            src={s.cta.icon.src}
            width={s.cta.icon.width}
          />
          <h2 className="font-display text-[36px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[64px]">
            {s.cta.title}
          </h2>
          <p className="max-w-[700px] text-[17px] leading-[1.45] text-[#d1d1cf] md:text-[20px]">
            {s.cta.body}
          </p>
          <StoreBadges />
        </div>
        <div className="relative mx-auto mt-8 aspect-[440/600] w-full max-w-[342px] lg:mx-0 lg:mt-0 lg:w-[440px] lg:max-w-none">
          <Image
            alt={s.cta.phone.alt}
            className="absolute left-[-19%] top-[-3.3%] h-auto w-[138%] max-w-none"
            height={s.cta.phone.height}
            sizes="(min-width: 1024px) 608px, 480px"
            src={s.cta.phone.src}
            width={s.cta.phone.width}
          />
        </div>
      </Section>

      {/* Project credit */}
      <Section
        className="py-8 md:py-11"
        innerClassName="flex flex-col gap-3"
        tone="bone"
      >
        <Eyebrow className="text-ultraviolet">Project credit</Eyebrow>
        <p className="text-[22px] font-medium leading-[1.2] md:text-[30px]">
          Designed by 80/20 VISION LLC.
        </p>
        <p className="whitespace-pre-wrap text-[14px] leading-[1.45] md:text-[17px]">
          {s.credit}
        </p>
      </Section>
    </>
  );
}
