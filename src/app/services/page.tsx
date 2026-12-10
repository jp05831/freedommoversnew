import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/services", "Moving Services in Miramar and Broward County", "Compare residential, apartment, local, business, senior and furniture moving services from Freedom Movers.");

export default function ServicesPage() {
  return <>
    <Hero title="Moving services in South Florida" subtitle="Choose the service that fits your move and see what to share when asking for a quote." />
    <section aria-label="Available moving services" className="mx-auto grid max-w-7xl gap-5 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3">
      <h2 className="text-2xl font-bold sm:col-span-2 lg:col-span-3">Explore our moving services</h2>
      {services.map((service) => <ServiceCard key={service.slug} name={service.name} description={service.shortDescription} href={`/services/${service.slug}`} />)}
    </section>
  </>;
}
