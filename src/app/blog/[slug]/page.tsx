import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, JsonLd, QuoteLinks } from "@/components/SeoContent";
import { articles } from "@/data/articles";
import { absoluteUrl, pageMetadata, publisher, webPage } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  const metadata = pageMetadata(`/blog/${slug}`, article.title, article.summary, true);
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article" as const, publishedTime: article.published, modifiedTime: article.updated } };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const path = `/blog/${slug}`;
  return <>
    <Breadcrumbs items={[{ label: "Moving guides", href: "/blog" }, { label: article.title, href: path }]} />
    <JsonLd nodes={[webPage(path, article.title), {
      "@type": "BlogPosting", "@id": `${absoluteUrl(path)}#article`, headline: article.title,
      description: article.summary, datePublished: article.published, dateModified: article.updated,
      publisher, mainEntityOfPage: { "@id": `${absoluteUrl(path)}#page` },
    }]} />
    <article className="mx-auto max-w-3xl px-5 py-10 leading-relaxed text-gray-800">
      <h1 className="text-4xl font-bold text-dark">{article.title}</h1>
      <p className="mt-3 text-sm text-gray-600">Published <time dateTime={article.published}>{article.published}</time> · Updated <time dateTime={article.updated}>{article.updated}</time></p>
      <p className="mt-6 text-lg">{article.summary}</p>
      {article.comparison && <table className="my-7 w-full text-left text-sm">
        <caption className="mb-2 text-left font-bold">What to include when comparing quotes</caption>
        <thead className="bg-gray-100"><tr><th scope="col" className="p-2">Factor</th><th scope="col" className="p-2">Details to share</th></tr></thead>
        <tbody>{article.comparison.map(({ factor, detail }) => <tr key={factor} className="border-b border-gray-200"><th scope="row" className="p-2">{factor}</th><td className="p-2">{detail}</td></tr>)}</tbody>
      </table>}
      {article.sections.map(({ title, text }) => <section key={title} className="mt-8">
        <h2 className="mb-2 text-2xl font-bold">{title}</h2>
        <p>{text}</p>
      </section>)}
      <h2 className="mt-8 text-2xl font-bold">Useful links</h2>
      <ul className="my-4 list-disc space-y-2 pl-5">
        {article.links.map(({ label, href }) => <li key={href}><Link className="underline" href={href}>{label}</Link></li>)}
      </ul>
      <QuoteLinks />
    </article>
  </>;
}
