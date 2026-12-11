"use client";

import { useState } from "react";
import clsx from "clsx";

import { ProductCard, WideProductCard } from "@/components/product-card";
import {
  type Discipline,
  disciplines,
  eventListings,
  projects,
} from "@/lib/site";

/** "02 / Work portfolio": filter chips, case study cards and the secondary event listing. */
export function WorkGrid() {
  const [filter, setFilter] = useState<Discipline | "All">("All");
  const match = (d: Discipline[]) => filter === "All" || d.includes(filter);
  const cards = projects.filter((p) => match(p.disciplines));
  const pair = cards.filter((p) => p.slug !== "mastercal");
  const mastercal = cards.find((p) => p.slug === "mastercal");
  const events = eventListings.filter((e) => match(e.disciplines));

  return (
    <div className="flex flex-col">
      <div
        aria-label="Filter work"
        className="mt-[18px] flex flex-wrap gap-[10px]"
        role="group"
      >
        {(["All", ...disciplines] as const).map((d) => (
          <button
            key={d}
            aria-pressed={filter === d}
            className={clsx(
              "focus-ring h-9 rounded-[18px] px-4 text-[13px] font-medium leading-[15px] transition-colors duration-200",
              filter === d
                ? "bg-cta text-cta-ink"
                : "border border-line-2 bg-card text-muted hover:border-[#3a3e4a] hover:text-fg",
            )}
            type="button"
            onClick={() => setFilter(d)}
          >
            {d}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="sr-only">
        {cards.length + events.length}{" "}
        {cards.length + events.length === 1 ? "project" : "projects"} shown
      </p>

      <div className="mt-[26px] flex flex-col gap-12 md:gap-10">
        {pair.length > 0 && (
          <div className="grid gap-12 md:grid-cols-2 md:gap-6">
            {pair.map((p) => (
              <ProductCard
                key={p.slug}
                cta="View case study"
                ctaTone="orange"
                project={p}
              />
            ))}
          </div>
        )}
        {mastercal && (
          <>
            <ProductCard
              className="lg:hidden"
              cta="View case study"
              ctaTone="orange"
              project={mastercal}
            />
            <div className="hidden lg:block">
              <WideProductCard
                headline={
                  <>
                    Find your next <br />
                    night out.
                  </>
                }
                project={mastercal}
              />
            </div>
          </>
        )}
      </div>

      {events.length > 0 && (
        <ul className="mt-16 md:mt-[96px]">
          {events.map((e) => (
            <li
              key={e.title}
              className="grid gap-2 border-t border-line-2 pt-[21px] md:grid-cols-[1fr_496px] md:gap-x-6"
            >
              <p className="t-label text-lavender md:col-span-2">{e.label}</p>
              <h3 className="text-[24px] font-semibold leading-[32px] md:text-[28px] md:leading-[36px]">
                {e.title}
              </h3>
              <p className="text-[16px] leading-[21px] text-muted md:self-center">
                {e.meta}
              </p>
            </li>
          ))}
        </ul>
      )}

      {cards.length + events.length === 0 && (
        <p className="t-body mt-10">Nothing here yet.</p>
      )}
    </div>
  );
}
