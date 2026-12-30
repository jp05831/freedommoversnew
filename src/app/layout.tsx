import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import "./reference.css";
import "./florida.css";
import "./moving-pages.css";
import "./editorial.css";
import Navbar from "@/components/Navbar";
import { navigationGroups } from "@/data/site-navigation";
import Footer from "@/components/Footer";
import { StructuredData } from "@/components/StructuredData";
import { business } from "@/data/business";
import { socials } from "@/data/socials";
import { services } from "@/data/services";
import { businessSchema, businessId, logoId, websiteId, serviceCity } from "@/lib/seo";

const analyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

const montserrat = localFont({ src: "./fonts/montserrat.woff2", weight: "100 900", display: "swap", variable: "--font-montserrat" });

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: { default: "Freedom Moving | Miramar & Broward County Movers", template: "%s | Freedom Moving" },
  description: "Family-owned moving company serving Miramar, Pembroke Pines and Broward County, Florida.",
  icons: { icon: { url: "/favicon.png", sizes: "180x180", type: "image/png" }, apple: "/favicon.png" },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="antialiased">
        <StructuredData data={{ "@context": "https://schema.org", "@graph": [
          { ...businessSchema,
            sameAs: socials.filter(profile => profile.name !== "Yelp").map(profile => profile.href),
            areaServed: [serviceCity, { "@type": "AdministrativeArea", name: "Broward County" }, { "@type": "State", name: "Florida" }],
            hasOfferCatalog: { "@type": "OfferCatalog", name: "Moving services", itemListElement: services.filter(s => !s.draft).map(service => ({
              "@type": "Offer", itemOffered: { "@type": "Service", "@id": `${business.url}/services/${service.slug}#service`, name: service.name },
            })) },
          },
          { "@type": "ImageObject", "@id": logoId, url: business.url + business.logo.src, width: business.logo.width, height: business.logo.height },
          { "@type": "WebSite", "@id": websiteId, url: business.url + "/", name: business.name, alternateName: "Freedom Movers", publisher: { "@id": businessId }, inLanguage: "en-US" },
        ] }} />
        <aside className="moving-offer" aria-label="Special offer">
          <span aria-hidden="true">★</span>
          <p>Get <strong>10% OFF</strong> your move</p>
          <span aria-hidden="true">★</span>
        </aside>
        <Navbar groups={navigationGroups()} />
        <main id="main-content" className="min-h-screen">{children}</main>
        <Footer />
        {analyticsId && /^G-[A-Z0-9]+$/.test(analyticsId) && <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`} strategy="afterInteractive" />
          <Script id="freedom-google-analytics" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', '${analyticsId}');
              document.addEventListener('click', function(event) {
                if (event.target instanceof Element && event.target.closest('a[href^="tel:"]')) gtag('event', 'click_to_call');
              });`}
          </Script>
        </>}
      </body>
    </html>
  );
}
