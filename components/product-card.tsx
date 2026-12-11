import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

import { Arrow } from "@/components/brand";
import { type Project } from "@/lib/site";

/** Lowercase Unbounded Medium wordmark: MasterCal keeps its own logo typography. */
export function MasterCalWordmark({ className }: { className?: string }) {
  return (
    <span
      className={clsx(
        "font-unbounded font-medium lowercase leading-none tracking-[-0.04em]",
        className,
      )}
    >
      mastercal
    </span>
  );
}

function AppIcon({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <Image
      alt=""
      className={clsx("size-11 shrink-0 rounded-[9.9px]", className)}
      height={88}
      src={project.icon}
      width={88}
    />
  );
}

function Heading({
  project,
  size,
}: {
  project: Project;
  size: "card" | "wide";
}) {
  const isMc = project.slug === "mastercal";

  return (
    <div className="flex items-center gap-[14px]">
      <AppIcon project={project} />
      <div className="flex min-w-0 flex-col gap-[3px]">
        <p
          className={clsx(
            "text-[11px] uppercase leading-[14px] text-dim",
            isMc ? "font-mono tracking-[0.04em]" : "font-medium",
          )}
        >
          {project.category}
        </p>
        <h3 className="text-[20px] font-semibold leading-[25px] text-fg md:text-[24px] md:leading-[30px]">
          {isMc ? (
            <>
              <span className="sr-only">MasterCal</span>
              <MasterCalWordmark
                className={clsx(
                  "block",
                  size === "wide"
                    ? "text-[25px]"
                    : "text-[22px] md:text-[25px]",
                )}
              />
            </>
          ) : (
            project.title
          )}
        </h3>
      </div>
    </div>
  );
}

/**
 * "Product card" (644 × 567 desktop, 350 × 446 mobile): icon, category, name, one line,
 * the real product UI and a text link. The whole card is the link.
 */
export function ProductCard({
  project,
  cta,
  ctaTone = "lavender",
  priority,
  className,
}: {
  project: Project;
  cta: string;
  ctaTone?: "lavender" | "orange";
  priority?: boolean;
  className?: string;
}) {
  return (
    <Link
      className={clsx(
        "group flex flex-col rounded-[4px] border border-line bg-card p-[19px] transition-colors duration-200 hover:border-[#3a3e4a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender md:p-[27px]",
        className,
      )}
      href={`/work/${project.slug}`}
    >
      <Heading project={project} size="card" />
      <p className="mt-[18px] text-[15px] leading-[18px] text-muted md:mt-[14px] md:text-[17px] md:leading-[21px]">
        {project.tagline}
      </p>
      {project.image && (
        <div className="relative mt-6 aspect-[310/254] overflow-hidden rounded-[15px] md:mt-[22px] md:aspect-[588/367]">
          <Image
            fill
            alt={project.image.alt}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015] motion-reduce:transition-none"
            priority={priority}
            sizes="(min-width: 1440px) 588px, (min-width: 1024px) 41vw, (min-width: 768px) 80vw, 100vw"
            src={project.image.src}
          />
        </div>
      )}
      <p
        className={clsx(
          "mt-6 inline-flex items-center gap-[6px] text-[15px] font-medium leading-[18px] md:mt-[25px]",
          ctaTone === "orange" ? "text-cta" : "text-[#b694d7]",
        )}
      >
        {cta} <Arrow />
      </p>
    </Link>
  );
}

/** Work page: full-width MasterCal case study card (1312 × 458) with the product preview on the right. */
export function WideProductCard({
  project,
  headline,
}: {
  project: Project;
  headline: React.ReactNode;
}) {
  return (
    <Link
      className="group grid overflow-hidden rounded-[4px] border border-line bg-card p-[19px] transition-colors duration-200 hover:border-[#3a3e4a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender md:p-[27px] lg:grid-cols-[1fr_644px] lg:gap-6"
      href={`/work/${project.slug}`}
    >
      <div className="flex flex-col lg:pt-8">
        <Heading project={project} size="wide" />
        <p className="mt-6 text-[32px] font-semibold leading-[36px] tracking-[-0.03em] text-fg md:text-[49px] md:leading-[49px] md:tracking-[-1.47px] lg:mt-[44px]">
          {headline}
        </p>
        <p className="mt-6 inline-flex items-center gap-[6px] text-[15px] font-medium leading-[18px] text-cta lg:mt-auto lg:pb-[66px]">
          View case study <Arrow />
        </p>
      </div>
      <div className="relative aspect-[644/402] overflow-hidden rounded-[16px]">
        <Image
          fill
          alt="MasterCal Explore view: the LA venue map above a week of events"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015] motion-reduce:transition-none"
          sizes="(min-width: 1024px) 644px, 100vw"
          src="/products/mc-wide.webp"
        />
      </div>
    </Link>
  );
}
