import { business, phoneHref } from "@/data/business";
import { RelatedCaseStudies } from "@/components/CaseStudies";
import { servicePlanning } from "@/data/service-planning";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Hero from "@/components/Hero";
import FAQ from "@/components/FAQ";
import { Breadcrumbs, JsonLd, QuoteLinks } from "@/components/SeoContent";
import { absoluteUrl, pageMetadata, publisher, webPage } from "@/lib/seo";

import { services, getService } from "@/data/services";
import { locations } from "@/data/locations";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata(`/services/${slug}`, `${service.name} in Miramar & Broward County, FL`, service.description);
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const path = `/services/${slug}`;
  const serviceId = `${absoluteUrl(path)}#service`;
  const planning = servicePlanning[slug];
  const otherServices = services.filter((s) => s.slug !== slug);

  return (
    <>
      <JsonLd nodes={[webPage(path, service.name, { "@id": serviceId }), {
        "@type": "Service", "@id": serviceId, url: absoluteUrl(path), name: service.name,
        description: service.description, provider: publisher,
        areaServed: locations.map(({ name }) => ({ "@type": "City", name })),
      }]} />
      <Hero title={`${service.name} in Miramar & Broward County`} subtitle={service.description} showCTA={true} />

      <Breadcrumbs items={[{ label: "Moving services", href: "/services" }, { label: service.name, href: path }]} />
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-dark mb-6">
                What&apos;s Included
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-0.5">✓</span>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <h2 className="mb-3 text-2xl font-bold">How to plan your move</h2>
              <p className="mb-6 text-gray-700">{planning.process}</p>
              <h2 className="mb-3 text-2xl font-bold">What affects your estimate?</h2>
              <p className="mb-3 text-gray-700">{planning.cost}</p>
              <Link className="mb-10 inline-block underline" href="/blog/moving-costs-miramar">Read our guide to moving costs</Link>

              {/* Areas We Serve */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-dark mb-4">
                  {service.name} Across Broward County
                </h2>
                <p className="text-gray-600 mb-4">
                  We provide {service.name.toLowerCase()} services throughout Broward County and surrounding South Florida communities, including:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
                  {locations.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/areas-served/${loc.slug}`}
                      className="text-sm text-primary hover:underline font-medium py-1"
                    >
                      {service.name} in {loc.name} →
                    </Link>
                  ))}
                </div>
              </div>

              {service.faqs.length > 0 && (
                <>
                  <h2 className="text-2xl font-bold text-dark mb-6">
                    Frequently Asked Questions
                  </h2>
                  <FAQ items={service.faqs} />
                </>
              )}
              <RelatedCaseStudies service={slug} />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-24 space-y-6">
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <h3 className="font-bold text-dark text-lg mb-4">Get a Free Estimate</h3>
                  <QuoteLinks />
                </div>

                <div className="bg-white rounded-xl p-6 border border-gray-100">
                  <h3 className="font-bold text-dark text-lg mb-4">Other Services</h3>
                  <div className="space-y-2">
                    {otherServices.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="block text-sm text-gray-600 hover:text-primary transition py-1"
                      >
                        {s.icon} {s.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="bg-[#465b2c] rounded-xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Need Help Now?</h3>
                  <p className="text-white text-sm mb-4">
                    Call us for immediate assistance with your move.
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
