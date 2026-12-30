import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { showServiceDrafts } from "@/data/services";

export const metadata: Metadata = { title: "Terms and Conditions Draft", robots: { index: false, follow: false } };

export default function TermsPage() {
  if (!showServiceDrafts()) notFound();
  return <div className="reference-section fl-reading"><p className="fl-kicker">Draft for business review</p><h1>Terms and conditions</h1><section><h2>Website requests and scheduling</h2><p>Florida quote and callback forms collect information for review. A saved request records the details you provided. Confirm the scope, pricing and schedule in writing before arranging your move.</p></section><section><h2>Moving agreement</h2><p>Review the final written moving agreement for the services covered and the conditions that apply to your move. Payment, cancellation, valuation and claims terms need business approval before this policy is published.</p></section><Link className="fl-text-link" href="/contact">Contact Freedom Moving ↗</Link></div>;
}
