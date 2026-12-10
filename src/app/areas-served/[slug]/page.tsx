import { RelatedCaseStudies } from "@/components/CaseStudies";
import { localPlanning } from "@/data/local-planning";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Hero from "@/components/Hero";
import { Breadcrumbs, JsonLd, QuoteLinks } from "@/components/SeoContent";
import { absoluteUrl, pageMetadata, publisher, webPage } from "@/lib/seo";
import { business, phoneHref } from "@/data/business";
import {
  locations,
  getLocation,
  getLocationSlugs,
  cityNeighborhoods,
} from "@/data/locations";
import { services } from "@/data/services";
import {
  Home,
  Building2,
  MapPin,
  Armchair,
  Truck,
  Heart,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/** Map service slugs to Lucide icons */
const serviceIcons: Record<string, LucideIcon> = {
  "residential-moving": Home,
  "apartment-moving": Building2,
  "local-moving": MapPin,
  "furniture-movers": Armchair,
  "long-distance-moving": Truck,
  "senior-moving": Heart,
};

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return getLocationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) return {};
  return pageMetadata(`/areas-served/${slug}`, `Movers in ${location.name}, FL`, localPlanning[slug].intro.split(". ")[0] + ". Get a free estimate from Freedom Movers.");
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) notFound();

  const path = `/areas-served/${slug}`;
  const planning = localPlanning[slug];
  const neighborhoodSection = cityNeighborhoods[slug];
  const otherCities = locations.filter((l) => l.slug !== slug);

  return (
    <>
      <JsonLd nodes={[webPage(path, `Movers in ${location.name}, FL`), {
        "@type": "Service", "@id": `${absoluteUrl(path)}#service`, url: absoluteUrl(path),
        name: `Moving services in ${location.name}`, provider: publisher,
        areaServed: { "@type": "City", name: location.name },
      }]} />
      <Hero
        title={`Movers in ${location.name}, FL`}
        subtitle={location.description}
      />

      <Breadcrumbs items={[{ label: "Areas served", href: "/areas-served" }, { label: location.name, href: path }]} />
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-dark mb-6">
                Why Choose Freedom Movers for Your {location.name} Move?
              </h2>
              <div className="space-y-4 mb-12">
                {location.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-0.5">✓</span>
                    <span className="text-gray-700">{h}</span>
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-bold text-dark mb-4">
                Moving Services in {location.name}
              </h2>
              <p className="text-gray-600 mb-6">
                As a family-owned full-service moving company, we offer comprehensive
                moving solutions for {location.name} residents. Whether you&apos;re moving across the street
                or across Broward, our trained professional crews handle every detail.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                {services.map((s) => {
                  const Icon = serviceIcons[s.slug] ?? MapPin;
                  return (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="flex items-center gap-3 p-4 rounded-lg border border-gray-100 hover:border-primary/20 hover:shadow-sm transition"
                    >
                      <Icon className="w-6 h-6 text-primary shrink-0" />
                      <div>
                        <p className="font-semibold text-dark">
                          {s.name} in {location.name}
                        </p>
                        <p className="text-xs text-gray-500">Learn more →</p>
                      </div>
                    </Link>
                  );
                })}
              </div>

              <h2 className="text-2xl font-bold text-dark mb-4">
                About Moving in {location.name}, FL
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                {planning.intro}
              </p>

              {/* Zip codes */}
              <div className="mb-8 p-4 bg-gray-50 rounded-lg border border-gray-100">
                <p className="text-gray-700 text-sm">{location.zipCodesBlurb}</p>
              </div>

              {/* Neighborhoods / sub-areas */}
              {neighborhoodSection && (
                <div className="mb-12">
                  <h2 className="text-2xl font-bold text-dark mb-4">
                    {neighborhoodSection.heading}
                  </h2>
                  <p className="text-gray-600 mb-6">
                    {neighborhoodSection.intro}
                  </p>
                  <div className="space-y-4">
                    {neighborhoodSection.neighborhoods.map((n) => (
                      <div
                        key={n.anchor}
                        id={n.anchor}
                        className="p-4 rounded-lg bg-gray-50 border border-gray-100 scroll-mt-24"
                      >
                        <h3 className="font-semibold text-dark mb-1">{n.name}</h3>
                        <p className="text-gray-600 text-sm">{n.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <h2 className="mb-3 text-2xl font-bold">{planning.question}</h2>
              <p className="mb-4 text-gray-700">{planning.answer}</p>
              {planning.source && <a className="mb-4 inline-block underline" href={planning.source}>Local reference for {location.name}</a>}
              <p className="mb-8"><Link className="underline" href="/blog/moving-costs-miramar">Compare the factors that affect a moving quote</Link></p>

              {/* FAQs */}
              {location.faqs && location.faqs.length > 0 && (
                <div className="mb-12">
                  <h2 className="text-2xl font-bold text-dark mb-6">
                    Frequently Asked Questions About Moving in {location.name}
                  </h2>
                  <div className="space-y-6">
                    {location.faqs.map((faq, i) => (
                      <div key={i}>
                        <h3 className="font-semibold text-dark mb-2">{faq.question}</h3>
                        <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Other Cities */}
              <h2 className="text-2xl font-bold text-dark mb-4">
                Other Areas We Serve
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {otherCities.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/areas-served/${loc.slug}`}
                    className="text-sm text-gray-700 hover:text-primary font-medium transition py-1"
                  >
                    {loc.name}, FL →
                  </Link>
                ))}
                <Link
                  href="/areas-served"
                  className="text-sm text-primary font-semibold hover:underline py-1"
                >
                  View All Areas →
                </Link>
              </div>
              <RelatedCaseStudies city={slug} />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <h3 className="font-bold text-dark text-lg mb-4">
                    Free Estimate for Your {location.name} Move
                  </h3>
                  <QuoteLinks />
                </div>

                <div className="bg-[#465b2c] rounded-xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Ready to Move?</h3>
                  <p className="text-white text-sm mb-4">
                    Call us today for a free, no-obligation estimate.
                  </p>
                  <a
                    href={phoneHref}
                    className="block text-center bg-accent text-dark font-bold py-3 rounded-lg hover:bg-accent-light transition"
                  >
                    Call {business.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
