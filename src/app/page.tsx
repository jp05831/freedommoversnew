import Link from "next/link";
import {
  ArrowRight, Building2, Calculator, ClipboardCheck, HeartHandshake,
  MapPin, MapPinned, PackageCheck, PackageOpen, Phone,
} from "lucide-react";
import { PageData } from "@/components/StructuredData";
import HomeHero from "@/components/HomeHero";
import FAQ from "@/components/FAQ";
import CustomerReviews from "@/components/CustomerReviews";
import { business } from "@/data/business";
import { getLocation } from "@/data/locations";
import { faqItems } from "@/data/moving-guide";
import { guides } from "@/data/resources";
import { serviceSearch } from "@/data/service-search";
import { featuredServices, showServiceDrafts } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
import styles from "./HomeSections.module.css";
import areas from "./HomeAreas.module.css";

export const metadata = pageMetadata(
  "Fort Lauderdale Movers | Local Moving Company | Freedom Movers",
  "Moving in Fort Lauderdale? Freedom Movers provides residential and commercial moving, packing and furniture moving services. Get a free estimate today.",
  "/",
);

const counties = [
  { county: "broward-county", cities: ["cooper-city", "coral-springs", "davie", "fort-lauderdale", "hollywood", "miramar", "pembroke-pines", "plantation", "pompano-beach", "sunrise", "weston"] },
  { county: "miami-dade-county", cities: ["aventura", "doral", "hialeah", "miami", "miami-gardens"] },
  { county: "palm-beach-county", cities: ["boca-raton"] },
];

const highlights = [
  { Icon: HeartHandshake, title: "Family-owned moving company", copy: "Work with a local team from your first call through moving day." },
  { Icon: Building2, title: "Residential & commercial", copy: "Plan a move for your home, apartment or business." },
  { Icon: PackageCheck, title: "Packing & furniture care", copy: "Ask about packing, furniture protection and help with bulky items." },
  { Icon: MapPinned, title: "Local Broward movers", copy: "Based in Miramar and serving communities throughout Broward County." },
];

const featuredGuides = [
  { slug: "how-to-pack", Icon: PackageOpen },
  { slug: "average-moving-costs", Icon: Calculator },
  { slug: "moving-checklist", Icon: ClipboardCheck },
];

function LocalRoute() {
  return (
    <section className={styles.route} aria-labelledby="service-area-heading">
      <div className="reference-wrap">
        <h2 id="service-area-heading">Local movers serving <strong>Fort Lauderdale</strong></h2>
        <ul>
          {["miramar", "hollywood", "fort-lauderdale"].map(slug => (
            <li key={slug}>
              <Link prefetch={false} href={`/areas-served/${slug}`}>
                <MapPin size={22} aria-hidden="true" />{getLocation(slug)?.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link className={styles.routeLink} href="/areas-served">All service areas <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

function MovingWithFreedom() {
  return (
    <section className={styles.story} aria-labelledby="moving-with-freedom">
      <div className="reference-wrap">
        <p className={styles.eyebrow}>Moving with Freedom</p>
        <h2 className={styles.title} id="moving-with-freedom">Feel at home <em>from the first box.</em></h2>
        <ul>
          {highlights.map(({ Icon, title, copy }) => (
            <li key={title}>
              <span className={styles.featureIcon}><Icon size={36} strokeWidth={1.8} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ul>
        <Link className={styles.action} href="/about">Get to know us <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

function MovingServices() {
  const services = featuredServices.filter(service => !service.draft || showServiceDrafts());
  return (
    <section className={styles.services} aria-labelledby="moving-services">
      <div className="reference-wrap">
        <div className={styles.serviceIntro}>
          <p className={styles.eyebrow}>Moving &amp; packing services</p>
          <h2 className={styles.title} id="moving-services">Full-service moving <em>with one local team.</em></h2>
          <Link className={styles.action} href="/services">Explore all moving services <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <ol className={styles.serviceList}>
          {services.map((service, i) => (
            <li key={service.slug}>
              <Link prefetch={false} href={`/services/${service.slug}`} aria-labelledby={`service-${service.slug}`}>
                <span className={styles.number} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  {service.draft && <span className="fl-draft-label">Draft · review only</span>}
                  <h3 id={`service-${service.slug}`}>{service.name}</h3>
                  <p>{service.shortDescription}</p>
                </div>
                <span className={styles.serviceLink}>{serviceSearch[service.slug]?.link ?? "Service details"} <ArrowRight size={18} aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function AreaLink({ slug }: { slug: string }) {
  const area = getLocation(slug);
  return area && <Link prefetch={false} href={`/areas-served/${slug}`}>{area.name}<ArrowRight size={15} aria-hidden="true" /></Link>;
}

function ServiceAreas() {
  return (
    <section className={areas.section} aria-labelledby="home-areas">
      <div className="reference-wrap">
        <p className={styles.eyebrow}>Where we move</p>
        <h2 id="home-areas" className={styles.title}>Moving across <em>South Florida</em></h2>
        <p className={areas.description}>Based in Miramar, we help you plan both ends of your move. Choose a county to find your city’s moving guide.</p>
        <div className={areas.directory}>
          <fieldset>
            <legend className="sr-only">Choose a county</legend>
            {counties.map(({ county, cities }, i) => (
              <div className={areas.county} key={county}>
                <label>
                  <input className="sr-only" type="radio" name="service-county" value={county} defaultChecked={i === 0} aria-controls={county} />
                  <MapPin size={20} aria-hidden="true" />
                  <span>{getLocation(county)?.name.replace(/ County$/, "")} <span>County</span></span>
                </label>
                <ul id={county}>
                  {cities.map(slug => <li key={slug}><AreaLink slug={slug} /></li>)}
                  <li><Link href={`/areas-served/${county}`}>County guide <ArrowRight size={15} aria-hidden="true" /></Link></li>
                </ul>
              </div>
            ))}
          </fieldset>
          <div className={areas.regions}>
            <span>Regional guides</span>
            <AreaLink slug="south-florida" />
            <AreaLink slug="florida" />
            <Link href="/areas-served">View all service areas <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function MovingFAQ() {
  return (
    <section className={styles.questions} aria-labelledby="freedom-moving-faq">
      <div className="reference-wrap">
        <div>
          <p className={styles.eyebrow}>Moving FAQs</p>
          <h2 className={styles.title} id="freedom-moving-faq">Before you <em>move</em></h2>
          <p>Have a question about your move? Call our Miramar team at <a href={`tel:${business.telephone}`}><Phone size={17} aria-hidden="true" />{business.phone}</a>.</p>
        </div>
        <FAQ items={faqItems} />
        <Link className={styles.action} href="/faq">View all FAQs <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

function MovingTips() {
  return (
    <section className={styles.tips} aria-labelledby="moving-tips">
      <div className="reference-wrap">
        <div>
          <p className={styles.eyebrow}>Moving tips &amp; resources</p>
          <h2 className={styles.title} id="moving-tips">Get ready for <em>moving day.</em></h2>
          <p>Get practical advice on packing, planning your move, and getting an <Link href="/moving-cost-calculator">accurate estimate</Link>.</p>
        </div>
        <Link className={styles.action} href="/resources">Read moving tips <ArrowRight size={18} aria-hidden="true" /></Link>
        <ul>
          {featuredGuides.map(({ slug, Icon }) => (
            <li key={slug}>
              <Link href={`/resources/${slug}`}>
                <Icon size={31} strokeWidth={1.9} aria-hidden="true" />
                <span>{guides.find(guide => guide.slug === slug)?.title}</span>
                <ArrowRight size={22} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <PageData metadata={metadata} />
      <HomeHero />
      <LocalRoute />
      <MovingWithFreedom />
      <MovingServices />
      <CustomerReviews />
      <ServiceAreas />
      <MovingFAQ />
      <MovingTips />
      <section className="reference-section reference-center fl-closing">
        <div className="reference-wrap">
          <h2><strong>Ready to move with Freedom?</strong></h2>
          <p className="reference-intro">Tell us where you’re moving or call <a href={`tel:${business.telephone}`}>{business.phone}</a> to talk through the details.</p>
          <a className="reference-button" href="#free-quote">Get a free quote</a>
        </div>
      </section>
    </>
  );
}
