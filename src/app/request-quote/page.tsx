import type { Metadata } from "next";
import InquiryForm from "@/components/InquiryForm";

export const metadata: Metadata = { title: "Request Your Moving Quote", robots: { index: false, follow: true } };

export default function RequestQuotePage() {
  return <section className="reference-request"><h1>Request your free moving quote</h1><p>Share a few details about your move with Freedom Moving.</p><InquiryForm kind="quote" /></section>;
}
