import { PageData } from "@/components/StructuredData";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import { cityNeighborhoods, getLocation, getLocationSlugs, locations } from "@/data/locations";
import { pageMetadata } from "@/lib/seo";
import { House, Building2, BriefcaseBusiness, Route, MapPin, Check, ClipboardList, ChevronRight } from "lucide-react";

const services = [
  ["residential-moving", "Local residential moves", House],
  ["apartment-moving", "Apartment and condo moves", Building2],
  ["office-moving", "Office moves", BriefcaseBusiness],
  ["long-distance-moving", "Long distance within Florida", Route],
] as const;

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getLocationSlugs().map(slug => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const location = getLocation((await params).slug);
  if (!location) return {};
  const area = location.name.includes("Florida") ? location.name : `${location.name}, FL`;
  if (location.slug === "fort-lauderdale") {
    return pageMetadata("Fort Lauderdale Moving Guide & Condo Access",
      "Plan a Fort Lauderdale move with tips for Las Olas loading docks, beach condos, elevator reservations, parking and waterfront access.", "/areas-served/fort-lauderdale");
  }
  if (location.slug === "broward-county") {
    return pageMetadata("Movers in Broward County, FL", "Plan a Broward County move from a gated community to a coastal condo. Check access rules, compare moving services and request a free estimate.", "/areas-served/broward-county");
  }
  return pageMetadata(`Movers in ${area}`, `Moving in ${area}? ${location.aboutCommunity.split(/(?<=\.)\s/)[0]}`, `/areas-served/${location.slug}`);
}

export default async function LocationPage({ params }: Props) {
  const location = getLocation((await params).slug);
  if (!location) notFound();
  const neighborhoods = cityNeighborhoods[location.slug];
  const area = location.name.includes("Florida") ? location.name : `${location.name}, FL`;
  const fort = location.slug === "fort-lauderdale";
  const tips = fort ? [
    "Check whether the condo requires a certificate of insurance and when it’s due.",
    "Confirm downtown parking, dock hours and elevator reservations.",
    "Plan a dry loading spot for afternoon rain at Fort Lauderdale Beach.",
  ] : [
    "List both addresses, your moving date and the largest items you’re bringing.",
    "Check where the truck can park and how far the crew will carry furniture.",
    "Confirm gate access, elevator reservations and loading hours at both addresses.",
  ];
  return <div className="moving-pages">
      <PageData metadata={await generateMetadata({ params })} />
    <section className="fl-hero"><div className="reference-wrap">
      <Breadcrumbs items={[{ name: "Florida service areas", path: "/areas-served" }, { name: location.name, path: `/areas-served/${location.slug}` }]} />
      <div className="fl-hero-copy">
        <p className="fl-kicker">Florida moving services</p>
        <h1>{fort ? <>Moving in <span>Fort Lauderdale, FL</span></> : <>Movers in <span>{area}</span></>}</h1>
        {fort ? <p>Our <Link href="/">Miramar-based movers</Link> help Fort Lauderdale residents and businesses move. Check building access, parking and elevator times before you choose a date.</p> :
        <p>Moving your home or business in {location.name}? Our family-owned team in Miramar can help with packing, furniture assembly and moves across Florida.</p>}
        <Link className="reference-button" href="/estimate">Get a free quote</Link>
      </div>
    </div></section>
    <section className="reference-section"><div className="reference-wrap fl-content-pair">
      <div>
        <h2>Planning a move in {location.name}</h2>
        <p>{location.aboutCommunity}</p>
        {location.zipCodes.length > 0 ? <p>{fort ? "In Rio Vista or Harbor Beach, check driveway clearance and the walk from the truck to the waterfront entrance." : location.zipCodesBlurb}</p> : <p>{location.highlights[0]}</p>}
      </div>
      <div className="move-prep">
        <h3>What to prepare</h3>
        <ul>{tips.map(tip => <li key={tip}><Check size={19} aria-hidden="true" />{tip}</li>)}</ul>
        <Link href="/resources/moving-checklist"><ClipboardList size={19} aria-hidden="true" />Florida moving checklist</Link>
      </div>
    </div></section>
    {neighborhoods && <section className="reference-section"><div className="reference-wrap">
      <h2>{neighborhoods.heading}</h2><p>{neighborhoods.intro}</p>
      <div className="fl-service-grid neighborhood-notes">{neighborhoods.neighborhoods.map(item => (
        <article id={item.anchor} className="fl-service-item" key={item.anchor}><h3>{item.name}</h3><p>{item.description}</p></article>
      ))}</div>
    </div></section>}
    <section className="reference-section fl-tinted"><div className="reference-wrap fl-content-pair">
      <div><h2>Moving services</h2>
        <div className="move-links">{services.map(([slug, label, Icon]) => (
          <Link key={slug} href={`/services/${slug}`}><Icon aria-hidden="true" size={21} />{label}<ChevronRight aria-hidden="true" size={17} /></Link>
        ))}</div>
      </div>
      <div><h2>Moving questions</h2><FAQ items={fort ? [
        { question: "How long does an apartment move take?", answer: "The number of loads, elevator wait times and distance from the dock to the unit all affect timing. Share both elevator windows and your furniture list so the crew can estimate how much time to reserve." },
        { question: "How can I compare Fort Lauderdale moving costs?", answer: "Give each mover the same inventory and access details. Compare crew time, minimums, travel, packing supplies and any charges for long carries on the written estimates." },
      ] : location.faqs ?? []} /></div>
    </div></section>
    <section className="reference-section"><div className="reference-wrap">
      <div className="move-heading"><h2>Explore Florida service areas</h2><Link href="/areas-served">View all service areas</Link></div>
      <div className="move-directory">{locations.filter(item => item.slug !== location.slug).slice(0, 6).map(item => (
        <Link key={item.slug} href={`/areas-served/${item.slug}`}><MapPin size={18} aria-hidden="true" />{item.name}</Link>
      ))}</div>
    </div></section>
  </div>;
}
