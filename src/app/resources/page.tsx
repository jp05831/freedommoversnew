
import { PageData } from "@/components/StructuredData";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { guides } from "@/data/resources";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Florida Moving Resources & Checklists", "Plan a Florida move with practical guides for packing, condo elevators, HOA access, weather and moving costs.", "/resources");

export default function ResourcesPage() {
  return <div className="info-page info-library moving-pages">
      <PageData metadata={metadata} />
    <section className="fl-hero"><div className="reference-wrap"><Breadcrumbs items={[{ name: "Moving resources", path: "/resources" }]} />
      <div className="fl-hero-copy">
        <p className="fl-kicker">Prepare for moving day</p>
        <h1>Florida moving resources</h1>
        <p>Make a plan for everything from reserving a condo elevator to keeping cartons dry in a summer storm.</p>
        <Link className="reference-button" href="/moving-cost-calculator">Plan your quote</Link>
      </div>
    </div></section>
    <section className="reference-section">
      <div className="reference-wrap">
        <h2><strong>Moving guides and checklists</strong></h2>
        <div className="guide-grid">
          {guides.map(guide => (
            <article key={guide.slug}>
              <h3>{guide.title}</h3>
              <p>{guide.description}</p>
              <Link className="fl-text-link" href={`/resources/${guide.slug}`} aria-label={`Read ${guide.title}`}>Read guide</Link>
            </article>
          ))}
        </div>
        <Link className="fl-text-link" href="/faq">Browse frequently asked questions</Link>
      </div>
    </section>
  </div>;
}
