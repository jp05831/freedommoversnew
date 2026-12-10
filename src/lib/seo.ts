import type { Metadata } from "next";
import { business } from "@/data/business";

export const absoluteUrl = (path: string) => new URL(path, business.url).href;
export const businessId = absoluteUrl("/#business");
export const websiteId = absoluteUrl("/#website");
export const publisher = { "@id": businessId };

export function pageMetadata(path: string, title: string, description: string, article = false): Metadata {
  const url = absoluteUrl(path);
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: {
      type: article ? "article" : "website",
      url, title, description, siteName: business.name, locale: "en_US",
      images: [{ url: absoluteUrl(business.logo), alt: business.name }],
    },
    twitter: { card: "summary", title, description, images: [absoluteUrl(business.logo)] },
  };
}

export const businessGraph = [
  {
    "@type": "MovingCompany",
    "@id": businessId,
    name: business.name,
    url: absoluteUrl("/"),
    description: business.description,
    telephone: business.telephone,
    logo: absoluteUrl(business.logo),
    areaServed: business.serviceAreas.map((name) => ({
      "@type": "City", name, containedInPlace: { "@type": "State", name: business.region },
    })),
  },
  {
    "@type": "WebSite", "@id": websiteId, url: absoluteUrl("/"),
    name: business.name, publisher, inLanguage: "en-US",
  },
];

export function webPage(path: string, name: string, about: object = publisher) {
  const url = absoluteUrl(path);
  return { "@type": "WebPage", "@id": `${url}#page`, url, name, about, isPartOf: { "@id": websiteId }, inLanguage: "en-US" };
}
