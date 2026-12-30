import { PageData } from "@/components/StructuredData";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { guides } from "@/data/resources";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const slug = (await params).slug;
  const match = guides.find(item => item.slug === slug);
  return match ? pageMetadata(match.title, match.description, `/resources/${match.slug}`) : {};
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = guides.find(item => item.slug === slug);
  if (!guide) notFound();
  return <div className="info-page info-guide moving-pages">
      <PageData metadata={await generateMetadata({ params })} />
    <section className="fl-hero"><div className="reference-wrap"><Breadcrumbs items={[{ name: "Moving resources", path: "/resources" }, { name: guide.title, path: `/resources/${slug}` }]} />
      <div className="fl-hero-copy">
        <h1>{guide.title}</h1>
        <p>{guide.description}</p>
      </div>
    </div></section>
    <article className="reference-section"><div className="reference-wrap guide-layout">
      <nav aria-label="On this page" className="guide-index">
        <strong>In this guide</strong>
        {guide.sections.map((section, i) => <a key={section.title} href={`#step-${i+1}`}>{section.title}</a>)}
        <Link href="/resources">All moving guides →</Link>
      </nav>
      <div className="fl-reading">
      {guide.sections.map((section, i) => <section id={`step-${i+1}`} key={section.title}><h2><strong>{section.title}</strong></h2>{section.content.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>)}
      <section className="related-guides"><h2><strong>Keep planning</strong></h2><ul className="fl-checklist">{guides.filter(item => item.slug !== slug).slice(0, 3).map(item => <li key={item.slug}><Link className="fl-text-link" href={`/resources/${item.slug}`}>{item.title}</Link></li>)}</ul><Link className="reference-button" href="/moving-cost-calculator">Request a quote for your move</Link></section>
    </div></div></article>
  </div>;
}
