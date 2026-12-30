import Link from "next/link";
import { notFound } from "next/navigation";
import FAQ from "@/components/FAQ";
import Breadcrumbs from "@/components/Breadcrumbs";
import { PageData, StructuredData } from "@/components/StructuredData";
import ServiceGrid from "@/components/ServiceGrid";
import { getService, visibleServices } from "@/data/services";
import { serviceSearch } from "@/data/service-search";
import { business } from "@/data/business";
import { businessId, serviceCity, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => visibleServices().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    ...pageMetadata(serviceSearch[service.slug]?.title ?? service.name,
      `${service.shortDescription} Get a free quote from our Miramar team.`, `/services/${service.slug}`),
    ...(service.draft ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const search = serviceSearch[service.slug];
  const related = visibleServices().filter(item => item.slug !== service.slug && !item.draft);
  const recommendations = [...related.filter(item => item.category === service.category), ...related.filter(item => item.category !== service.category)].slice(0, 3);
  return <div className="moving-pages">
      <PageData metadata={await generateMetadata({ params })} />
    <section className="fl-hero">
      <div className="reference-wrap">
        <Breadcrumbs items={[{ name: "Moving services", path: "/services" }, { name: service.name, path: `/services/${service.slug}` }]} structured={!service.draft} />
        {!service.draft && <StructuredData data={{ "@context": "https://schema.org", "@type": "Service", "@id": `${business.url}/services/${service.slug}#service`, url: `${business.url}/services/${service.slug}`, serviceType: service.name, name: service.name, description: service.shortDescription, provider: { "@id": businessId }, areaServed: [serviceCity, { "@type": "State", name: "Florida" }] }} />}
        <div className="fl-hero-copy">
          <p className="fl-kicker">{service.draft ? "Draft for review · service not yet confirmed" : "Serving Fort Lauderdale"}</p>
          <h1>{service.name}</h1>
          <p>{service.shortDescription}</p>
          {service.draft ? <Link href="/services" className="reference-button">Browse moving services</Link> : <Link href="/estimate" className="reference-button">Get a free quote</Link>}
        </div>
      </div>
    </section>
    <section className="reference-section"><div className="reference-wrap fl-content-pair service-plan">
      <div><p className="fl-kicker">Scope</p><h2><strong>{service.draft ? "What to confirm" : "What’s included"}</strong></h2><ul className="fl-checklist">{service.included.map(item => <li key={item}>{item}</li>)}</ul></div>
      <div><p className="fl-kicker">Move plan</p><h2><strong>How it works</strong></h2><ol className="fl-steps"><li>{service.first}</li><li>{service.next}</li></ol></div>
    </div></section>
    <section className="reference-section fl-tinted"><div className="reference-wrap fl-content-pair service-advice">
      <div><p className="fl-kicker">Local know-how</p><h2><strong>Moving in Florida</strong></h2><p>{search?.advice ?? service.florida}</p><Link href="/areas-served/fort-lauderdale" className="fl-text-link">Fort Lauderdale moving guide</Link></div>
      <div><p className="fl-kicker">Before moving day</p><h2><strong>{service.draft ? "Plan your options" : "Why work with Freedom Movers?"}</strong></h2><p>{service.draft ? "Use these questions to decide what to confirm before making arrangements." : "Our family-owned team is based in Miramar. Share the details up front so we can discuss the inventory, access and timing in one move plan."}</p><Link href="/resources/moving-checklist" className="fl-text-link">Use the Florida moving checklist</Link></div>
    </div></section>
    <section className="reference-section"><div className="reference-wrap">
      <h2><strong>Frequently asked questions</strong></h2><FAQ items={[{ question: service.question, answer: service.answer }, { question: "What should I include in my quote request?", answer: "Send both Florida addresses, your preferred date and a short inventory. Include stairs, elevator windows, long carries or unusually heavy items." }]} />
    </div></section>
    <section className="reference-section fl-tinted"><div className="reference-wrap"><h2><strong>Related services</strong></h2><ServiceGrid items={recommendations} /></div></section>
    <section className="reference-section reference-center fl-closing"><div className="reference-wrap">
      <h2><strong>Tell us about your Florida move.</strong></h2><p>Share both addresses and timing so we can review what your move needs.</p><Link className="reference-button reference-button-outline" href="/estimate">Get a free quote</Link>
    </div></section>
  </div>;
}
