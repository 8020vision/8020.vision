import { Suspense } from "react";
import Image from "next/image";

import { ContactForm } from "@/components/contact-form";
import { Eyebrow } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Start a project",
  description:
    "Tell us what you are working on. A few sentences is plenty. We typically reply within one business day.",
  path: "/contact",
  og: "start-a-project",
});

export default function ContactPage() {
  return (
    <section className="relative isolate overflow-hidden bg-obsidian">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          fill
          priority
          alt=""
          className="object-cover object-right"
          sizes="100vw"
          src="/art/home-desktop.webp"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,11,15,0.93)_0%,rgba(10,11,15,0.86)_55%,rgba(10,11,15,0.67)_100%)]" />
      </div>
      <div className="section-x mx-auto grid max-w-page gap-10 pb-20 pt-12 md:pb-[96px] md:pt-[90px] lg:grid-cols-[1fr_696px] lg:gap-x-[40px]">
        <div className="flex flex-col lg:pt-[1px]">
          <Eyebrow>Contact / Start a project</Eyebrow>
          <h1 className="text-gradient mt-5 w-fit pb-2 text-[56px] font-semibold leading-[58px] tracking-[-2.2px] md:text-[88px] md:leading-[91px] md:tracking-[-3.52px]">
            Start a <br />
            project.
          </h1>
          <p className="mt-6 max-w-[490px] text-[17px] leading-[26px] text-muted md:mt-[42px] md:text-[22px] md:leading-[32px]">
            Tell us what you are working on. A few sentences is plenty. We
            typically reply within one business day.
          </p>
        </div>
        <Suspense>
          <ContactForm />
        </Suspense>
      </div>
    </section>
  );
}
