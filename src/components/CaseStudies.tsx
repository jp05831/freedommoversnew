import Image from "next/image";
import Link from "next/link";
import { publishedCaseStudies, type CaseStudy } from "@/data/case-studies";
import { getLocation } from "@/data/locations";
import { getService } from "@/data/services";

export function RelatedCaseStudies({ city, service }: { city?: string; service?: string }) {
  const matches = publishedCaseStudies.filter((study) => study.citySlug === city || (service && study.serviceSlugs.includes(service)));
  if (!matches.length) return null;
  return <section className="my-8">
    <h2 className="text-2xl font-bold">Recent moving projects</h2>
    <ul className="mt-3 space-y-2">
      {matches.map((study) => <li key={study.slug}><Link className="underline" href={`/moving-stories#${study.slug}`}>{study.title}</Link></li>)}
    </ul>
  </section>;
}

export function CaseStudyStory({ study }: { study: CaseStudy }) {
  const city = getLocation(study.citySlug);
  return <article id={study.slug} className="scroll-mt-24 space-y-4 rounded-xl border border-gray-200 p-6">
    <h2 className="text-2xl font-bold">{study.title}</h2>
    <p>{study.summary}</p>
    <dl className="grid gap-4 sm:grid-cols-2">
      {city && <div><dt className="font-semibold">Location</dt><dd><Link className="underline" href={`/areas-served/${city.slug}`}>{city.name}</Link>{study.neighborhood && `, ${study.neighborhood}`}</dd></div>}
      <div><dt className="font-semibold">Property size</dt><dd>{study.propertySize}</dd></div>
      <div><dt className="font-semibold">Crew</dt><dd>{study.crewSize} movers</dd></div>
      <div><dt className="font-semibold">Duration</dt><dd>{study.duration}</dd></div>
      {study.distance && <div><dt className="font-semibold">Approximate distance</dt><dd>{study.distance}</dd></div>}
      {study.approvedFinalCost && <div><dt className="font-semibold">Final cost for this job</dt><dd>{study.approvedFinalCost}</dd></div>}
    </dl>
    <h3 className="font-bold">Services provided</h3>
    <ul className="list-disc pl-5">{study.serviceSlugs.map((slug) => {
      const service = getService(slug);
      return service && <li key={slug}><Link className="underline" href={`/services/${slug}`}>{service.name}</Link></li>;
    })}</ul>
    <h3 className="font-bold">The challenge</h3><p>{study.challenge}</p>
    <h3 className="font-bold">How the move was handled</h3><p>{study.solution}</p>
    {study.photos.map((photo) => <Image key={photo.src} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} className="h-auto max-w-full rounded-lg" />)}
    {study.approvedFeedback && <blockquote className="border-l-4 pl-4">{study.approvedFeedback}</blockquote>}
  </article>;
}
