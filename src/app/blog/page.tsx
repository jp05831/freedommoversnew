import Link from "next/link";
import Hero from "@/components/Hero";
import { articles } from "@/data/articles";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/blog", "South Florida Moving Guides & Resources", "Plan a South Florida move with guides to Miramar moving costs, verifying movers and preparing for moving day.");

export default function BlogPage() {
  return <>
    <Hero title="Moving guides and resources" subtitle="Compare estimates, check a mover’s registration and get ready for moving day." showCTA={false} />
    <section aria-label="Moving guides" className="mx-auto grid max-w-6xl gap-5 px-5 py-12 md:grid-cols-2">
      {articles.map((article) => <article key={article.slug} className="rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-bold"><Link className="underline" href={`/blog/${article.slug}`}>{article.title}</Link></h2>
        <p className="mt-3 text-gray-700">{article.summary}</p>
      </article>)}
      <article className="rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-bold"><Link className="underline" href="/moving-tools">Moving calculators and checklist</Link></h2>
        <p className="mt-3 text-gray-700">Estimate packing supplies and truck space, and track tasks before and after moving day.</p>
      </article>
    </section>
  </>;
}
