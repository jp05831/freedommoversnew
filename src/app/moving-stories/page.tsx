import { notFound } from "next/navigation";
import { CaseStudyStory } from "@/components/CaseStudies";
import { QuoteLinks } from "@/components/SeoContent";
import { publishedCaseStudies } from "@/data/case-studies";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/moving-stories", "South Florida Moving Case Studies", "Read how Freedom Movers planned and handled client-approved moving projects in South Florida.");

export default function MovingStories() {
  if (!publishedCaseStudies.length) notFound();
  return <section className="mx-auto max-w-4xl space-y-6 px-5 py-12">
    <h1 className="text-4xl font-bold">Completed moving projects</h1>
    {publishedCaseStudies.map((study) => <CaseStudyStory key={study.slug} study={study} />)}
    <QuoteLinks />
  </section>;
}
