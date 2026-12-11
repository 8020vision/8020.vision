import { ArtHero, ClosingCta, Eyebrow, Section } from "@/components/section";
import { WorkGrid } from "@/components/work-grid";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Work",
  description:
    "Our own launches and client work, each told through the decision that made it: Music Notes Trainer, Camelot Trainer and MasterCal.",
  path: "/work",
  og: "work",
});

export default function WorkPage() {
  return (
    <>
      <ArtHero
        art={{
          desktop: "/art/work-desktop.webp",
          mobile: "/art/work-mobile.webp",
        }}
        intro="Our own launches and client work, each told through the decision that made it."
        label="Work"
        title="The work."
      />
      <Section className="pb-[100px] pt-16 md:pb-[160px] md:pt-[112px]">
        <Eyebrow>Selected work / 2026</Eyebrow>
        <WorkGrid />
      </Section>
      <ClosingCta />
    </>
  );
}
