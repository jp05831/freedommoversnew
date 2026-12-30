import Link from "next/link";
import Hero from "@/components/Hero";
import { BreadcrumbData, PageData } from "@/components/StructuredData";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("South Florida Moving Tips & Packing Guide", "Plan a Broward County move with practical tips on packing, condo access, and getting an accurate moving estimate.", "/blog");

const guides = [
  { icon: "average-moving-costs", title: "Get an estimate that reflects your move", text: "List furniture that needs disassembly, heavy items, and anything you want packed. Include the number of stairs, the elevator schedule, and the distance from curb to door at both addresses. Update your mover if those details change.", link: "/estimate", label: "Request a free estimate" },
  { icon: "condo-moving", title: "Reserve condo elevators and loading areas", text: "Ask both building managers which elevator movers can use, what hours they allow, and whether they require paperwork. Confirm truck clearance before move day, especially if the loading area is in a garage.", link: "/services/apartment-moving", label: "Apartment moving services" },
  { icon: "how-to-pack", title: "Pack for the first day in your new home", text: "Keep keys, medication, chargers, toiletries, a change of clothes, and important documents with you. Label boxes on the top and side with the room they belong in, and mark anything you need to reach first.", link: "/services/residential-moving", label: "Residential moving services" },
];

export default function BlogPage() {
  return <div className="info-page info-blog">
      <PageData metadata={metadata} />
    <BreadcrumbData items={[{ name: "Moving tips", path: "/blog" }]} />
    <Hero title="Moving Tips & Guides" subtitle="Practical advice from Freedom Movers for your next move in Fort Lauderdale, Miramar or Broward County." />
    <section className="reference-section">
      <div className="reference-wrap">
        <h2><strong>What to check before moving day</strong></h2>
        <div className="tip-list">
          {guides.map(guide => (
            <article key={guide.title}>
              <div>
                <h3><Link href={`/resources/${guide.icon}`}>{guide.title}</Link></h3>
                <p>{guide.text}</p>
                <Link className="fl-text-link" href={`/resources/${guide.icon}`}>Read guide →</Link>
                <Link className="fl-text-link" href={guide.link}>{guide.label}</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  </div>;
}
