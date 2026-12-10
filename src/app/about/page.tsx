import { Metadata } from "next";
import Hero from "@/components/Hero";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/about", "About Our Miramar Moving Company", "Meet Freedom Movers, a family-owned moving company serving Miramar, Broward County and South Florida.");

export default function AboutPage() {
  return (
    <>
      <Hero
        title="Miramar Moving Company | Freedom Movers"
        subtitle="Freedom Movers provides residential, commercial, and local moving services throughout Broward County and South Florida—with reliable, professional care backed by years of experience."
        showCTA={false}
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark mb-6">
            Our Story – A Family Moving Company Now Serving South Florida
          </h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Freedom Movers is a family-owned moving company based in Miramar and serving Pembroke Pines, Hollywood, Fort Lauderdale, Davie and nearby communities.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              As a family-owned and operated moving company, every move we complete reflects directly on
              our name. That level of accountability drives everything we do — from how we hire and train
              our crews to the care we take with every piece of furniture, every box, and every family
              heirloom.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              We believe a service-based business is built on reputation. That&apos;s why our team is
              committed to delivering every move with professionalism, precision, and care — ensuring each
              experience truly reflects what Freedom Movers stands for.
            </p>
          </div>

          <h2 className="text-3xl font-bold text-dark mb-6">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {[
              {
                title: "Integrity",
                desc: "Honest quotes, clear communication, and no surprises. What we say is what you get.",
              },
              {
                title: "Professionalism",
                desc: "Our trained crews show up on time, work efficiently, and treat your home with respect.",
              },
              {
                title: "Care",
                desc: "We handle your belongings like they're our own — because your trust means everything to us.",
              },
              {
                title: "Community",
                desc: "We're proud to call Miramar home and serve communities across Broward County and South Florida.",
              },
            ].map((value) => (
              <div key={value.title} className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
                <h3 className="font-bold text-dark text-lg mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>

          {/* Service area section */}
          <h2 className="text-3xl font-bold text-dark mb-6">Serving Miramar and Broward County</h2>
          <p className="text-gray-600 leading-relaxed mb-12">
            If you&apos;re searching for a reliable moving company in Broward County, our team is ready
            to help. Whether you need a local move, an apartment move, or help with furniture, Freedom Movers delivers a seamless experience from start to finish.
          </p>

          {/* Local commitment */}
          <h2 className="text-3xl font-bold text-dark mb-6">Our Commitment to South Florida</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            We&apos;re proud of the reputation we have built through careful work, reflecting our commitment to
            excellence, trust, and customer satisfaction. Our reputation reflects the way
            we conduct business — honestly and with integrity.
          </p>
          <div className="bg-gray-50 rounded-xl p-6 inline-block border border-gray-100 mb-8">
            <p className="text-sm text-gray-500">Our New Home</p>
            <p className="font-semibold text-dark">📍 Based in Miramar, Florida</p>
          </div>

        </div>
      </section>
    </>
  );
}
