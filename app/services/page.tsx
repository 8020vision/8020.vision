import Image from "next/image";
import Link from "next/link";

import { Arrow } from "@/components/brand";
import { ArtHero, ClosingCta, Eyebrow, Section } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Two disciplines. One habit. Design and software for companies that would rather do fewer things well.",
  path: "/services",
  og: "services",
});

const disciplines = [
  {
    index: "01 / Design",
    title: "Design",
    topic: "Design",
    body: "Brands, interfaces and visual systems with one clear idea. We start by finding the idea, then build the system that carries it everywhere it needs to go.",
    items: [
      "Brand identity",
      "Logo and visual systems",
      "Product and UI design",
      "Websites",
      "Design systems",
      "Event and release artwork",
    ],
    image: {
      src: "/services/design.webp",
      alt: "Camelot Trainer on iPhone: the Camelot wheel on 8A beside a flashcard",
      aspect: "aspect-[644/368]",
    },
    caption: "Camelot Trainer / Product + UI design",
  },
  {
    index: "02 / Software",
    title: "Software",
    topic: "Software",
    body: "Products built around the feature that actually matters. We ship the core first, measure it, and only then add what the data asks for.",
    items: [
      "Web and mobile apps",
      "MVPs and prototypes",
      "Product strategy",
      "Analytics and growth",
      "Ongoing support and maintenance",
    ],
    image: {
      src: "/services/software.webp",
      alt: "MasterCal Explore view: the LA venue map above a week of events",
      aspect: "aspect-[644/402]",
    },
    caption: "MasterCal / Product experience",
  },
];

const steps = [
  {
    title: "Find",
    body: "One or two weeks of listening, research and teardown. We come back with the 20%.",
  },
  {
    title: "Focus",
    body: "We agree on that 20% in writing. Everything else waits.",
  },
  {
    title: "Make",
    body: "Small team, short loops, real work to review every week.",
  },
  {
    title: "Hand over",
    body: "You own everything: files, code, systems and the know-how to run them.",
  },
];

const shapes = [
  { title: "Project", body: "A defined scope with a start and an end." },
  {
    title: "Retainer",
    body: "Ongoing design or engineering, reserved monthly.",
  },
  {
    title: "Advisory",
    body: "Product and technology guidance for teams that build in-house.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <ArtHero
        art={{
          desktop: "/art/services-desktop.webp",
          mobile: "/art/services-mobile.webp",
        }}
        intro="We design and build for companies that would rather do fewer things well. Every project starts with the same question: what is the 20% that will make this work?"
        label="Services"
        title={
          <>
            Two disciplines. <br />
            One habit.
          </>
        }
      />

      {disciplines.map((d) => (
        <Section key={d.title} aria-labelledby={`svc-${d.topic}`}>
          <div className="grid gap-10 border-t border-line-2 pb-20 pt-16 md:pb-[112px] md:pt-[104px] lg:grid-cols-[570px_1fr] lg:gap-x-[98px]">
            <div className="flex flex-col">
              <Eyebrow>{d.index}</Eyebrow>
              <h2
                className="text-gradient mt-4 w-fit pb-1 text-[48px] font-semibold leading-[54px] tracking-[-1.44px] md:mt-[21px] md:text-[64px] md:leading-[70px] md:tracking-[-1.92px]"
                id={`svc-${d.topic}`}
              >
                {d.title}
              </h2>
              <p className="mt-4 text-[17px] leading-[26px] text-muted md:mt-[16px] md:text-[20px] md:leading-[28px]">
                {d.body}
              </p>
              <ul className="mt-10 border-b border-line-2 md:mt-[52px]">
                {d.items.map((item) => (
                  <li key={item} className="border-t border-line-2">
                    <Link
                      className="group flex h-[66px] items-center justify-between gap-4 text-[17px] font-medium leading-[23px] text-fg transition-colors hover:text-cta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-lavender md:text-[18px]"
                      href={`/contact?topic=${d.topic}`}
                    >
                      {item}
                      <Arrow className="text-[17px] text-cta" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <figure className="flex flex-col gap-3 lg:mt-[15px]">
              <div
                className={`relative overflow-hidden rounded-[14px] ${d.image.aspect}`}
              >
                <Image
                  fill
                  alt={d.image.alt}
                  className="object-cover"
                  sizes="(min-width: 1440px) 644px, (min-width: 1024px) 45vw, 100vw"
                  src={d.image.src}
                />
              </div>
              <figcaption className="font-mono text-[11px] uppercase leading-[14px] tracking-[0.04em] text-faint">
                {d.caption}
              </figcaption>
            </figure>
          </div>
        </Section>
      ))}

      <Section className="py-20 md:py-[104px]" tone="card">
        <Eyebrow>03 / How we work</Eyebrow>
        <h2 className="mt-4 text-[38px] font-semibold leading-[42px] tracking-[-1.14px] md:mt-[2px] md:text-[50px] md:leading-[55px] md:tracking-[-1.5px]">
          Find. Focus. Make. Hand over.
        </h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:mt-[94px] lg:grid-cols-4 lg:gap-6">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="flex flex-col border-t border-line-2 pt-[13px]"
            >
              <span className="t-label text-lavender">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-[10px] text-[24px] font-semibold leading-[32px] md:text-[27px] md:leading-[35px]">
                {s.title}
              </h3>
              <p className="mt-[11px] text-[16px] leading-[23px] text-muted md:text-[17px]">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="py-20 md:py-[104px]">
        <Eyebrow>04 / Ways to work together</Eyebrow>
        <h2 className="mt-4 text-[38px] font-semibold leading-[42px] tracking-[-1.14px] md:mt-[2px] md:text-[50px] md:leading-[55px] md:tracking-[-1.5px]">
          Pick the shape that fits.
        </h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-[26px] lg:mt-[85px]">
          {shapes.map((s) => (
            <li
              key={s.title}
              className="flex min-h-[200px] flex-col rounded-[14px] border border-line-2 bg-card p-[19px] md:min-h-[244px]"
            >
              <h3 className="text-[26px] font-semibold leading-[34px] md:text-[30px] md:leading-[39px]">
                {s.title}
              </h3>
              <p className="mt-3 text-[16px] leading-[23px] text-muted md:text-[17px]">
                {s.body}
              </p>
              <Link
                className="group mt-auto inline-flex h-[42px] items-center gap-[6px] self-start rounded-[5px] text-[15px] font-medium leading-[20px] text-[#b694d7] transition-colors hover:text-[#cbb2e6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender"
                href={`/contact?type=${s.title}`}
              >
                Inquire <Arrow />
                <span className="sr-only">
                  {" "}
                  about a {s.title.toLowerCase()}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-[17px] leading-[23px] text-muted md:mt-16 md:text-[18px]">
          Not sure which you need? That is what the first call is for.
        </p>
      </Section>

      <ClosingCta />
    </>
  );
}
