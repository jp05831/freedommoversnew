import Link from "next/link";
import { absoluteUrl } from "@/lib/seo";
import { business, phoneHref } from "@/data/business";

export function JsonLd({ nodes }: { nodes: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": nodes });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }} />;
}

export function Breadcrumbs({ items }: { items: { label: string; href: string }[] }) {
  const trail = [{ label: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 py-4 text-sm text-gray-700 sm:px-6 lg:px-8">
      <JsonLd nodes={[{
        "@type": "BreadcrumbList",
        itemListElement: trail.map(({ label, href }, index) => ({
          "@type": "ListItem", position: index + 1, name: label, item: absoluteUrl(href),
        })),
      }]} />
      <ol className="flex flex-wrap gap-2">
        {trail.map(({ label, href }, index) => <li key={href}>
          {index > 0 && <span aria-hidden="true" className="mr-2">/</span>}
          {index === trail.length - 1 ? <span aria-current="page">{label}</span> : <Link className="underline" href={href}>{label}</Link>}
        </li>)}
      </ol>
    </nav>
  );
}

export function QuoteLinks() {
  return <div className="flex flex-wrap gap-3">
    <Link href="/estimate" className="rounded-lg bg-[#465b2c] px-5 py-3 font-semibold text-white">Get a free quote</Link>
    <a href={phoneHref} className="rounded-lg border border-[#465b2c] px-5 py-3 font-semibold text-[#354722]">Call {business.phone}</a>
  </div>;
}
