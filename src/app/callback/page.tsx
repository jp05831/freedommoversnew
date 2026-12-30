import type { Metadata } from "next";
import InquiryForm from "@/components/InquiryForm";

export const metadata: Metadata = { title: "Request a Callback", description: "Ask Freedom Moving to call you about your Broward County move.", robots: { index: false, follow: true } };

export default function CallbackPage() {
  return <section className="reference-request"><h1>Get a call from Freedom Moving</h1><p>Leave your name and phone number so we can discuss your move.</p><InquiryForm kind="callback" /></section>;
}
