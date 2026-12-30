import type { Metadata } from "next";
import { business } from "@/data/business";

export const businessId = `${business.url}/#freedom-moving`;
export const websiteId = `${business.url}/#website`;
export const logoId = `${business.url}/#logo`;
export const serviceCity = { "@type": "City", name: "Fort Lauderdale", containedInPlace: { "@type": "State", name: "Florida" } };

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const canonical = new URL(path, business.url).href;
  const fullTitle = path === "/" ? title : `${title} | ${business.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical },
    openGraph: { title: fullTitle, description, url: canonical, siteName: business.name, type: "website", locale: "en_US" },
    twitter: { card: "summary", title: fullTitle, description },
  };
}

export const businessSchema = {
  "@type": ["MovingCompany", "Organization"],
  "@id": businessId,
  name: business.name,
  alternateName: "Freedom Movers",
  url: business.url + "/",
  telephone: business.telephone,
  logo: { "@id": logoId },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "07:00", closes: "19:00",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: business.locality,
    addressRegion: business.region,
    addressCountry: "US",
  },
};
