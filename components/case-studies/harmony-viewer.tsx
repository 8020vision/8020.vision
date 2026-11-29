"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";

/**
 * "The Crooked Maestro / Five-state viewer" from the Atonal Figma page.
 * One full-color image; a slider drains or restores its color with CSS filters,
 * from black & white (0) to full harmony (100). The five stage buttons snap to
 * fixed points on the same scale.
 */

const image = {
  src: "/work/atonal/auditorium-harmony.webp",
  alt: "The piano auditorium where Harmony faces the Crooked Maestro, a grinning grand piano",
};

const stages = [
  { name: "Black & white", line: "Nightmare", value: 0 },
  { name: "Soft gray", line: "Shadows soften", value: 25 },
  { name: "Washed color", line: "Color returns", value: 50 },
  { name: "Pastel", line: "The score fills in", value: 75 },
  { name: "Full harmony", line: "The instrument is free", value: 100 },
];

/** 0 = black & white, 100 = full color, with a little extra contrast at the nightmare end. */
function filterFor(value: number) {
  // Eased so color creeps back in slowly at first, as in the Figma stages.
  const t = (value / 100) ** 2;
  const gray = 1 - t;
  const contrast = 1.12 - 0.12 * t;

  return `grayscale(${gray.toFixed(3)}) contrast(${contrast.toFixed(3)})`;
}

function nearestStage(value: number) {
  return stages.reduce((best, s) =>
    Math.abs(s.value - value) < Math.abs(best.value - value) ? s : best,
  );
}

export function HarmonyViewer() {
  const [value, setValue] = useState(0);
  const active = nearestStage(value);

  return (
    <div className="flex w-full flex-col bg-[#252a2a] text-[#f1e6cd]">
      <div className="flex items-center justify-between px-3 py-3 md:px-[22px] md:py-[14px]">
        <p className="font-mono text-[12px] font-medium uppercase leading-[17px] tracking-[0.05em] text-[#dbb97b]">
          Inside the mansion
        </p>
        <p className="text-[13px] leading-[18px] md:text-[16px] md:leading-[22px]">
          Grand Piano
        </p>
      </div>

      <div className="relative aspect-[342/195] w-full overflow-hidden md:aspect-[1280/465]">
        <Image
          fill
          alt={image.alt}
          className="object-cover"
          sizes="(min-width: 1440px) 1280px, 100vw"
          src={image.src}
          style={{ filter: filterFor(value) }}
        />
        <div className="absolute inset-x-0 bottom-0 flex h-[38px] items-center bg-[rgba(17,21,21,0.77)] px-3 md:h-[59px] md:px-[22px]">
          <p className="font-serif-display text-[21px] font-medium leading-[29px] md:text-[34px] md:leading-[46px]">
            The Crooked Maestro
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-[9px] px-3 pb-3 pt-[13px] md:gap-3 md:px-[22px] md:py-5">
        <label
          className="font-serif-display text-[23px] font-medium leading-[32px] md:text-[30px] md:leading-[41px]"
          htmlFor="harmony-slider"
        >
          Restore the harmony
        </label>
        <input
          aria-valuetext={`${active.name}, ${value}% color`}
          className="harmony-range w-full"
          id="harmony-slider"
          max={100}
          min={0}
          step={1}
          style={{ "--fill": `${value}%` } as React.CSSProperties}
          type="range"
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
        />
        <div className="flex flex-col md:flex-row md:gap-3">
          {stages.map((s) => {
            const isActive = s === active;

            return (
              <button
                key={s.name}
                aria-pressed={isActive}
                className={clsx(
                  "flex items-center gap-[13px] border p-2 text-left transition-colors md:flex-1 md:flex-col md:items-start md:gap-[6px]",
                  isActive
                    ? "border-[#dbb97b] bg-[#3b3730]"
                    : "border-transparent hover:bg-[#2f3434]",
                )}
                type="button"
                onClick={() => setValue(s.value)}
              >
                <span className="relative block h-[47px] w-[91px] shrink-0 overflow-hidden md:h-20 md:w-full">
                  <Image
                    fill
                    alt=""
                    className="object-cover"
                    sizes="(min-width: 768px) 222px, 91px"
                    src={image.src}
                    style={{ filter: filterFor(s.value) }}
                  />
                </span>
                <span className="flex flex-col gap-px md:gap-[6px]">
                  <span
                    className={clsx(
                      "text-[13px] font-medium leading-[18px] md:text-[15px] md:leading-[21px]",
                      isActive && "text-[#dbb97b]",
                    )}
                  >
                    {s.name}
                  </span>
                  <span className="font-serif-display text-[15px] font-medium leading-[21px] md:text-[18px] md:leading-[25px]">
                    {s.line}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
