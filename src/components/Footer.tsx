import Link from "next/link";
import Image from "next/image";
import { business, phoneHref } from "@/data/business";
import { services } from "@/data/services";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Free Quote", href: "/estimate" },
  { name: "Areas Served", href: "/areas-served" },
  { name: "Moving guides", href: "/blog" },
  { name: "Moving tools", href: "/moving-tools" },
];

const topAreas = [
  { name: "Miramar", href: "/areas-served/miramar" },
  { name: "Pembroke Pines", href: "/areas-served/pembroke-pines" },
  { name: "Hollywood", href: "/areas-served/hollywood" },
  { name: "Fort Lauderdale", href: "/areas-served/fort-lauderdale" },
  { name: "Davie", href: "/areas-served/davie" },
];


export default function Footer() {
  return (
    <footer className="bg-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div>
            {/* Logo + Phone */}
            <div className="mb-4">
              <Image
                src={business.displayLogo}
              width={600}
              height={300}
                alt={business.name}
                className="h-6 w-auto"
              />
            </div>

            <p className="text-sm text-gray-400 mb-4">
              Family-owned moving company based in Miramar and serving Broward County, Florida. Professional residential and commercial moving.
            </p>

            <div className="space-y-1.5 text-sm text-gray-400 mb-4">
              <p>Serving Miramar, Broward County &amp; South Florida</p>
              <p>{business.hours.join(" | ")}</p>
            </div>

            {/* Social Icons */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <a href={phoneHref} className="text-white font-bold text-lg hover:text-accent transition whitespace-nowrap w-full md:w-auto mt-2 md:mt-0">
                {business.phone}
              </a>
            </div>

          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-white font-semibold mb-4">Quick Links</h2>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-accent transition">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-white font-semibold mb-4">Our Services</h2>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-sm hover:text-accent transition">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas Served */}
          <div>
            <h2 className="text-white font-semibold mb-4">Areas Served</h2>
            <ul className="space-y-2">
              {topAreas.map((area) => (
                <li key={area.href}>
                  <Link href={area.href} className="text-sm hover:text-accent transition">
                    {area.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/areas-served" className="text-sm text-[#354722] hover:underline transition font-medium">
                  View All Areas →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Freedom Movers. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-accent transition">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
