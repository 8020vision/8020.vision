"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * "Product turntable / 24 seconds — continuous alternating swivel" (Figma 2318:2714).
 *
 * A CSS 3D phone: nine stacked edge layers between a back plate and the front glass.
 * The body swivels rotateY -18° → 22° → -18° (4s per sweep, ease-in-out, rotateX -4°,
 * perspective 1250px). The front face and caption swap product at each turnaround:
 * Music Notes Trainer, Camelot Trainer, MasterCal, repeated. The swing never exceeds
 * 22°, so the back of the phone never shows.
 *
 * Everything is sized in em against a 680 × 600 design box, so the stage scales with
 * its container (via container query units). Animations pause off screen or in a
 * hidden tab, and reduced motion shows a still Music Notes Trainer.
 */

const products = [
  {
    name: "Music Notes Trainer",
    src: "/products/phone-mnt.webp",
    alt: "Music Notes Trainer on iPhone: a treble clef flashcard asking you to name the note",
  },
  {
    name: "Camelot Trainer",
    src: "/products/phone-ct.webp",
    alt: "Camelot Trainer on iPhone: the Camelot wheel with 8A, A minor, selected",
  },
  {
    name: "MasterCal",
    src: "/products/phone-mc.webp",
    alt: "MasterCal on iPhone: Explore LA, a venue map above this week's events",
  },
];

const edge: [number, string][] = [
  [-8, "#afbbc6"],
  [-6, "#434a55"],
  [-4, "#67727e"],
  [-2, "#434a55"],
  [0, "#67727e"],
  [2, "#434a55"],
  [4, "#67727e"],
  [6, "#434a55"],
  [8, "#afbbc6"],
];

export function PhoneTurntable({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = root.current;

    if (!el) return;
    let visible = true;
    const update = () => setPaused(!visible || document.hidden);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    io.observe(el);
    document.addEventListener("visibilitychange", update);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div
      ref={root}
      aria-label="Our products on iPhone, in turn: Music Notes Trainer, Camelot Trainer and MasterCal"
      className={className}
      role="img"
      style={{ containerType: "inline-size" }}
    >
      <div
        className="turntable relative aspect-[680/600] w-full"
        data-paused={paused}
        style={{ fontSize: "calc(100cqw / 680)" }}
      >
        <div className="absolute inset-0" style={{ perspective: "1250em" }}>
          <div
            className="turntable-body absolute"
            style={{
              left: "228em",
              top: "50.5em",
              width: "224em",
              height: "458em",
              transformStyle: "preserve-3d",
            }}
          >
            {/* Back plate */}
            <div
              className="absolute inset-0 bg-[#2a2f37]"
              style={{
                borderRadius: "36em",
                transform: "translateZ(-8.5em) rotateY(180deg)",
                backfaceVisibility: "hidden",
              }}
            />
            {/* Edge: stacked layers give the frame its thickness */}
            {edge.map(([z, color]) => (
              <div
                key={z}
                className="absolute inset-0"
                style={{
                  borderRadius: "36em",
                  background: color,
                  transform: `translateZ(${z}em)`,
                }}
              />
            ))}
            {/* Front glass */}
            <div
              className="absolute inset-0 bg-[#0c0e12]"
              style={{ borderRadius: "36em", transform: "translateZ(8.7em)" }}
            />
            {/* Product faces */}
            {products.map((p, i) => (
              <div
                key={p.name}
                className="turntable-face absolute inset-0 overflow-hidden"
                data-i={i}
                style={{
                  borderRadius: "36em",
                  transform: "translateZ(8.8em)",
                  backfaceVisibility: "hidden",
                }}
              >
                <Image
                  alt=""
                  className="size-full"
                  height={1680}
                  priority={i === 0}
                  sizes="(min-width: 1024px) 224px, 140px"
                  src={p.src}
                  width={822}
                />
              </div>
            ))}
          </div>
        </div>
        {/* Caption, in sync with the face */}
        <div
          aria-hidden
          className="absolute inset-x-0"
          style={{ top: "548em" }}
        >
          {products.map((p, i) => (
            <p
              key={p.name}
              className="turntable-face absolute inset-x-0 text-center font-mono text-[11px] uppercase leading-4 text-[#f1eff2] md:text-[13px]"
              data-i={i}
            >
              {p.name}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
