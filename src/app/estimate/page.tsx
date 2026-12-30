import { PageData } from "@/components/StructuredData";
import InquiryForm from "@/components/InquiryForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Free Fort Lauderdale Moving Estimate", "Request a free moving estimate from Freedom Moving. Share your pickup and destination addresses and tell us what you are moving.", "/estimate");

export default function EstimatePage() {
  return <><PageData metadata={metadata} breadcrumb="Free estimate" /><section className="reference-request"><h1>Get a free moving estimate</h1><p>Tell us about your move in Fort Lauderdale, Miramar or Broward County.</p><InquiryForm kind="quote" /></section></>;
}
