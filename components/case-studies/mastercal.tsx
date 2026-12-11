import Image from "next/image";

import { Arrow } from "@/components/brand";
import { MasterCalWordmark } from "@/components/product-card";
import { Eyebrow, Section } from "@/components/section";
import { type Project } from "@/lib/site";

/** MasterCal case study (Figma "Case study / MasterCal — Desktop" and mobile). Copy lives in lib/site.ts. */
export function MasterCalCaseStudy({ project }: { project: Project }) {
  const cs = project.caseStudy!;

  return (
    <>
      {/* Introduction */}
      <Section innerClassName="flex flex-col pb-10 pt-10 md:pb-[42px] md:pt-[64px]">
        <Eyebrow className="text-[#a99cff]">
          Work / Event discovery / In development
        </Eyebrow>
        <div className="mt-6 flex flex-col gap-6 md:mt-[22px] lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <h1 className="flex items-center gap-4 md:gap-[18px] lg:mt-[14px]">
            <Image
              priority
              alt=""
              className="h-auto w-[56px] md:w-[78px]"
              height={238}
              src="/work/mastercal/mark.webp"
              width={244}
            />
            <span className="sr-only">MasterCal</span>
            <MasterCalWordmark className="text-[38px] tracking-[-1.52px] text-fg md:text-[53px] md:tracking-[-2.13px]" />
          </h1>
          <div className="flex max-w-[652px] flex-col items-start gap-6">
            <p className="text-[17px] leading-[26px] text-muted md:text-[21px] md:leading-[31px]">
              {cs.brief}
            </p>
            {cs.liveUrl && (
              <a
                className="group inline-flex h-[46px] w-[158px] items-center justify-center gap-[6px] rounded-full bg-[#a99cff] text-[15px] font-medium text-[#101014] transition-colors hover:bg-[#bbb1ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-lavender active:translate-y-px"
                href={cs.liveUrl}
                rel="noreferrer"
                target="_blank"
              >
                See it live <Arrow />
              </a>
            )}
          </div>
        </div>
      </Section>

      <Section>
        <Image
          priority
          alt={cs.cover.alt}
          className="h-auto w-full rounded-lg"
          height={cs.cover.height}
          sizes="(min-width: 1440px) 1312px, 100vw"
          src={cs.cover.src}
          width={cs.cover.width}
        />
      </Section>

      {/* The 20% */}
      <Section className="pb-16 pt-16 md:pb-[100px] md:pt-[100px]">
        <div className="flex flex-col gap-5 lg:flex-row lg:gap-0">
          <Eyebrow className="shrink-0 text-[#a99cff] lg:w-[260px]">
            The 20%
          </Eyebrow>
          <div className="flex max-w-[1000px] flex-col gap-5">
            <p className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-fg md:text-[56px] md:leading-[60px] md:tracking-[-1.68px]">
              {cs.twenty}
            </p>
            {cs.twentyAccent && (
              <p className="text-[17px] leading-[26px] text-muted md:text-[20px] md:leading-[29px]">
                {cs.twentyAccent}
              </p>
            )}
          </div>
        </div>
      </Section>

      {/* The work */}
      <Section className="pb-16 pt-16 md:pb-[100px] md:pt-[96px]" tone="card">
        <Eyebrow className="text-[#a99cff]">The work</Eyebrow>
        <h2 className="mt-4 text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[59px] md:leading-[64px] md:tracking-[-1.77px]">
          {cs.workTitle}
        </h2>
        <p className="mt-4 max-w-[810px] text-[17px] leading-[26px] text-muted md:text-[20px] md:leading-[29px]">
          {cs.workIntro}
        </p>
        <ol className="mt-12 grid gap-12 md:mt-[64px] md:grid-cols-2 md:gap-x-12 md:gap-y-[64px]">
          {cs.details.map((d, i) => (
            <li key={d.title} className="flex flex-col">
              <span className="t-label text-[#a99cff]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[36px] md:leading-[42px]">
                {d.title}
              </h3>
              <p className="mt-3 text-[16px] leading-[24px] text-muted md:text-[18px] md:leading-[27px]">
                {d.body}
              </p>
              {cs.images[i] && (
                <Image
                  alt={cs.images[i].alt}
                  className="mt-6 h-auto w-full rounded-xl"
                  height={cs.images[i].height}
                  sizes="(min-width: 1440px) 632px, (min-width: 768px) 50vw, 100vw"
                  src={cs.images[i].src}
                  width={cs.images[i].width}
                />
              )}
            </li>
          ))}
        </ol>
      </Section>

      {/* The result */}
      <Section className="pb-20 pt-16 md:pb-[120px] md:pt-[100px]">
        <Eyebrow className="text-[#a99cff]">The result</Eyebrow>
        <h2 className="mt-4 text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[62px] md:leading-[66px] md:tracking-[-1.86px]">
          {cs.resultTitle}
        </h2>
        <ul className="mt-10 grid gap-4 md:mt-[48px] md:grid-cols-3 md:gap-6">
          {cs.stats.map((st) => (
            <li
              key={st.value}
              className="flex flex-col gap-3 rounded-md border border-line p-6"
            >
              <span className="text-[44px] font-semibold leading-none tracking-[-0.03em] text-[#a99cff] md:text-[57px]">
                {st.value}
              </span>
              <span className="text-[16px] leading-[23px] text-muted md:text-[17px]">
                {st.label}
              </span>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
