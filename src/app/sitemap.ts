import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { publishedCaseStudies } from "@/data/case-studies";
import { articles } from "@/data/articles";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/contact", "/estimate", "/areas-served", "/services", "/blog", "/moving-tools",
    ...locations.map(({ slug }) => `/areas-served/${slug}`),
    ...services.map(({ slug }) => `/services/${slug}`),
  ];
  return [
    ...(publishedCaseStudies.length ? [{ url: absoluteUrl("/moving-stories") }] : []),
    ...paths.map((path) => ({ url: absoluteUrl(path) })),
    ...articles.map(({ slug, updated }) => ({ url: absoluteUrl(`/blog/${slug}`), lastModified: updated })),
  ];
}
