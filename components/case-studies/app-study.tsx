import Image from "next/image";

import { Section } from "@/components/section";
import { type Img, type Project } from "@/lib/site";

/**
 * Shared layout for the small iPhone app case studies: Camelot Trainer and Music
 * Notes Trainer. Built from Figma "241021 80/20 VISION", pages "Work / Camelot
 * Trainer" (Desktop 2201:5311, Mobile 2201:5991) and "Work / Music Notes Trainer"
 * (Desktop 2201:2661, Mobile 2201:3322). Both pages share one template, so the
 * copy and artwork live in `appStudies` below.
 */

type AppStudy = {
  label: string;
  summary: string;
  cover: { desktop: Img; mobile: Img };
  twenty: { title: string; body: string; panel: React.ReactNode };
  practice: {
    title: string;
    intro: string;
    steps: { title: string; body: string; img: Img }[];
  };
  credit: string;
};

/** Mono eyebrow used throughout these two pages: 12px, 0.04em tracking. */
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

/** "Harmonic neighbors of 8A": the Camelot wheel beside the three keys that mix with 8A. */
function CamelotNeighbors() {
  const neighbors = [
    { code: "7A", key: "D minor" },
    { code: "9A", key: "E minor" },
    { code: "8B", key: "C major" },
  ];

  return (
    <figure className="flex h-[199px] w-full items-center gap-3 rounded-xl bg-[#242427] pl-[10px] text-bone md:h-[262px] md:w-[516px] md:shrink-0 md:gap-[26px] md:pl-[18px]">
      {/* Wheel exported from Figma node 2208:1877. */}
      <img
        alt="Camelot wheel with 8A selected and its neighbors 7A, 9A and 8B highlighted"
        className="size-[153px] md:size-[208px]"
        height={208}
        src="/work/camelot-trainer/wheel-8a.svg"
        width={208}
      />
      <figcaption className="flex flex-col gap-4 self-start pt-[25px] md:gap-[21px] md:pt-[35px]">
        <span className="font-mono text-[11px] font-medium text-lilac md:text-[12px]">
          FROM 8A
        </span>
        <dl className="grid grid-cols-[47px_1fr] items-baseline gap-y-4 md:grid-cols-[69px_1fr] md:gap-y-[21px]">
          {neighbors.map((n) => (
            <div key={n.code} className="contents">
              <dt className="font-app text-[19px] font-bold leading-none md:text-[24px]">
                {n.code}
              </dt>
              <dd className="text-[15px] leading-none md:text-[19px]">
                {n.key}
              </dd>
            </div>
          ))}
        </dl>
      </figcaption>
    </figure>
  );
}

/** "G4 on the second line": a treble staff with G4 marked. */
function StaffG4() {
  return (
    <figure className="flex h-[176px] w-full items-center gap-[21px] rounded-xl bg-[#242427] pl-[15px] text-bone md:h-[262px] md:w-[516px] md:shrink-0 md:gap-[45px] md:pl-[27px]">
      {/* Staff mark exported from Figma node 2208:3801. */}
      <img
        alt="Treble clef staff with a quarter note on the second line from the bottom"
        className="size-[165px] md:size-[235px]"
        height={235}
        src="/work/music-notes-trainer/staff-g4.svg"
        width={235}
      />
      <figcaption className="flex flex-col">
        <span className="font-mono text-[11px] font-medium text-lilac md:text-[12px]">
          TREBLE CLEF
        </span>
        <span className="mt-[6px] font-app text-[40px] font-bold leading-[1.2] md:mt-[9px] md:text-[56px]">
          G4
        </span>
        <span className="mt-1 text-[15px] md:mt-[10px] md:text-[19px]">
          Second line
        </span>
      </figcaption>
    </figure>
  );
}

const ct = "/work/camelot-trainer";
const mn = "/work/music-notes-trainer";

export const appStudies: Record<string, AppStudy> = {
  "camelot-trainer": {
    label: "Work  /  Software  /  Harmonic mixing",
    summary:
      "For DJs who want to hear a mix coming and know which key to reach for next.",
    cover: {
      desktop: {
        src: `${ct}/cover.webp`,
        alt: "Camelot notation 8A, A minor, beside two iPhones showing the Camelot wheel and a flashcard for 8A",
        width: 2560,
        height: 1100,
      },
      mobile: {
        src: `${ct}/cover-mobile.webp`,
        alt: "Camelot notation 8A, A minor, beside two iPhones showing the Camelot wheel and a flashcard for 8A",
        width: 1026,
        height: 906,
      },
    },
    twenty: {
      title: "One key. Three ways to mix.",
      body: "Start with a track in A minor, or 8A. Move one step around the wheel to D minor or E minor, or cross to 8B for the relative major. The practice deck helps DJs recall those relationships mid-set.",
      panel: <CamelotNeighbors />,
    },
    practice: {
      title: "Inside a practice session",
      intro:
        "Practice all 24 keys in both directions, then spend the next round on the ones you missed.",
      steps: [
        {
          title: "Recall the key",
          body: "Read the Camelot code and name the musical key before flipping the card.",
          img: {
            src: `${ct}/recall.webp`,
            alt: "Flashcards screen showing the Camelot code 8A on the front of a card",
            width: 819,
            height: 924,
          },
        },
        {
          title: "Swipe to grade",
          body: "A right swipe marks a key as known. A left swipe brings it back for another try.",
          img: {
            src: `${ct}/grade.webp`,
            alt: "The answer card for 8A, A minor, tilted mid-swipe with a Got it stamp",
            width: 819,
            height: 924,
          },
        },
        {
          title: "Revisit the misses",
          body: "The session summary pairs each missed code with its key and opens a focused retry.",
          img: {
            src: `${ct}/revisit.webp`,
            alt: "Deck complete screen with the score, the missed keys and a button to practice them again",
            width: 819,
            height: 924,
          },
        },
      ],
    },
    credit: "Product design  /  Visual identity  /  iOS",
  },
  "music-notes-trainer": {
    label: "Work  /  Software  /  Music education",
    summary:
      "Two ways to learn a note on iPhone. Read it on the staff, then recognize it by ear.",
    cover: {
      desktop: {
        src: `${mn}/cover.webp`,
        alt: "G4 on the treble clef beside two iPhones showing a staff prompt and the listening practice screen",
        width: 2560,
        height: 1100,
      },
      mobile: {
        src: `${mn}/cover-mobile.webp`,
        alt: "G4 on the treble clef beside two iPhones showing a staff prompt and the listening practice screen",
        width: 1026,
        height: 906,
      },
    },
    twenty: {
      title: "Find G on the staff.",
      body: "The curl of the treble clef circles the G line. A notehead on that second line from the bottom is G4. In the app, learners name it, flip the card, and tap to hear the same note.",
      panel: <StaffG4 />,
    },
    practice: {
      title: "From sight to sound",
      intro:
        "Staff cards and listening exercises share the same practice rhythm. A playable chart keeps both clefs close at hand.",
      steps: [
        {
          title: "Reveal the note",
          body: "Flip the staff card to see G. A right swipe records that you knew it before the reveal.",
          img: {
            src: `${mn}/reveal.webp`,
            alt: "A treble clef staff card flipped to reveal G, tilted mid-swipe with a Got it stamp",
            width: 819,
            height: 924,
          },
        },
        {
          title: "Choose a pitch",
          body: "Play the tone, choose a letter and accidental, and use A4 as a reference when you need it.",
          img: {
            src: `${mn}/pitch.webp`,
            alt: "Listening practice screen with a play button, note letters and accidentals",
            width: 819,
            height: 924,
          },
        },
        {
          title: "Explore both clefs",
          body: "Tap a note on the treble or bass chart to connect its position with its sound.",
          img: {
            src: `${mn}/clefs.webp`,
            alt: "Note chart screen showing every note on the treble and bass staves",
            width: 819,
            height: 924,
          },
        },
      ],
    },
    credit: "Product design  /  Visual identity  /  iOS",
  },
};

export function AppCaseStudy({ project }: { project: Project }) {
  const s = appStudies[project.slug];

  return (
    <>
      {/* Project introduction */}
      <Section innerClassName="flex flex-col gap-[18px] pb-8 pt-[117px] md:gap-[26px] md:pb-[50px] md:pt-[157px]">
        <Eyebrow className="text-lilac">{s.label}</Eyebrow>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-[50px]">
          <h1 className="font-display text-[38px] font-bold leading-[1.07] tracking-[-0.03em] md:text-[64px] lg:w-[810px] lg:shrink-0">
            {project.title}
          </h1>
          <p className="text-[17px] leading-[1.42] md:text-[21px] lg:max-w-[420px]">
            {s.summary}
          </p>
        </div>
        <div className="overflow-hidden">
          <Image
            priority
            alt={s.cover.mobile.alt}
            className="h-auto w-full md:hidden"
            height={s.cover.mobile.height}
            sizes="100vw"
            src={s.cover.mobile.src}
            width={s.cover.mobile.width}
          />
          <Image
            priority
            alt={s.cover.desktop.alt}
            className="hidden h-auto w-full md:block"
            height={s.cover.desktop.height}
            sizes="(min-width: 1440px) 1280px, 100vw"
            src={s.cover.desktop.src}
            width={s.cover.desktop.width}
          />
        </div>
      </Section>

      {/* The 20% */}
      <Section
        className="py-10 md:py-[68px]"
        innerClassName="flex flex-col gap-[23px] md:gap-[30px]"
        tone="bone"
      >
        <Eyebrow className="text-ultraviolet">The 20%</Eyebrow>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-20">
          <div className="flex flex-col gap-4 md:gap-[22px] lg:w-[684px] lg:shrink-0">
            <h2 className="font-display text-[30px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[49px]">
              {s.twenty.title}
            </h2>
            <p className="text-[17px] leading-[1.48] md:text-[21px]">
              {s.twenty.body}
            </p>
          </div>
          {s.twenty.panel}
        </div>
      </Section>

      {/* In the app */}
      <Section
        className="py-10 md:py-[68px]"
        innerClassName="flex flex-col gap-[26px] md:gap-8"
      >
        <Eyebrow className="text-lilac">In the app</Eyebrow>
        <div className="flex flex-col gap-[14px]">
          <h2 className="font-display text-[30px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[49px]">
            {s.practice.title}
          </h2>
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
