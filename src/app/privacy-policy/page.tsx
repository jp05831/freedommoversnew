import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { showServiceDrafts } from "@/data/services";

export const metadata: Metadata = { title: "Privacy Policy Draft", robots: { index: false, follow: false } };

export default function PrivacyPage() {
  if (!showServiceDrafts()) notFound();
  return <div className="reference-section fl-reading"><p className="fl-kicker">Draft for business review</p><h1>Privacy policy</h1><section><h2>Information submitted through this website</h2><p>Quote, callback and booking requests can include contact information, pickup and delivery addresses, date, access details and moving inventory. This preview stores those requests on the local application server.</p></section><section><h2>Services used on this website</h2><p>Depending on configuration, address suggestions may use Google Maps and traffic measurement may use Google Analytics. Social links open independent services. The final policy needs the approved production provider list, retention period and privacy contact.</p></section><Link className="fl-text-link" href="/contact">Contact Freedom Moving ↗</Link></div>;
}
