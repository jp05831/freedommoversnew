import { PageData } from "@/components/StructuredData";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Hero from "@/components/Hero";
import { Phone, MapPin, Clock } from "lucide-react";

export const metadata = pageMetadata("Contact Our Miramar Moving Team", "Call Freedom Moving in Miramar for a free Fort Lauderdale moving estimate. Find our phone number, hours and South Florida service area.", "/contact");

export default function ContactPage() {
  return (
    <div className="info-page info-contact">
      <PageData metadata={metadata} breadcrumb="Contact" />
      <Hero
        title="Contact Us"
        subtitle="Ready to plan your move? Get in touch for a free, no-obligation estimate."
        showCTA={false}
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark mb-6 text-center">Get in Touch</h2>
          <p className="text-gray-600 mb-12 leading-relaxed text-center max-w-2xl mx-auto">
            Whether you have questions about our services, need a quote, or are ready to book your move,
            we&apos;re here to help.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12">
            {/* Phone */}
            <div className="text-center bg-gray-50 rounded-xl p-6 sm:p-8 border border-gray-100 sm:col-span-2 lg:col-span-1">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Phone className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-bold text-dark text-lg mb-2">Phone</h3>
              <a href="tel:+12674149751" className="text-primary hover:underline text-lg">
                (267) 414-9751
              </a>
            </div>

            {/* Location */}
            <div className="text-center bg-gray-50 rounded-xl p-6 sm:p-8 border border-gray-100">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-bold text-dark text-lg mb-2">Service Area</h3>
              <p className="text-gray-600">Miramar, FL</p>
              <p className="text-gray-500 text-sm mt-1">Serving Fort Lauderdale & Broward County</p>
            </div>

            {/* Business Hours */}
            <div className="text-center bg-gray-50 rounded-xl p-6 sm:p-8 border border-gray-100">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-bold text-dark text-lg mb-2">Business Hours</h3>
              <p className="text-gray-600">Mon–Sat: 7 AM – 7 PM</p>
              <p className="text-gray-600">Sun: By Appointment</p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center bg-primary/5 rounded-2xl p-10 border border-primary/10">
            <h2 className="text-2xl font-bold text-dark mb-4">Get Your Free Estimate</h2>
            <p className="text-gray-600 mb-6 max-w-lg mx-auto">
              Ready to get started? Book your free, no-obligation moving estimate online in just a few minutes.
            </p>
            <Link
              href="/book-online"
              className="inline-block bg-primary text-white font-semibold px-8 py-4 rounded-xl text-lg hover:bg-primary/90 transition-colors"
            >
              Get Your Free Estimate
            </Link>
          </div>

          <div className="mt-8 text-center">
            <Link className="fl-text-link" href="/areas-served">Explore our service areas →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
