import { PageData } from "@/components/StructuredData";
import { MapPin } from "lucide-react";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { locations, cityNeighborhoods } from "@/data/locations";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Florida Moving Service Areas", "Explore Freedom Moving’s Florida service areas, including Miramar, Broward County, Miami-Dade County and Palm Beach County.", "/areas-served");

const regionalSlugs = new Set(["florida", "south-florida", "broward-county", "miami-dade-county", "palm-beach-county"]);

export default function AreasServedPage() {
  return <div className="moving-pages">
      <PageData metadata={metadata} />
    <section className="fl-hero"><div className="reference-wrap"><Breadcrumbs items={[{ name: "Service areas", path: "/areas-served" }]} />
      <div className="fl-hero-copy">
        <p className="fl-kicker">Based in Miramar</p>
        <h1>Florida moving service areas</h1>
        <p>Choose your city or county for local moving tips, building access advice and service options.</p>
        <Link className="reference-button" href="/estimate">Get a free quote</Link>
      </div>
    </div></section>
    {[true, false].map(region => <section className={`reference-section ${region ? "fl-tinted" : ""}`} key={String(region)}><div className="reference-wrap">
      <h2><strong>{region ? "Florida regions and counties" : "Cities we serve"}</strong></h2>
      <div className="move-directory">{locations.filter(location => regionalSlugs.has(location.slug) === region).map(location => <Link prefetch={false} key={location.slug} href={`/areas-served/${location.slug}`}><MapPin size={18} aria-hidden="true" />{location.name}</Link>)}</div>
    </div></section>)}
    <section className="reference-section fl-tinted"><div className="reference-wrap"><h2><strong>Neighborhood planning guides</strong></h2><div className="move-directory">
      {Object.entries(cityNeighborhoods).flatMap(([slug, section]) => section.neighborhoods.map(neighborhood => <Link prefetch={false} key={neighborhood.anchor} href={`/areas-served/${slug}#${neighborhood.anchor}`}>{neighborhood.name}</Link>))}
    </div></div></section>
  </div>;
}
