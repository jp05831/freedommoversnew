import HomeHero from "@/components/HomeHero";
import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import FAQ from "@/components/FAQ";
import { JsonLd } from "@/components/SeoContent";
import { business, phoneHref } from "@/data/business";
import { pageMetadata, webPage } from "@/lib/seo";

const homeTitle = "Miramar Movers | Local Moving Company | Freedom Movers";
export const metadata = { ...pageMetadata("/", homeTitle, business.description), title: { absolute: homeTitle } };
import LocationCard from "@/components/LocationCard";
import { services } from "@/data/services";
import { locations } from "@/data/locations";

export default function HomePage() {
  const topLocations = locations.slice(0, 8);

  return (
    <>
      <JsonLd nodes={[webPage("/", homeTitle)]} />
      <HomeHero />

      {/* South Florida service area section */}
      <section className="py-10 md:py-12 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 text-white text-center md:text-left">
            <div>
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold mb-2">
                Proudly Serving South Florida
              </h2>
              <p className="text-base md:text-lg opacity-90">
                Local residential and commercial moving from our new home base in Miramar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-dark text-center mb-8 md:mb-12">
            Why Choose Freedom Movers?
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {/* Family-Owned */}
            <div className="text-center">
              <div className="mb-4 md:mb-5 flex justify-center">
                <svg className="w-8 h-8 md:w-10 md:h-10 text-primary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                </svg>
              </div>
              <h3 className="font-bold text-dark text-base md:text-lg mb-1 md:mb-2">Family-Owned</h3>
              <p className="text-gray-600 text-xs md:text-sm">
                Not a franchise — a real family business where your move reflects directly on our name.
              </p>
            </div>

            {/* Customer service */}
            <div className="text-center">
              <div className="mb-4 md:mb-5 flex justify-center">
                <svg className="w-8 h-8 md:w-10 md:h-10 text-primary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0016.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492V2.721m-6.75 16.029a7.5 7.5 0 01-6.75 0" />
                </svg>
              </div>
              <h3 className="font-bold text-dark text-base md:text-lg mb-1 md:mb-2">Customer Focused</h3>
              <p className="text-gray-600 text-xs md:text-sm">
                Clear communication, careful handling, and personal service from start to finish.
              </p>
            </div>

            {/* Local Experts */}
            <div className="text-center">
              <div className="mb-4 md:mb-5 flex justify-center">
                <svg className="w-8 h-8 md:w-10 md:h-10 text-primary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-dark text-base md:text-lg mb-1 md:mb-2">Local Experts</h3>
              <p className="text-gray-600 text-xs md:text-sm">
                Based in Miramar and serving communities throughout Broward County and South Florida.
              </p>
            </div>

            {/* Move-day planning */}
            <div className="text-center">
              <div className="mb-4 md:mb-5 flex justify-center">
                <svg className="w-8 h-8 md:w-10 md:h-10 text-primary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
              </div>
              <h3 className="font-bold text-dark text-base md:text-lg mb-1 md:mb-2">Move-day planning</h3>
              <p className="text-gray-600 text-xs md:text-sm">
                We plan for loading access, stairs and large furniture before your move.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 md:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-dark text-center mb-4">
            Our Moving Services
          </h2>
          <p className="text-gray-600 text-center mb-8 md:mb-12 max-w-2xl mx-auto">
            From local apartment moves to full-service home relocations, we offer comprehensive moving solutions tailored to your needs.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {services.map((s) => (
              <ServiceCard
                key={s.slug}
                name={s.name}
                description={s.shortDescription}
                href={`/services/${s.slug}`}
              />
            ))}
          </div>
          <p className="mt-6 text-center"><Link className="font-semibold underline" href="/services">Compare all moving services</Link></p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <h2 className="mb-4 text-3xl font-bold">How your move works</h2>
        <ol className="mb-10 list-decimal space-y-3 pl-5 text-gray-700">
          <li>Tell us where you’re moving, your preferred date and what needs to go.</li>
          <li>Review the estimate and confirm access, packing and furniture needs before move day.</li>
          <li>On move day, point out fragile pieces and let the crew know where furniture and boxes should go.</li>
        </ol>
        <h2 className="mb-4 text-3xl font-bold">Questions about moving in Miramar</h2>
        <FAQ items={[
          { question: "How much do movers cost in Miramar?", answer: "Your quote depends on the inventory, moving distance, crew time, building access and packing needs. Share details for both addresses so the estimate accounts for stairs, elevators and truck access." },
          { question: "How do I choose a mover in Broward County?", answer: "Check the mover’s registration for the type of move, compare written estimates on the same inventory and ask who will handle the job and how any extra charges are calculated." },
          { question: "Can movers disassemble furniture?", answer: "Ask which pieces can be disassembled and reassembled when you request a quote. Share the dimensions and any manufacturer instructions for fragile or unusually large items." },
        ]} />
        <Link className="mt-5 inline-block underline" href="/blog">Explore moving guides and planning tools</Link>
      </section>

      {/* Areas Served */}
      <section
        className="py-12 md:py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-dark text-center mb-4">
            Areas We Serve
          </h2>
          <p className="text-gray-600 text-center mb-8 md:mb-12 max-w-2xl mx-auto">
            Serving Miramar and communities throughout Broward County, Florida with dependable moving services.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {topLocations.map((loc) => (
              <LocationCard key={loc.slug} name={loc.name} slug={loc.slug} adjective={loc.adjective} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/areas-served"
              className="inline-block text-primary font-semibold hover:underline"
            >
              View All {locations.length} Areas We Serve →
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 md:py-16 lg:py-24 bg-gray-50" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-dark mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-gray-600 mb-6">
              Call us today for a free, no-obligation estimate or review what information we’ll ask for.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
              <a
                href={phoneHref}
                className="inline-flex items-center justify-center bg-primary text-white font-bold px-6 md:px-8 py-3 md:py-4 rounded-lg hover:bg-primary-dark transition shadow-sm text-base md:text-lg w-full sm:w-auto"
              >
                Call {business.phone}
              </a>
              <span className="text-gray-600">or</span>
              <a
                href="/estimate"
                className="inline-flex items-center justify-center bg-accent text-dark font-bold px-6 md:px-8 py-3 md:py-4 rounded-lg hover:bg-accent-dark transition shadow-sm text-base md:text-lg w-full sm:w-auto"
              >
                GET YOUR FREE ESTIMATE
              </a>
            </div>
            <div className="mt-8 text-sm text-gray-500">
              <p>Serving Miramar and Broward County, Florida</p>
              <p>{business.hours.join(" | ")}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
