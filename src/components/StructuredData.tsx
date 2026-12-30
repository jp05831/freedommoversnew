import { business } from "@/data/business";
import type { Metadata } from "next";
import { businessId, websiteId } from "@/lib/seo";

export function StructuredData({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function BreadcrumbData({ items }: { items: { name: string; path: string }[] }) {
  return <StructuredData data={{
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": new URL(items[items.length - 1].path, business.url).href + "#breadcrumbs",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map(({ name, path }, index) => ({
      "@type": "ListItem", position: index + 1, name, item: new URL(path, business.url).href,
    })),
  }} />;
}


export function PageData({ metadata, breadcrumb, questions }: {
  metadata: Metadata;
  breadcrumb?: string;
  questions?: { question: string; answer: string }[];
}) {
  const url = String(metadata.alternates?.canonical);
  const path = new URL(url).pathname;
  const type = questions ? "FAQPage" : path === "/about" ? "AboutPage" : path === "/contact" ? "ContactPage" : null;
  return <>
    <StructuredData data={{
      "@context": "https://schema.org", "@type": type ? ["WebPage", type] : "WebPage",
      "@id": url + "#webpage", url, name: metadata.openGraph?.title,
      description: metadata.description, inLanguage: "en-US",
      isPartOf: { "@id": websiteId }, about: { "@id": businessId },
      breadcrumb: path === "/" ? undefined : { "@id": url + "#breadcrumbs" },
      mainEntity: questions?.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })) ?? (path.startsWith("/services/") ? { "@id": url + "#service" } : undefined),
    }} />
    {breadcrumb && <BreadcrumbData items={[{ name: breadcrumb, path }]} />}
  </>;
}
