import Image from "next/image";
import clsx from "clsx";

import { Button } from "@/components/button";
import { HarmonyViewer } from "@/components/case-studies/harmony-viewer";
import { Section } from "@/components/section";
import { type Img, type Project } from "@/lib/site";

/**
 * Atonal case study. Built from Figma "241021 80/20 VISION", page "Work / Atonal"
 * (Desktop 2152:28, Mobile 2152:157). It has its own layout, so it does not use the
 * shared MasterCal-style template in app/work/[slug]/page.tsx.
 */

const base = "/work/atonal";

const cover: Img = {
  src: `${base}/cover.webp`,
  alt: "Atonal cover art: Harmony plays the clarinet on a moonlit stage while a grinning grand piano looms, the Atonal logo on a spiral staircase between them",
  width: 1600,
  height: 900,
};

const characters: Img[] = [
  {
    src: `${base}/harmony.webp`,
    alt: "Harmony, in a striped dress with a sun-shaped bow, playing the clarinet",
    width: 900,
    height: 952,
  },
  {
    src: `${base}/melody.webp`,
    alt: "Melody, in a striped dress with a crescent-moon bow, playing the clarinet",
    width: 900,
    height: 952,
  },
];

const beats = [
  {
    label: "Platforming",
    title: "Catch the notes.",
    body: "Run and jump through the auditorium. Each possessed note you free finds its place on the staff.",
  },
  {
    label: "Rhythm battles",
    title: "Play what you saved.",
    body: "Perform the score when you reach the piano. Each missing note leaves a gap in your song.",
  },
  {
    label: "New instruments",
    title: "Take the music with you.",
    body: "Free the piano and its sound joins your ensemble. Equip it on the next floor.",
  },
];

const encounters: {
  label: string;
  title: string;
  body: string;
  img: Img;
}[] = [
  {
    label: "Saxophone  /  The Brass Charmer",
    title: "The Bent Note",
    body: "Under the railway arches, booth lamps blink out as the saxophone bends a phrase. The last light is the players’ cue to answer.",
    img: {
      src: `${base}/bent-note.webp`,
      alt: "The Bent Note: a brass saxophone creature performs under railway arches lit by booth lamps",
      width: 1000,
      height: 563,
    },
  },
  {
    label: "Harp  /  The Gilded Widow",
    title: "The Unspooling Gallery",
    body: "In the winter garden, a gilded wire flashes just before the harp plucks it. Playing the phrase back unwinds the brass wheel.",
    img: {
      src: `${base}/unspooling-gallery.webp`,
      alt: "The Unspooling Gallery: a golden harp in a glass winter garden with a brass wheel",
      width: 1000,
      height: 563,
    },
  },
];

function Picture({
  img,
  sizes,
  className,
  priority,
}: {
  img: Img;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={clsx("relative w-full overflow-hidden", className)}>
      <Image
        fill
        alt={img.alt}
        className="object-cover"
        priority={priority}
        sizes={sizes}
        src={img.src}
      />
    </div>
  );
}

export function AtonalCaseStudy({
  project,
  next,
}: {
  project: Project;
  next: Project;
}) {
  return (
    <>
      {/* Project introduction */}
      <Section innerClassName="flex flex-col gap-[18px] pb-12 pt-[117px] md:gap-6 md:pt-[151px]">
        <p className="t-label text-lilac">{project.meta}</p>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-16">
          <h1 className="t-display md:w-[596px] md:shrink-0">
            {project.title}
          </h1>
          <p className="t-body-l max-w-[550px]">{project.line}</p>
        </div>
        <Picture
          priority
          className="mt-0.5 aspect-[342/268] rounded-[20px] md:aspect-[1280/650]"
          img={cover}
          sizes="(min-width: 1440px) 1280px, 100vw"
        />
      </Section>

      {/* 01 The 20% */}
      <Section
        className="py-12 md:py-20"
        innerClassName="flex flex-col gap-6 md:gap-9"
        tone="bone"
      >
        <p className="t-label text-ultraviolet">01 — The 20%</p>
        <div className="flex flex-col gap-7 lg:flex-row lg:gap-16">
          <div className="flex flex-col gap-[18px] md:gap-[26px] lg:w-[616px] lg:shrink-0">
            <h2 className="t-headline max-w-[610px]">
              What if a missed note stayed missing?
            </h2>
            <p className="t-body-l max-w-[553px]">
              Harmony has perfect pitch. After a class on atonal music, she
              dreams of a mansion where every instrument has lost its tune. She
              and Melody enter with an empty staff.
            </p>
            <p className="t-body-l max-w-[553px]">
              We built the game around one decision. Each note the players
              rescue becomes part of the boss duet. Let one slip away and
              there’s a rest where its sound should be.
            </p>
          </div>
          <figure className="flex w-full max-w-[600px] flex-col gap-3">
            <div className="grid aspect-[600/358] grid-cols-2 overflow-hidden rounded-[14px] bg-[#d9cbb8] px-[2.5%] py-[4.5%]">
              {characters.map((c) => (
                <div key={c.src} className="relative">
                  <Image
                    fill
                    alt={c.alt}
                    className="object-contain"
                    sizes="(min-width: 1024px) 300px, 50vw"
                    src={c.src}
                  />
                </div>
              ))}
            </div>
            <figcaption className="t-label whitespace-pre-wrap text-[11px] text-ultraviolet md:text-[13px]">
              {"Harmony & Melody  /  Player character studies"}
            </figcaption>
          </figure>
        </div>
      </Section>

      {/* Gameplay study */}
      <section className="bg-[#151b1c] text-[#f1e6cd]">
        <div className="section-x mx-auto flex max-w-page flex-col gap-[19px] pb-12 pt-10 md:gap-[27px] md:pb-[76px] md:pt-16">
          <p className="font-mono text-[12px] font-medium uppercase leading-[17px] tracking-[0.05em] text-[#dbb97b]">
            Gameplay study
          </p>
          <h2 className="font-display text-[30px] font-bold leading-[38px] md:text-[50px] md:leading-[62px]">
            Nightmare to harmony
          </h2>
          <p className="max-w-[890px] text-[17px] leading-[23px] text-[#cfc5b6] md:text-[20px] md:leading-[27px]">
            Select a stage to see how the auditorium changes as Harmony and
            Melody piece the score back together.
          </p>
          <HarmonyViewer />
          <div className="grid gap-6 md:grid-cols-3 md:gap-7">
            {beats.map((b) => (
              <div
                key={b.label}
                className="flex flex-col gap-[7px] border-t border-[#877456] pt-[7px]"
              >
                <p className="font-mono text-[12px] font-medium uppercase leading-[17px] tracking-[0.05em] text-[#dbb97b]">
                  {b.label}
                </p>
                <h3 className="font-serif-display text-[25px] font-medium leading-[34px] md:text-[33px] md:leading-[45px]">
                  {b.title}
                </h3>
                <p className="text-[16px] leading-[22px] text-[#cfc5b6] md:text-[17px] md:leading-[23px]">
                  {b.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Art direction */}
      <Section
        className="py-12 md:py-20"
        innerClassName="flex flex-col gap-6 md:gap-8"
        tone="stone"
      >
        <p className="t-label text-ultraviolet">03 — Art direction</p>
        <h2 className="t-headline">A room for every instrument.</h2>
        <p className="t-body-l max-w-[870px]">
          We call the art direction Gothic Whimsey. Heavy ink outlines keep the
          performers readable against velvet curtains, old brass, and deep
          shadows. Each room gives its instrument a different way to conduct the
          duet.
        </p>
        <div className="grid gap-8 md:grid-cols-2">
          {encounters.map((e) => (
            <article key={e.title} className="flex flex-col gap-3">
              <Picture
                className="aspect-[16/9] rounded-[14px]"
                img={e.img}
                sizes="(min-width: 1440px) 624px, (min-width: 768px) 50vw, 100vw"
              />
              <p className="t-label whitespace-pre-wrap text-[11px] text-ultraviolet md:text-[13px]">
                {e.label}
              </p>
              <h3 className="t-title text-[22px] md:text-[28px]">{e.title}</h3>
              <p className="t-body">{e.body}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Production credit */}
      <Section className="py-8 md:py-[42px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <p className="t-label text-[11px] text-lilac md:text-[13px]">
              Production
            </p>
            <p className="t-subhead">Produced by 80/20 VISION LLC.</p>
            <p className="t-body whitespace-pre-wrap">
              {
                "In pre-production  ·  Game concept, visual identity, character and encounter studies"
              }
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={`/work/${next.slug}`} variant="outline">
              Next: {next.title} →
            </Button>
            <Button href="/contact">Start a project ↗</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
