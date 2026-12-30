import { PageData } from "@/components/StructuredData";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServiceGrid from "@/components/ServiceGrid";
import { visibleServices } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Fort Lauderdale Moving & Packing Services", "Explore Fort Lauderdale moving services from Freedom Moving, including residential, apartment, office and intrastate moves and packing help.", "/services");

export default function ServicesPage() {
  const services = visibleServices();
  return <div className="moving-pages">
      <PageData metadata={metadata} />
    <section className="fl-hero"><div className="reference-wrap"><Breadcrumbs items={[{ name: "Moving services", path: "/services" }]} />
      <div className="fl-hero-copy">
        <h1>Moving services for Fort Lauderdale homes and offices</h1>
        <p>Find the right help for your move, from packing up to getting settled at your destination.</p>
      </div>
    </div></section>
    {(["Moving", "Services", "Storage"] as const).map(category => {
      const items = services.filter(service => service.category === category);
      return items.length > 0 && <section className={`reference-section ${category === "Services" ? "fl-tinted" : ""}`} key={category}><div className="reference-wrap">
        <h2><strong>{category === "Services" ? "Packing and specialty services" : category === "Storage" ? "Storage planning drafts" : "Moving services"}</strong></h2><ServiceGrid items={items} />
      </div></section>;
    })}
  </div>;
}
