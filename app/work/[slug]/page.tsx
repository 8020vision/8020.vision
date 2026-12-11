import type { Metadata } from "next";

import { notFound } from "next/navigation";

import { AppCaseStudy, appStudies } from "@/components/case-studies/app-study";
import { MasterCalCaseStudy } from "@/components/case-studies/mastercal";
import { type OgImage, pageMetadata } from "@/lib/metadata";
import { projects } from "@/lib/site";

/**
 * Public case studies only. Private work (Atonal, see lib/private.ts) is not generated,
 * so /work/atonal returns 404. Its component and assets are kept in the repo for later.
 */
const caseStudies = projects.filter((p) => p.hasCaseStudy);

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = caseStudies.find((p) => p.slug === params.slug);

  if (!project) return {};

  return pageMetadata({
    title: project.title,
    description:
      project.caseStudy?.brief ??
      appStudies[project.slug]?.description[0] ??
      project.line,
    path: `/work/${project.slug}`,
    og: project.slug as OgImage,
  });
}

export default function CaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = caseStudies.find((p) => p.slug === params.slug);

  if (!project) notFound();

  if (project.slug in appStudies) {
    return <AppCaseStudy project={project} />;
  }

  if (project.slug === "mastercal" && project.caseStudy) {
    return <MasterCalCaseStudy project={project} />;
  }

  notFound();
}
