import Link from "next/link";
import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";
import { BreadcrumbData, PageData } from "@/components/StructuredData";
import { faqItems } from "@/data/moving-guide";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Fort Lauderdale Moving FAQ", "Get answers about Fort Lauderdale moving costs, packing, elevator reservations, weather and preparing for a storage stop.", "/faq");

const questions = [
  ...faqItems,
  { question: "What should I check before using a storage unit?", answer: "Check vehicle clearance, access hours and climate controls before choosing a unit. Confirm what it will accept and who is responsible for loading and unloading." },
  { question: "What if rain changes my moving plans?", answer: "Ask about covered loading, keep cartons away from wet surfaces, and report unsafe access or weather conditions to your mover before the crew arrives." },
];

export default function FAQPage() {
  return <div className="info-page info-faq">
    <PageData metadata={metadata} questions={questions} />
    <BreadcrumbData items={[{ name: "Moving FAQs", path: "/faq" }]} />
    <Hero title="Moving FAQs" subtitle="Find answers about moving costs, packing, building access and scheduling your Florida move." />
    <section className="reference-section"><div className="reference-wrap"><h2 className="reference-intro"><strong>Before moving day</strong></h2><div className="reference-intro"><FAQ items={questions} /><Link className="fl-text-link" href="/resources">Explore moving resources</Link></div></div></section>
  </div>;
}
