import Image from "next/image";

import { Button } from "@/components/button";
import { PhoneTurntable } from "@/components/phone-turntable";
import { ProductCard } from "@/components/product-card";
import { ClosingCta, Eyebrow, Section } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";
import { projects } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/",
  og: "home",
  description:
    "Less noise. More signal. 80/20 VISION is an independent design and software studio. We design and build thoughtful digital products for people who want to do things better.",
});

export default function Home() {
  return (
    <>
      {/* 01 / Hero */}
      <section className="relative isolate overflow-hidden bg-obsidian">
        <div aria-hidden className="absolute inset-0 -z-10 hidden lg:block">
          <Image
            fill
            priority
            alt=""
            className="object-cover"
            sizes="100vw"
            src="/art/home-desktop.webp"
          />
        </div>
        <div className="mx-auto max-w-page lg:relative lg:h-[710px]">
          <div className="section-x flex flex-col gap-4 pt-[46px] lg:gap-[22px] lg:pt-[102px]">
            <p className="t-label text-[#b694d7]">
              Independent design &amp; software studio
            </p>
            <h1 className="text-gradient w-fit pb-1 text-[52px] font-semibold leading-[55px] tracking-[-2.6px] md:text-[80px] md:leading-[78px] md:tracking-[-4px] xl:text-[106px] xl:leading-[102px] xl:tracking-[-5.3px]">
              Less noise.
              <br />
              More signal.
            </h1>
            <p className="max-w-[510px] text-[18px] leading-[26px] text-muted lg:text-[22px] lg:leading-[32px]">
              <span className="md:hidden">
                Thoughtful digital products for people who want to do things
                better.
              </span>
              <span className="hidden md:inline">
                We design and build thoughtful digital products for people who
                want to do things better.
              </span>
            </p>
            <div className="flex flex-wrap gap-3 pt-1 lg:pt-[2px]">
              <Button arrow className="w-[213px] lg:w-[218px]" href="/work">
                Explore our work
              </Button>
              <Button
                className="hidden w-[174px] md:inline-flex"
                href="/about"
                variant="secondary"
              >
                About the studio
              </Button>
            </div>
          </div>

          {/* Desktop turntable */}
          <PhoneTurntable className="absolute right-[max(0px,calc(50%-691px))] top-[28px] hidden w-[min(680px,56vw)] lg:block" />

          {/* Mobile and tablet: turntable over the mobile crop of the Obsidian Lens */}
          <div className="relative mt-6 h-[450px] overflow-hidden md:h-[560px] lg:hidden">
            <Image
              fill
              alt=""
              className="object-cover object-top"
              sizes="100vw"
              src="/art/home-mobile.webp"
            />
            <div className="absolute inset-x-0 top-0 h-[105px] bg-gradient-to-b from-obsidian to-obsidian/0" />
            <PhoneTurntable className="absolute left-1/2 top-[43px] w-[401px] max-w-[110vw] -translate-x-1/2 md:w-[560px]" />
          </div>

          <div className="section-x absolute inset-x-0 top-[688px] hidden lg:block">
            <div className="h-px bg-line" />
          </div>
        </div>
      </section>

      {/* 02 / Products */}
      <Section
        className="pt-[100px] lg:pt-[160px]"
        innerClassName="flex flex-col"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col">
            <Eyebrow className="text-[#b694d7]">The product collection</Eyebrow>
            <h2 className="mt-[14px] text-[40px] font-semibold leading-[43px] tracking-[-1.2px] md:mt-[11px] md:text-[49px] md:leading-[54px] md:tracking-[-1.47px]">
              Built to make <br className="md:hidden" />
              things click.
            </h2>
            <p className="mt-3 text-[16px] leading-[23px] text-muted md:text-[18px] md:leading-[22px]">
              Focused tools. Distinct identities. One standard of craft.
            </p>
          </div>
          <Button
            arrow
            className="hidden md:inline-flex"
            href="/work"
            variant="link"
          >
            See all work
          </Button>
        </div>
        <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-6 lg:mt-[41px]">
          {projects.map((p) => (
            <ProductCard key={p.slug} cta="Explore product" project={p} />
          ))}
        </div>
      </Section>

      {/* 03 / The idea */}
      <Section
        className="pt-[100px] lg:pt-[160px]"
        innerClassName="flex flex-col gap-8 lg:gap-[42px]"
      >
        <div className="relative aspect-[350/150] overflow-hidden rounded-lg md:aspect-[1312/500]">
          <Image
            fill
            alt="Light refracting through an obsidian lens around a circular iris"
            className="object-cover"
            sizes="(min-width: 1440px) 1312px, 100vw"
            src="/art/prism.webp"
          />
        </div>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-4 lg:gap-5">
            <Eyebrow className="text-[#b694d7]">03 — The idea</Eyebrow>
            <h2 className="text-[40px] font-semibold leading-[44px] tracking-[-1.6px] md:text-[72px] md:leading-[76px] md:tracking-[-2.88px]">
              See the 20%.
            </h2>
          </div>
          <p className="max-w-[515px] text-[16px] leading-[25px] text-soft md:text-[19px] md:leading-[29px]">
            Roughly 80% of results come from 20% of the effort. It is called the
            Pareto principle, and it is the whole studio. In a product, it is
            the one feature that matters. In a brand, the one idea. In a night,
            the one sound. We find it first, then put everything into it.
          </p>
        </div>
      </Section>

      {/* 04 / The studio */}
      <Section className="pb-[100px] pt-[100px] lg:pb-[144px] lg:pt-[135px]">
        <div className="grid overflow-hidden rounded-lg border border-[#292730] bg-[linear-gradient(90deg,#101014_0%,#151419_55%,#211e23_100%)] p-5 md:p-0 lg:min-h-[466px] lg:grid-cols-[569px_1fr]">
          <div className="relative h-[250px] overflow-hidden rounded-md md:h-[360px] md:rounded-none lg:h-auto">
            <Image
              fill
              alt="A precision micrometer in low light"
              className="object-cover"
              sizes="(min-width: 1024px) 569px, 100vw"
              src="/art/micrometer.webp"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,11,16,0.53)_0%,rgba(12,11,16,0.27)_45%,rgba(12,11,16,0.17)_100%)]" />
          </div>
          <div className="flex flex-col pt-8 md:p-10 lg:py-12 lg:pl-[61px] lg:pr-12">
            <Eyebrow>The 80/20 principle</Eyebrow>
            <h2 className="mt-4 text-[34px] font-semibold leading-[38px] tracking-[-1.2px] md:text-[52px] md:leading-[56px] md:tracking-[-1.56px]">
              Focus is a <br className="hidden md:block" />
              creative advantage.
            </h2>
            <p className="mt-5 max-w-[610px] text-[16px] leading-[25px] text-[#b7b6bf] md:mt-[31px] md:text-[19px] md:leading-[28px]">
              We find the small set of decisions that makes the biggest
              difference. Then we put our energy into making those decisions
              exceptional.
            </p>
            <p className="mt-6 text-[15px] font-medium leading-[20px] text-[#f1eff2] md:mt-[33px] md:text-[16px]">
              <span className="whitespace-nowrap">01&nbsp; Design</span>
              <span aria-hidden className="mx-3 text-dim md:mx-5">
                /
              </span>
              <span className="whitespace-nowrap">02&nbsp; Software</span>
              <span aria-hidden className="mx-3 text-dim md:mx-5">
                /
              </span>
              <span className="whitespace-nowrap">03&nbsp; Events</span>
            </p>
            <Button
              arrow
              className="mt-8 self-start md:mt-[42px]"
              href="/about"
              variant="link"
            >
              Get to know us
            </Button>
          </div>
        </div>
      </Section>

      <ClosingCta />
    </>
  );
}
