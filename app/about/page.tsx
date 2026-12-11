import Image from "next/image";

import { ArtHero, ClosingCta, Eyebrow, Section } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "80/20 VISION is an independent studio that designs and builds brands, software and nights out. We help good ideas land by finding the few decisions that matter most.",
  path: "/about",
  og: "about",
});

const crafts = [
  {
    title: "Design",
    body: "Brand identity, UI, websites and release artwork. Recent work: Camelot Trainer.",
  },
  {
    title: "Software",
    body: "Apps built around the feature that matters most. Recent work: MasterCal.",
  },
  {
    title: "Events & sound",
    body: "Nights and releases we produce ourselves, from the sound to the poster.",
  },
];

const promises = [
  {
    title: "Focus first.",
    body: "We name the 20% that makes the project work and agree on it before we build.",
  },
  {
    title: "Craft over volume.",
    body: "We take on fewer projects, so each one gets the detail it deserves.",
  },
  {
    title: "Say less.",
    body: "Short briefs, short meetings, plain words. Clear thinking makes clear decisions.",
  },
  {
    title: "Leave you stronger.",
    body: "You own the files, the code and the know-how to run it without us.",
  },
];

const h2 =
  "text-[38px] font-semibold leading-[42px] tracking-[-1.14px] md:text-[51px] md:leading-[55px] md:tracking-[-1.53px]";

export default function AboutPage() {
  return (
    <>
      <ArtHero
        art={{
          desktop: "/art/about-desktop.webp",
          mobile: "/art/about-mobile.webp",
        }}
        intro="80/20 VISION is an independent studio that designs and builds brands, software and nights out. Our mission is to help good ideas land by finding the few decisions that matter most and making them exceptional. We do it for clients, and for our own products."
        label="About / 80/20 VISION"
        overlay="linear-gradient(90deg,#0a0b0f 0%,rgba(10,11,15,0.88) 53%,rgba(10,11,15,0.08) 100%)"
        title={
          <>
            Focus on the <br />
            vital 20%.
          </>
        }
      />

      <Section className="py-20 md:py-[96px]" tone="card">
        <Eyebrow>What we do</Eyebrow>
        <h2 className={`mt-4 ${h2}`}>Three crafts. One standard.</h2>
        <ul className="mt-10 grid gap-4 md:mt-[66px] md:grid-cols-3 md:gap-[26px]">
          {crafts.map((c, i) => (
            <li
              key={c.title}
              className="flex min-h-[150px] flex-col rounded-[14px] border border-line-2 bg-obsidian p-[19px] md:min-h-[184px]"
            >
              <span className="t-label text-lavender">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-[26px] font-semibold leading-[34px] md:text-[30px] md:leading-[39px]">
                {c.title}
              </h3>
              <p className="mt-2 text-[15px] leading-[22px] text-muted md:mt-3 md:text-[16px]">
                {c.body}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="py-20 md:py-[96px]">
        <Eyebrow>Our promise</Eyebrow>
        <h2 className={`mt-4 ${h2}`}>
          Find the 20%. Make it right. <br className="hidden md:block" />
          Leave the rest.
        </h2>
        <ul className="mt-10 grid gap-8 md:mt-[84px] md:grid-cols-2 md:gap-x-[42px] md:gap-y-[64px] lg:pr-[64px]">
          {promises.map((p, i) => (
            <li
              key={p.title}
              className="flex flex-col border-t border-line-2 pt-4"
            >
              <span className="t-label text-lavender">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-[24px] font-semibold leading-[32px] md:text-[27px] md:leading-[35px]">
                {p.title}
              </h3>
              <p className="mt-2 text-[16px] leading-[23px] text-muted md:text-[17px]">
                {p.body}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="py-20 md:py-[96px]" tone="card">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-[112px]">
          <div className="relative aspect-[384/480] w-full max-w-[384px] shrink-0 overflow-hidden rounded-[12.8px]">
            <Image
              fill
              alt="Josh Worley, founder of 80/20 VISION, smiling in a cap and orange-tinted sunglasses"
              className="object-cover"
              sizes="384px"
              src="/about/josh-worley.webp"
            />
          </div>
          <div className="flex flex-col">
            <Eyebrow>Founder / CEO</Eyebrow>
            <h2 className="mt-4 text-[44px] font-semibold leading-[50px] tracking-[-1.5px] md:text-[62px] md:leading-[68px] md:tracking-[-1.86px]">
              Josh Worley
            </h2>
            <p className="mt-5 max-w-[730px] text-[17px] leading-[26px] text-[#b7b6bf] md:text-[20px] md:leading-[29px]">
              Josh is a designer, developer and product manager with more than
              ten years in the work and over thirty digital products shipped. He
              started 80/20 VISION to do fewer things, better. You work with him
              directly, from the first call to the handover.
            </p>
          </div>
        </div>
      </Section>

      <ClosingCta />
    </>
  );
}
