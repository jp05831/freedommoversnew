import type { MetadataRoute } from "next";
import { business } from "@/data/business";
import { services } from "@/data/services";
import { guides } from "@/data/resources";
import { locations } from "@/data/locations";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/about", "/contact", "/blog", "/faq", "/services", "/areas-served", "/estimate", "/book-online", "/resources", "/moving-cost-calculator",
    ...guides.map(guide => `/resources/${guide.slug}`),
    ...services.filter(service => !service.draft).map(service => `/services/${service.slug}`),
    ...locations.map(location => `/areas-served/${location.slug}`),
  ];

  return paths.map(path => ({ url: new URL(path, business.url).href }));
}
