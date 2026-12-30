import { serviceSearch } from "@/data/service-search";
import Link from "next/link";
import type { Service } from "@/data/services";

export default function ServiceGrid({ items }: { items: Service[] }) {
  return <div className="fl-service-grid">{items.map(service => (
    <article className="fl-service-item" key={service.slug}>
      {service.draft && <span className="fl-draft-label">Draft · review only</span>}
      <h3>{service.name}</h3>
      <p>{service.shortDescription}</p>
      <Link prefetch={false} className="fl-text-link" href={`/services/${service.slug}`} aria-label={`Learn more about ${service.name}`}>{serviceSearch[service.slug]?.link ?? "Service details"}</Link>
    </article>
  ))}</div>;
}
