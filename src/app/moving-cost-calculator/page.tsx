import { PageData } from "@/components/StructuredData";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import Breadcrumbs from "@/components/Breadcrumbs";
import MovingCalculator from "@/components/MovingCalculator";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Florida Moving Cost Calculator & Quote Request", "Plan a Florida move with a guided inventory and access checklist, then request a written quote or a callback from Freedom Moving.", "/moving-cost-calculator");

export default function CalculatorPage() {
  return <div className="info-page info-moving-cost-calculator moving-pages">
      <PageData metadata={metadata} />
    <section className="fl-hero"><div className="reference-wrap"><Breadcrumbs items={[{ name: "Moving resources", path: "/resources" }, { name: "Moving cost calculator", path: "/moving-cost-calculator" }]} /><p className="fl-kicker">Florida move planner</p><h1>Moving cost calculator</h1><p>Share your Florida addresses, access and inventory for a personalized quote. If rates aren’t configured for your move, we’ll save your request for review.</p></div></section>
    <section className="reference-section fl-tinted"><div className="reference-wrap"><MovingCalculator /></div></section>
    <article className="reference-section"><div className="fl-reading">
      <section><h2><strong>How much do movers cost in Florida?</strong></h2><p>There’s no single price for a Florida move. A short condo move with a long carry can take more crew time than a house move with easy driveway access. Get a written estimate using your actual inventory, route and move window.</p></section>
      <section><h2><strong>Describe your inventory</strong></h2><p>Count items room by room. Include storage closets and outdoor furniture. List oversized pieces separately so the team can check clearances before estimating crew time.</p></section>
      <section><h2><strong>Enter both stops</strong></h2><p>Use the actual pickup and delivery addresses. For a Fort Lauderdale tower, note the loading entrance if it differs from the lobby address. Include any booked access times.</p></section>
      <section><h2><strong>Choose packing options</strong></h2><p>Separate the boxes you plan to pack from rooms needing professional help. Flag items that must come apart, and say whether you need them reassembled after delivery.</p></section>
      <section><h2><strong>Review your request</strong></h2><p>Check your dates, phone number and email before sending. Keep a copy of your request so you can update the team if your inventory or building reservation changes.</p></section>
      <section><h2><strong>Additional charges and access</strong></h2><p>Ask whether your written quote includes travel, stairs, long carries, packing materials and a second stop. If you change the job, ask how the revised price will be documented.</p></section>
      <section><h2><strong>Moving cost questions</strong></h2><FAQ items={[
        { question: "Do I get a guaranteed price from this form?", answer: "The planner helps you prepare a quote request. Any planning estimate is preliminary. Review your written quote before booking." },
        { question: "Can I use this for a move between Florida cities?", answer: "Yes. Enter the street, city and ZIP code of each Florida address and identify any access windows." },
        { question: "What if my inventory changes?", answer: "Contact the team with your move date and the added or removed items so the move can be reviewed before booking." },
      ]} /></section>
      <Link href="/resources/average-moving-costs" className="fl-text-link">Read the Florida moving cost guide</Link>
    </div></article>
  </div>;
}
