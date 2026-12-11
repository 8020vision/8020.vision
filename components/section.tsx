import Image from "next/image";
import clsx from "clsx";

import { Button } from "@/components/button";

type Tone = "obsidian" | "card" | "bone" | "stone" | "ultraviolet";

const tones: Record<Tone, string> = {
  obsidian: "bg-obsidian text-fg",
  card: "bg-card text-fg",
  // Legacy light tones now render on the dark card surface.
  bone: "bg-card text-fg",
  stone: "bg-card text-fg",
  ultraviolet: "bg-card text-fg",
};

/** Full-bleed band with the 1440px content column and 64 / 40 / 20px gutters. */
export function Section({
  tone = "obsidian",
  className,
  innerClassName,
  children,
  id,
  ...rest
}: {
  tone?: Tone;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
  id?: string;
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <section className={clsx(tones[tone], className)} id={id} {...rest}>
      <div className={clsx("section-x mx-auto max-w-page", innerClassName)}>
        {children}
      </div>
    </section>
  );
}

/** 12px Geist Mono eyebrow in lavender. */
export function Eyebrow({
  children,
  className,
  as: Tag = "p",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "p" | "h2" | "span";
}) {
  return (
    <Tag className={clsx("t-label text-lavender", className)}>{children}</Tag>
  );
}

/** Eyebrow label + headline used at the top of most sections. */
export function SectionHeader({
  label,
  title,
  labelClassName,
  className,
  children,
}: {
  label: string;
  title: React.ReactNode;
  labelClassName?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={clsx(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className="flex flex-col gap-3">
        <Eyebrow className={labelClassName}>{label}</Eyebrow>
        <h2 className="t-headline max-w-[860px]">{title}</h2>
      </div>
      {children}
    </div>
  );
}

type Art = { desktop: string; mobile: string; alt?: string; position?: string };

/**
 * Page introduction with full-bleed artwork and a left "Reading contrast" gradient
 * (Work: Glass Slabs, Services: Linked Rings, About: Focal Aperture).
 */
export function ArtHero({
  label,
  title,
  intro,
  art,
  overlay = "linear-gradient(90deg,#0a0b0f 0%,rgba(10,11,15,0.88) 48%,rgba(10,11,15,0.12) 100%)",
  className,
  children,
}: {
  label: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  art: Art;
  overlay?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <section
      className={clsx(
        "relative isolate overflow-hidden bg-obsidian",
        className,
      )}
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          fill
          priority
          alt=""
          className="object-cover md:hidden"
          sizes="100vw"
          src={art.mobile}
          style={{ objectPosition: "center top" }}
        />
        <Image
          fill
          priority
          alt=""
          className="hidden object-cover md:block"
          sizes="100vw"
          src={art.desktop}
          style={{ objectPosition: art.position ?? "right center" }}
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{ background: overlay }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-obsidian/10 to-obsidian/70 md:hidden" />
      </div>
      <div className="section-x mx-auto flex min-h-[416px] max-w-page flex-col gap-4 pb-16 pt-12 md:min-h-[520px] md:gap-0 md:pb-24 md:pt-[106px] lg:min-h-[576px]">
        <Eyebrow>{label}</Eyebrow>
        <h1 className="t-hero max-w-[1030px] md:mt-[25px] lg:leading-[87px] lg:tracking-[-2.52px]">
          {title}
        </h1>
        <div className="t-body-l max-w-[690px] text-[16px] leading-[25px] md:mt-8 md:text-[22px] md:leading-[32px]">
          {intro}
        </div>
        {children}
      </div>
    </section>
  );
}

/** Legacy simple page hero (kept for pages without artwork). */
export function PageHero({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <Section innerClassName="flex flex-col gap-5 pb-[72px] pt-16 md:gap-7 md:pb-[112px] md:pt-[106px]">
      <Eyebrow>{label}</Eyebrow>
      <h1 className="t-hero max-w-[1100px]">{title}</h1>
      <p className="t-body-l max-w-[690px]">{intro}</p>
      {children}
    </Section>
  );
}

/**
 * "05 / Start a project": the shared closing call to action.
 * Gradient headline on the left, short note and the orange button on the right.
 */
export function ClosingCta({
  label = "too focused for the noise",
  title = "Have something worth focusing on?",
  body = "Tell us what you are building. We will tell you what we think matters most, usually in the first call.",
  action = { label: "Start a project", href: "/contact" },
}: {
  label?: string;
  title?: string;
  body?: string;
  action?: { label: string; href: string };
}) {
  return (
    <Section
      className="py-[72px] md:py-[88px]"
      innerClassName="grid gap-6 lg:grid-cols-[1fr_443px] lg:gap-x-[93px]"
      tone="card"
    >
      <div className="flex flex-col gap-6 lg:gap-7">
        <Eyebrow className="text-[#b694d7]">{label}</Eyebrow>
        <h2 className="text-gradient max-w-[710px] pb-1 text-[42px] font-semibold leading-[46px] tracking-[-0.03em] md:text-[56px] md:leading-[60px] lg:text-[68px] lg:leading-[71px] lg:tracking-[-2.72px]">
          {title}
        </h2>
      </div>
      <div className="flex flex-col items-start gap-6 lg:mt-[42px] lg:gap-[60px]">
        <p className="text-[17px] leading-[26px] text-soft md:text-[21px] md:leading-[32px]">
          {body}
        </p>
        <Button arrow href={action.href}>
          {action.label}
        </Button>
      </div>
    </Section>
  );
}

/** Grey placeholder block used wherever content is still to come. */
export function Placeholder({
  label,
  className,
}: {
  label: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={clsx(
        "flex items-center justify-center overflow-hidden border border-line bg-card text-dim",
        className,
      )}
    >
      <p className="t-label">{label}</p>
    </div>
  );
}

/** Call-to-action band ("For venues", "Booking"). */
export function CtaBand({
  label,
  title,
  body,
  action,
}: {
  label: string;
  title: string;
  body: string;
  action: React.ReactNode;
}) {
  return (
    <Section className="section-y" tone="card">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3 md:gap-4">
          <Eyebrow>{label}</Eyebrow>
          <h2 className="t-headline max-w-[760px]">{title}</h2>
          <p className="t-body-l max-w-[620px]">{body}</p>
        </div>
        <div className="shrink-0">{action}</div>
      </div>
    </Section>
  );
}

/** Poster or artwork tile with a name and a mono meta line (Events archive, Sound grid). */
export function MediaCard({
  label,
  title,
  meta,
  aspect,
}: {
  label: string;
  title: string;
  meta: string;
  aspect: "poster" | "square";
}) {
  return (
    <div className="flex min-w-0 flex-col gap-[10px] md:gap-[14px]">
      <Placeholder
        className={clsx(
          "w-full rounded-lg",
          aspect === "poster" ? "aspect-[305/406]" : "aspect-square",
        )}
        label={label}
      />
      <p className="t-ui">{title}</p>
      <p className="t-label text-dim">{meta}</p>
    </div>
  );
}
