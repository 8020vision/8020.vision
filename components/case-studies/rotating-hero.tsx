"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";

export type HeroFrame = { desktop: string; mobile: string };

/**
 * "Hero artwork · 3s loop" from Figma: start on the first frame, then every
 * 3 seconds dissolve into the next one over 450 ms (ease-in-out), looping back
 * to the start. The frames are stacked so the phones and store badges stay put
 * while the key or note changes. With reduced motion we hold on the first frame.
 */
export function RotatingHero({
  frames,
  label,
  mobileAspect,
  priority,
}: {
  frames: HeroFrame[];
  /** Accessible description of the whole loop. */
  label: string;
  /** Tailwind aspect class for the mobile artwork, e.g. "aspect-[342/302]". */
  mobileAspect: string;
  priority?: boolean;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reduce.matches || frames.length < 2) return;

    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % frames.length),
      3000,
    );

    return () => window.clearInterval(id);
  }, [frames.length]);

  return (
    <div
      aria-label={label}
      className={clsx(
        "relative w-full overflow-hidden md:aspect-[1280/550]",
        mobileAspect,
      )}
      role="img"
    >
      {frames.map((f, i) => (
        <picture key={f.desktop}>
          <source media="(min-width: 768px)" srcSet={f.desktop} />
          <img
            alt=""
            className={clsx(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-[450ms] ease-in-out",
              i === index ? "opacity-100" : "opacity-0",
            )}
            decoding="async"
            fetchPriority={priority && i === 0 ? "high" : undefined}
            loading={i === 0 ? "eager" : "lazy"}
            src={f.mobile}
          />
        </picture>
      ))}
    </div>
  );
}
